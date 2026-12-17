package com.rozgaarx.backend.controller;

import com.rozgaarx.backend.payload.MessageResponse;
import com.rozgaarx.backend.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Handles public contact form submissions and forwards them via EmailService.
 */
@RestController
@RequestMapping("/api/contact")
public class ContactController {

    @Autowired
    private EmailService emailService;

    @PostMapping
    public ResponseEntity<?> submitContact(@RequestBody Map<String, String> request) {
        String name = request.get("name");
        String email = request.get("email");
        String message = request.get("message");

        if (name == null || name.trim().isEmpty()
                || email == null || !email.contains("@")
                || message == null || message.trim().isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Name, valid email, and message are required."));
        }

        try {
            emailService.sendContactEmail(name.trim(), email.trim(), message.trim());
            return ResponseEntity.ok(new MessageResponse("Your message has been sent successfully!"));
        } catch (Exception e) {
            System.err.println("[CONTACT CONTROLLER] Failed to send contact email: " + e.getMessage());
            return ResponseEntity.internalServerError()
                    .body(new MessageResponse("Failed to deliver email right now. Please try again later."));
        }
    }
}
