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

@RestController
@RequestMapping("/api/auth/otp")
public class OtpController {

    @Autowired
    private OtpRepository otpRepository;

    @Autowired
    private EmailService emailService;

    private final SecureRandom random = new SecureRandom();

    @PostMapping("/send")
    public ResponseEntity<?> sendOtp(@RequestBody Map<String, String> request) {
        String rawRecipient = request.get("recipient");
        if (rawRecipient == null || rawRecipient.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Recipient (phone/email) is required!"));
        }
        String recipient = rawRecipient.trim().toLowerCase();

        // Generate 6-digit OTP using non-blocking random
        int otpCodeInt = java.util.concurrent.ThreadLocalRandom.current().nextInt(100000, 1000000);
        String otpCode = String.valueOf(otpCodeInt);

        // Set expiry time to 15 minutes from now for comfortable verification
        LocalDateTime expiresAt = LocalDateTime.now().plusMinutes(15);

        Otp otp = new Otp(recipient, otpCode, expiresAt);
        otpRepository.save(otp);

        // Printing highly visible OTP message to standard output log for developer usage
        System.out.println("\n========================================================");
        System.out.println("  [OTP SERVICE] Generated OTP for RozgaarX Verification  ");
        System.out.println("  RECIPIENT: " + recipient);
        System.out.println("  CODE:      " + otpCode);
        System.out.println("  EXPIRES:   " + expiresAt);
        System.out.println("========================================================\n");

        // Send real Email in background thread so HTTP response returns instantly (never hangs UI)
        java.util.concurrent.CompletableFuture.runAsync(() -> {
            try {
                emailService.sendOtpEmail(recipient, otpCode);
                System.out.println("[OTP SERVICE] Email sent successfully to " + recipient);
            } catch (Exception e) {
                System.err.println("[OTP CONTROLLER] Background email delivery failed: " + e.getMessage());
            }
        });

        return ResponseEntity.ok(Map.of(
            "message", "OTP sent successfully to " + recipient,
            "otp", otpCode,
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
