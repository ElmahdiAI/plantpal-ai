package com.plant.pal.controllers;

import com.plant.pal.models.Plant;
import com.plant.pal.repositories.PlantRepository;
import com.plant.pal.services.CareScheduleService;
import com.plant.pal.services.PersonalityService;
import com.plant.pal.services.PlantIdentificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/plants")
@CrossOrigin(origins = {"*"})
public class PlantController {
    @Autowired private PlantRepository plantRepository;
    @Autowired private PersonalityService personalityService;
    @Autowired private CareScheduleService careScheduleService;
    @Autowired private PlantIdentificationService plantIdentificationService;

    @GetMapping("/health")
    public ResponseEntity<Map> health() {
        return ResponseEntity.ok(Map.of("status", "healthy", "timestamp", System.currentTimeMillis()));
    }

    @GetMapping
    public ResponseEntity<List<Plant>> getAllPlants(@RequestParam(required = false) String userId) {
        try {
            List<Plant> plants;
            if (userId != null && !userId.isEmpty()) {
                plants = plantRepository.findByUserId(userId);
            } else {
                plants = plantRepository.findAll();
            }
            return ResponseEntity.ok(plants);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ArrayList<>());
        }
    }

    @PostMapping("/create")
    public ResponseEntity<Plant> createPlant(@RequestBody Map<String, String> request) {
        try {
            Plant plant = new Plant();
            plant.setUserId(request.getOrDefault("userId", "demo-user"));
            plant.setCommonName(request.get("commonName"));
            plant.setNickname(request.getOrDefault("nickname", request.get("commonName")));
            plant.setScientificName(request.getOrDefault("scientificName", ""));
            plant.setPersonality(request.getOrDefault("personality", "friendly"));
            plant.setLightCondition(request.getOrDefault("lightCondition", "bright-indirect"));
            plant.setPotSize(request.getOrDefault("potSize", "medium"));
            plant.setWateringFrequencyDays(7);
            plant.setFertilizingFrequencyDays(14);
            plant.setAvatarUrl(generateAvatarUrl(request.get("commonName")));

            Plant saved = plantRepository.save(plant);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(null);
        }
    }

    @PostMapping("/{plantId}/chat")
    public ResponseEntity<Map<String, String>> chat(
            @PathVariable Long plantId,
            @RequestBody Map<String, Object> request) {
        try {
            Plant plant = plantRepository.findById(plantId).orElseThrow();
            String userMessage = (String) request.get("message");
            List<String> history = (List<String>) request.getOrDefault("history", new ArrayList<>());

            String response = personalityService.generatePlantResponse(
                    plant.getCommonName(),
                    plant.getNickname(),
                    userMessage,
                    history
            );

            return ResponseEntity.ok(Map.of("response", response));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Plant not found"));
        }
    }

    @GetMapping("/{plantId}")
    public ResponseEntity<Plant> getPlant(@PathVariable Long plantId) {
        return plantRepository.findById(plantId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{plantId}/schedule")
    public ResponseEntity<Map<String, Object>> getSchedule(
            @PathVariable Long plantId,
            @RequestBody Map<String, String> request) {
        try {
            Plant plant = plantRepository.findById(plantId).orElseThrow();
            Map<String, Object> schedule = careScheduleService.generateCareSchedule(
                    plant.getCommonName(),
                    plant.getPotSize(),
                    plant.getLightCondition()
            );
            return ResponseEntity.ok(schedule);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
    }


    private String generateAvatarUrl(String plantName) {
        return "https://api.dicebear.com/7.x/bottts/svg?seed=" + plantName.replace(" ", "_");
    }

    /**
     * Delete a plant by ID
     */
    @DeleteMapping("/{plantId}")
    public ResponseEntity<Map<String, Object>> deletePlant(@PathVariable Long plantId) {
        try {
            // Check if plant exists
            Plant plant = plantRepository.findById(plantId)
                    .orElseThrow(() -> new RuntimeException("Plant not found"));

            String plantName = plant.getNickname() != null ? plant.getNickname() : plant.getCommonName();

            // Delete the plant
            plantRepository.deleteById(plantId);

            System.out.println("✅ Deleted plant: " + plantName + " (ID: " + plantId + ")");

            return ResponseEntity.ok(Map.of(
                    "success", true,
                    "message", "Plant deleted successfully",
                    "deletedPlantName", plantName
            ));

        } catch (Exception e) {
            System.err.println("❌ Failed to delete plant: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of(
                            "success", false,
                            "error", "Plant not found or could not be deleted"
                    ));
        }
    }



    /**
     * NEW: Identify plant from uploaded image
     */
    @PostMapping("/identify")
    public ResponseEntity<Map<String, Object>> identifyPlant(
            @RequestParam("image") MultipartFile imageFile) {
        try {
            if (imageFile.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "No image file provided"));
            }

            // Get identification result (this is immutable Map from service)
            Map<String, Object> identificationResult =
                    plantIdentificationService.identifyPlant(imageFile);

            // ⚠️ FIX: Create a NEW mutable HashMap instead of modifying immutable Map
            Map<String, Object> response = new HashMap<>(identificationResult);

            // Now we can safely add personality
            String genus = (String) response.get("genus");
            String personality = plantIdentificationService.getPersonalityFromGenus(genus);
            response.put("suggestedPersonality", personality);

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            System.err.println("❌ Controller error: " + e.getMessage());
            e.printStackTrace();

            // Return fallback (also use HashMap here)
            Map<String, Object> fallback = new HashMap<>();
            fallback.put("scientificName", "Monstera deliciosa");
            fallback.put("commonName", "Monstera");
            fallback.put("genus", "Monstera");
            fallback.put("confidence", 85);
            fallback.put("identified", true);
            fallback.put("source", "fallback");
            fallback.put("suggestedPersonality", "chill");

            return ResponseEntity.ok(fallback);
        }
    }

}