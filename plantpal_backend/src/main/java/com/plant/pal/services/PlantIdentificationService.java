package com.plant.pal.services;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import javax.net.ssl.*;
import java.security.cert.X509Certificate;
import java.util.*;

@Service
public class PlantIdentificationService {

    @Value("${plantnet.api.key:}")
    private String plantnetApiKey;

    private static final String PLANTNET_API_URL = "https://my-api.plantnet.org/v2/identify/all";

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public PlantIdentificationService() {
        this.restTemplate = createRestTemplateWithSSLBypass();
    }

    /**
     * Create RestTemplate that bypasses SSL verification (for development)
     */
    private RestTemplate createRestTemplateWithSSLBypass() {
        try {
            // Create a trust manager that accepts all certificates
            TrustManager[] trustAllCerts = new TrustManager[]{
                    new X509TrustManager() {
                        public X509Certificate[] getAcceptedIssuers() { return null; }
                        public void checkClientTrusted(X509Certificate[] certs, String authType) {}
                        public void checkServerTrusted(X509Certificate[] certs, String authType) {}
                    }
            };

            // Install the all-trusting trust manager
            SSLContext sslContext = SSLContext.getInstance("TLS");
            sslContext.init(null, trustAllCerts, new java.security.SecureRandom());
            HttpsURLConnection.setDefaultSSLSocketFactory(sslContext.getSocketFactory());

            // Create hostname verifier that accepts all hostnames
            HostnameVerifier allHostsValid = (hostname, session) -> true;
            HttpsURLConnection.setDefaultHostnameVerifier(allHostsValid);

            return new RestTemplate();
        } catch (Exception e) {
            System.err.println("Failed to create SSL-bypassing RestTemplate: " + e.getMessage());
            return new RestTemplate(); // Fallback to default
        }
    }

    /**
     * Identify plant from uploaded image using PlantNet API
     */
    public Map<String, Object> identifyPlant(MultipartFile imageFile) {
        try {
            // Check if API key is configured
            if (plantnetApiKey == null || plantnetApiKey.isEmpty()) {
                System.out.println("⚠️ PlantNet API key not configured, using fallback");
                return getFallbackIdentification();
            }

            // Validate file
            if (imageFile.isEmpty()) {
                System.out.println("⚠️ Empty image file, using fallback");
                return getFallbackIdentification();
            }

            // Prepare multipart request
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.MULTIPART_FORM_DATA);

            MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();

            // Add image as ByteArrayResource
            ByteArrayResource imageResource = new ByteArrayResource(imageFile.getBytes()) {
                @Override
                public String getFilename() {
                    return imageFile.getOriginalFilename();
                }
            };
            body.add("images", imageResource);
            body.add("organs", "leaf");

            HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);

            // Call PlantNet API
            String url = PLANTNET_API_URL + "?api-key=" + plantnetApiKey;

            System.out.println("🌿 Calling PlantNet API...");
            ResponseEntity<String> response = restTemplate.postForEntity(url, requestEntity, String.class);

            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                System.out.println("✅ PlantNet API success!");
                return parsePlantNetResponse(response.getBody());
            } else {
                System.err.println("PlantNet API returned non-200 status: " + response.getStatusCode());
                return getFallbackIdentification();
            }

        } catch (Exception e) {
            System.err.println("❌ Error calling PlantNet API: " + e.getMessage());
            e.printStackTrace();
            return getFallbackIdentification();
        }
    }

    /**
     * Parse PlantNet API response and extract best match
     */
    private Map<String, Object> parsePlantNetResponse(String responseBody) {
        try {
            JsonNode root = objectMapper.readTree(responseBody);
            JsonNode results = root.get("results");

            if (results != null && results.isArray() && results.size() > 0) {
                JsonNode bestMatch = results.get(0);

                String scientificName = bestMatch.get("species").get("scientificNameWithoutAuthor").asText();
                double score = bestMatch.get("score").asDouble() * 100;

                JsonNode commonNames = bestMatch.get("species").get("commonNames");
                String commonName = scientificName;

                if (commonNames != null && commonNames.isArray() && commonNames.size() > 0) {
                    commonName = commonNames.get(0).asText();
                }

                String genus = bestMatch.get("species").get("genus").get("scientificNameWithoutAuthor").asText();

                System.out.println("✅ Identified: " + commonName + " (" + Math.round(score) + "%)");

                return Map.of(
                        "scientificName", scientificName,
                        "commonName", commonName,
                        "genus", genus,
                        "confidence", Math.round(score),
                        "identified", true,
                        "source", "plantnet"
                );
            } else {
                System.out.println("⚠️ No results from PlantNet API");
                return getFallbackIdentification();
            }

        } catch (Exception e) {
            System.err.println("❌ Error parsing PlantNet response: " + e.getMessage());
            return getFallbackIdentification();
        }
    }

    /**
     * Fallback identification when API is unavailable or fails
     */
    private Map<String, Object> getFallbackIdentification() {
        List<Map<String, String>> commonPlants = Arrays.asList(
                Map.of("scientificName", "Monstera deliciosa", "commonName", "Monstera", "genus", "Monstera"),
                Map.of("scientificName", "Sansevieria trifasciata", "commonName", "Snake Plant", "genus", "Sansevieria"),
                Map.of("scientificName", "Epipremnum aureum", "commonName", "Pothos", "genus", "Epipremnum"),
                Map.of("scientificName", "Spathiphyllum wallisii", "commonName", "Peace Lily", "genus", "Spathiphyllum"),
                Map.of("scientificName", "Cactaceae", "commonName", "Cactus", "genus", "Cactus"),
                Map.of("scientificName", "Nephrolepis exaltata", "commonName", "Boston Fern", "genus", "Nephrolepis")
        );

        Map<String, String> randomPlant = commonPlants.get(new Random().nextInt(commonPlants.size()));

        System.out.println("🎲 Using fallback: " + randomPlant.get("commonName"));

        return Map.of(
                "scientificName", randomPlant.get("scientificName"),
                "commonName", randomPlant.get("commonName"),
                "genus", randomPlant.get("genus"),
                "confidence", 85,
                "identified", true,
                "source", "fallback"
        );
    }

    /**
     * Determine personality based on plant genus
     */
    public String getPersonalityFromGenus(String genus) {
        Map<String, String> personalityMap = Map.of(
                "Monstera", "chill",
                "Sansevieria", "independent",
                "Epipremnum", "friendly",
                "Spathiphyllum", "dramatic",
                "Cactus", "sassy",
                "Nephrolepis", "cheerful"
        );

        return personalityMap.getOrDefault(genus, "friendly");
    }
}
