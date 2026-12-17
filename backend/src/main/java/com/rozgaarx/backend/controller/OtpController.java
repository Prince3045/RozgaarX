package com.rozgaarx.backend.controller;

import com.rozgaarx.backend.entity.Otp;
import com.rozgaarx.backend.repository.OtpRepository;
import com.rozgaarx.backend.payload.MessageResponse;
import com.rozgaarx.backend.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.Optional;
import java.util.regex.Pattern;

@RestController
@RequestMapping("/api/auth/otp")
public class OtpController {

    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");

    @Autowired
    private OtpRepository otpRepository;

    @Autowired
    private EmailService emailService;

    private final SecureRandom random = new SecureRandom();

    @PostMapping("/send")
    public ResponseEntity<?> sendOtp(@RequestBody Map<String, String> request) {
        String rawRecipient = request.get("recipient");
        if (rawRecipient == null || !EMAIL_PATTERN.matcher(rawRecipient.trim()).matches()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Please enter a valid email address."));
        }
        String recipient = rawRecipient.trim().toLowerCase();

        // Generate 6-digit cryptographically secure OTP
        int otpCodeInt = 100000 + random.nextInt(900000);
        String otpCode = String.valueOf(otpCodeInt);

        // Set expiry time to 15 minutes from now for comfortable verification
        LocalDateTime expiresAt = LocalDateTime.now().plusMinutes(15);

        Otp otp = new Otp(recipient, otpCode, expiresAt);
        otpRepository.save(otp);

        try {
            emailService.sendOtpEmail(recipient, otpCode);
            System.out.println("[OTP SERVICE] Verification OTP dispatched to " + recipient);
        } catch (Exception e) {
            System.err.println("[OTP CONTROLLER] Email delivery failed for " + recipient + ": " + e.getMessage());
            return ResponseEntity.internalServerError()
                    .body(new MessageResponse("Failed to send OTP email right now. Please try again."));
        }

        return ResponseEntity.ok(Map.of(
            "message", "OTP sent successfully to " + recipient,
            "recipient", recipient
        ));
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> request) {
        String rawRecipient = request.get("recipient");
        String code = request.get("code");

        if (rawRecipient == null || code == null || rawRecipient.trim().isEmpty() || code.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Recipient and Code are required!"));
        }
        String recipient = rawRecipient.trim().toLowerCase();

        Optional<Otp> otpOpt = otpRepository.findTopByRecipientOrderByIdDesc(recipient);

        if (otpOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: No OTP request found for this recipient!"));
        }

        Otp otp = otpOpt.get();

        if (otp.getExpiresAt() != null && otp.getExpiresAt().isBefore(LocalDateTime.now())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: OTP has expired! Please send a new one."));
        }

        if (!otp.getCode().equals(code.trim())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Invalid OTP code! Please try again."));
        }

        otp.setIsVerified(true);
        otpRepository.save(otp);

        return ResponseEntity.ok(new MessageResponse("OTP verified successfully!"));
    }
}
