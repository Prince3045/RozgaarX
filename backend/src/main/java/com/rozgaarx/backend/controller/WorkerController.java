 package com.rozgaarx.backend.controller;

import com.rozgaarx.backend.entity.User;
import com.rozgaarx.backend.entity.WorkerProfile;
import com.rozgaarx.backend.entity.enums.VerificationStatus;
import com.rozgaarx.backend.repository.UserRepository;
import com.rozgaarx.backend.repository.WorkerProfileRepository;
import com.rozgaarx.backend.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/workers")
public class WorkerController {
    
    @Autowired
    WorkerProfileRepository workerProfileRepository;
    
    @Autowired
    UserRepository userRepository;

    @Value("${upload.dir}")
    private String uploadDir;

    @PostMapping("/profile")
    public ResponseEntity<?> createOrUpdateProfile(
            @RequestParam("skill") String skill,
            @RequestParam("experience") Integer experience,
            @RequestParam("location") String location,
            @RequestParam(value = "latitude", required = false) Double latitude,
            @RequestParam(value = "longitude", required = false) Double longitude,
            @RequestParam(value = "idProof", required = false) MultipartFile idProof) {
            
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User user = userRepository.findById(userDetails.getId()).orElseThrow();
        
        WorkerProfile profile = workerProfileRepository.findByUserId(user.getId()).orElse(new WorkerProfile());
        profile.setUser(user);
        profile.setSkill(skill);
        profile.setExperience(experience);
        profile.setLocation(location);
        profile.setLatitude(latitude);
        profile.setLongitude(longitude);
        
        if (idProof != null && !idProof.isEmpty()) {
            try {
                Path uploadPath = Paths.get(uploadDir);
                if (!Files.exists(uploadPath)) {
                    Files.createDirectories(uploadPath);
                }
                String originalFilename = idProof.getOriginalFilename();
                String cleanFilename = Paths.get(originalFilename != null ? originalFilename : "id_proof").getFileName().toString();
                String filename = user.getId() + "_" + cleanFilename;
                Path filePath = uploadPath.resolve(filename);
                Files.copy(idProof.getInputStream(), filePath, java.nio.file.StandardCopyOption.REPLACE_EXISTING);
                profile.setIdProofUrl(filename);
            } catch (IOException e) {
                return ResponseEntity.internalServerError().body("Error saving file: " + e.getMessage());
            }
        }
        
        profile.setVerificationStatus(VerificationStatus.PENDING);
        workerProfileRepository.save(profile);
        return ResponseEntity.ok(profile);
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return workerProfileRepository.findByUserId(userDetails.getId())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping
    public ResponseEntity<List<WorkerProfile>> getAllWorkers() {
        return ResponseEntity.ok(workerProfileRepository.findByIsActiveTrue());
    }

    @GetMapping("/nearby")
    public ResponseEntity<List<WorkerProfile>> getNearbyWorkers(@RequestParam String location) {
        return ResponseEntity.ok(workerProfileRepository.findByLocationContainingIgnoreCaseAndIsActiveTrue(location));
    }

    @PutMapping("/availability")
    public ResponseEntity<?> updateAvailability(@RequestBody Map<String, Boolean> payload) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        WorkerProfile profile = workerProfileRepository.findByUserId(userDetails.getId()).orElseThrow();
        profile.setIsActive(payload.get("isActive"));
        workerProfileRepository.save(profile);
        return ResponseEntity.ok(profile);
    }

    @PutMapping("/location")
    public ResponseEntity<?> updateLiveLocation(@RequestBody Map<String, Object> payload) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        WorkerProfile profile = workerProfileRepository.findByUserId(userDetails.getId()).orElseThrow();

        Object locObj = payload.get("location");
        String location = locObj != null ? locObj.toString().trim() : "";
        Double latitude = parseOptionalDouble(payload.get("latitude"));
        Double longitude = parseOptionalDouble(payload.get("longitude"));

        if (location.isEmpty() && (latitude == null || longitude == null)) {
            return ResponseEntity.badRequest().body(Map.of("message", "Location name or coordinates are required."));
        }

        if (!location.isEmpty()) {
            profile.setLocation(location);
            if (latitude == null || longitude == null) {
                // Clear stale coordinates from a previous city if text-only update was sent
                profile.setLatitude(null);
                profile.setLongitude(null);
            }
        }
        if (latitude != null && longitude != null) {
            profile.setLatitude(latitude);
            profile.setLongitude(longitude);
        }

        workerProfileRepository.save(profile);
        return ResponseEntity.ok(profile);
    }

    private Double parseOptionalDouble(Object value) {
        if (value == null) return null;
        String text = value.toString().trim();
        if (text.isEmpty()) return null;
        try {
            return Double.parseDouble(text);
        } catch (NumberFormatException e) {
            return null;
        }
    }
}
