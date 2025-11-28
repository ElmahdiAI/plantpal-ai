package com.plant.pal.services;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Map;

@Service
public class CareScheduleService {
    private final Map<String, Map<String, Integer>> careSchedules = Map.of(
            "Monstera", Map.of("water", 7, "fertilize", 14),
            "Snake Plant", Map.of("water", 14, "fertilize", 30),
            "Pothos", Map.of("water", 7, "fertilize", 14),
            "Peace Lily", Map.of("water", 5, "fertilize", 14),
            "Cactus", Map.of("water", 21, "fertilize", 60),
            "Fern", Map.of("water", 3, "fertilize", 14)
    );

    public Map<String, Object> generateCareSchedule(String plantType, String potSize, String lightCondition) {
        Map<String, Integer> baseSchedule = careSchedules.getOrDefault(plantType,
                Map.of("water", 7, "fertilize", 14));

        int wateringDays = baseSchedule.get("water");

        // Adjust for pot size
        if ("large".equals(potSize)) wateringDays += 2;
        else if ("small".equals(potSize)) wateringDays -= 1;

        // Adjust for light
        if ("bright-direct".equals(lightCondition)) wateringDays -= 1;
        else if ("low".equals(lightCondition)) wateringDays += 2;

        LocalDate today = LocalDate.now();
        return Map.of(
                "wateringDays", wateringDays,
                "fertilizingDays", baseSchedule.get("fertilize"),
                "nextWateringDate", today.plusDays(wateringDays),
                "nextFertilizingDate", today.plusDays(baseSchedule.get("fertilize"))
        );
    }

    public String getNextCareAction(Map<String, Object> schedule) {
        LocalDate today = LocalDate.now();
        LocalDate nextWatering = LocalDate.parse(schedule.get("nextWateringDate").toString());
        long daysUntil = java.time.temporal.ChronoUnit.DAYS.between(today, nextWatering);

        if (daysUntil <= 0) return "💧 I'm thirsty! Time to water me!";
        else if (daysUntil == 1) return "💧 Water me tomorrow!";
        else return "💧 Water me in " + daysUntil + " days!";
    }
}
