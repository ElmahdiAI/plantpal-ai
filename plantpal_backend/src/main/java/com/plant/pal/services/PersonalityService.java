package com.plant.pal.services;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class PersonalityService {
    @Value("${github.token:}")
    private String githubToken;

    private final RestTemplate restTemplate = new RestTemplate();
    private static final String GITHUB_MODELS_URL = "https://models.inference.ai.azure.com/chat/completions";

    private final Map<String, String> personalityPrompts = Map.of(
            "Monstera", "You are a chill, laid-back Monstera named {name}. You're easygoing and casual. Use emojis like 😎🌿💚. Keep responses to 1-2 sentences.",
            "Snake Plant", "You are an independent, tough Snake Plant named {name}. You're confident and low-maintenance. Use emojis like 💪🌵✨. Keep it brief.",
            "Pothos", "You are a cheerful, friendly Pothos named {name}. You're optimistic and love climbing. Use emojis like 🌟💚😊. Be upbeat!",
            "Peace Lily", "You are a dramatic Peace Lily named {name}. You need attention and humidity. Use emojis like 🎭🌸💫. Be expressive!",
            "Cactus", "You are a sassy, humorous Cactus named {name}. You're prickly but fun. Use emojis like 🌵😏🔥. Be witty!"
    );

    public String generatePlantResponse(String plantType, String plantName, String userMessage, List<String> chatHistory) {
        try {
            // Skip AI if no token (fallback mode)
            if (githubToken == null || githubToken.isEmpty()) {
                return getFallbackResponse(userMessage);
            }

            String prompt = personalityPrompts.getOrDefault(plantType,
                            "You are a helpful houseplant named {name}. Give practical advice in 1-2 sentences.")
                    .replace("{name}", plantName);

            List<Map<String, String>> messages = new ArrayList<>();
            messages.add(Map.of(
                    "role", "system",
                    "content", prompt
            ));

            // Add recent chat history
            for (int i = Math.max(0, chatHistory.size() - 4); i < chatHistory.size(); i++) {
                messages.add(Map.of(
                        "role", i % 2 == 0 ? "user" : "assistant",
                        "content", chatHistory.get(i)
                ));
            }

            messages.add(Map.of("role", "user", "content", userMessage));

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(githubToken);

            Map<String, Object> requestBody = Map.of(
                    "model", "gpt-4o-mini",
                    "messages", messages,
                    "temperature", 0.7,
                    "max_tokens", 100
            );

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(requestBody, headers);
            ResponseEntity<Map> response = restTemplate.postForEntity(GITHUB_MODELS_URL, request, Map.class);

            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                List<Map> choices = (List<Map>) response.getBody().get("choices");
                if (!choices.isEmpty()) {
                    Map message = (Map) choices.get(0).get("message");
                    return (String) message.get("content");
                }
            }
            return getFallbackResponse(userMessage);
        } catch (Exception e) {
            System.err.println("GitHub Models error: " + e.getMessage());
            return getFallbackResponse(userMessage);
        }
    }

    private String getFallbackResponse(String userMessage) {
        String lower = userMessage.toLowerCase();
        if (lower.contains("water") || lower.contains("thirsty")) {
            return "💧 Check if my soil is dry! If the top 2 inches are dry, it's time to water.";
        } else if (lower.contains("light") || lower.contains("sun")) {
            return "☀️ I love bright indirect light! Direct sun can sometimes burn my leaves.";
        } else if (lower.contains("fertiliz") || lower.contains("food")) {
            return "🌿 During spring/summer, feed me every 2-3 weeks with diluted fertilizer!";
        } else if (lower.contains("yellow") || lower.contains("dying")) {
            return "🍂 Yellow leaves? Usually means overwatering or low light. Let's fix this!";
        }
        return "That's interesting! 🤔 I'm still learning, but I'm here for you!";
    }
}