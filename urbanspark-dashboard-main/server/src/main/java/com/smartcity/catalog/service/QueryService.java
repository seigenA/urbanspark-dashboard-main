package com.smartcity.catalog.service;

import com.smartcity.catalog.model.Item;
import com.smartcity.catalog.repository.ItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.regex.Pattern;

@Service
public class QueryService {

    @Autowired
    private ItemRepository itemRepository;

    private static final Pattern CYRILLIC_PATTERN = Pattern.compile("[а-яА-ЯёЁ]");
    private static final double CONFIDENCE_THRESHOLD = 0.3;

    public Map<String, Object> query(String userQuery) {
        boolean isRussian = CYRILLIC_PATTERN.matcher(userQuery).find();
        
        // Extract keywords
        List<String> keywords = extractKeywords(userQuery);
        
        // Search items
        List<Item> allItems = itemRepository.findAll();
        Map<Item, Double> scoredItems = new HashMap<>();
        
        for (Item item : allItems) {
            if (!item.getIsPublic()) continue;
            
            double score = calculateScore(item, keywords, userQuery);
            if (score > 0) {
                scoredItems.put(item, score);
            }
        }
        
        Map<String, Object> response = new HashMap<>();
        
        if (!scoredItems.isEmpty()) {
            // Get best match
            Item bestMatch = scoredItems.entrySet().stream()
                    .max(Map.Entry.comparingByValue())
                    .get().getKey();
            
            double confidence = scoredItems.get(bestMatch);
            
            if (confidence >= CONFIDENCE_THRESHOLD) {
                response.put("content", generateResponse(bestMatch, isRussian));
                response.put("source", "/api/items/" + bestMatch.getId());
                
                Map<String, Object> meta = new HashMap<>();
                meta.put("confidence", confidence);
                meta.put("category", bestMatch.getCategory());
                meta.put("relatedTags", bestMatch.getTags());
                response.put("meta", meta);
                
                return response;
            }
        }
        
        // Fallback response
        response.put("content", getFallbackResponse(isRussian));
        response.put("meta", getSuggestedCategories());
        
        return response;
    }

    private List<String> extractKeywords(String query) {
        List<String> keywords = new ArrayList<>();
        String[] words = query.toLowerCase().split("\\s+");
        
        for (String word : words) {
            word = word.replaceAll("[^a-zA-Zа-яА-ЯёЁ]", "");
            if (word.length() > 3) {
                keywords.add(word);
            }
        }
        
        return keywords;
    }

    private double calculateScore(Item item, List<String> keywords, String query) {
        double score = 0.0;
        String lowerQuery = query.toLowerCase();
        
        // Title match
        if (item.getTitle() != null) {
            String lowerTitle = item.getTitle().toLowerCase();
            for (String keyword : keywords) {
                if (lowerTitle.contains(keyword)) {
                    score += 0.3;
                }
            }
        }
        
        // Description match
        if (item.getDescription() != null) {
            String lowerDesc = item.getDescription().toLowerCase();
            for (String keyword : keywords) {
                if (lowerDesc.contains(keyword)) {
                    score += 0.2;
                }
            }
        }
        
        // Category match
        if (item.getCategory() != null && lowerQuery.contains(item.getCategory().toLowerCase())) {
            score += 0.3;
        }
        
        // Tags match
        if (item.getTags() != null) {
            String lowerTags = item.getTags().toLowerCase();
            for (String keyword : keywords) {
                if (lowerTags.contains(keyword)) {
                    score += 0.2;
                }
            }
        }
        
        return Math.min(score, 1.0);
    }

    private String generateResponse(Item item, boolean isRussian) {
        if (isRussian) {
            return String.format("Нашел информацию: %s. %s", 
                item.getTitle(), 
                item.getDescription() != null ? item.getDescription().substring(0, Math.min(200, item.getDescription().length())) : ""
            );
        } else {
            return String.format("Found information: %s. %s", 
                item.getTitle(), 
                item.getDescription() != null ? item.getDescription().substring(0, Math.min(200, item.getDescription().length())) : ""
            );
        }
    }

    private String getFallbackResponse(boolean isRussian) {
        if (isRussian) {
            return "К сожалению, я не нашел точного ответа. Попробуйте уточнить вопрос или выберите одну из категорий: трафик, энергия, IoT, экология, транспорт, безопасность, здоровье, образование, жилье, будущее.";
        } else {
            return "Sorry, I couldn't find a specific answer. Try refining your question or choose from these categories: traffic, energy, IoT, ecology, transport, safety, health, education, housing, future.";
        }
    }

    private Map<String, Object> getSuggestedCategories() {
        Map<String, Object> meta = new HashMap<>();
        meta.put("suggestedCategories", Arrays.asList(
            "traffic", "energy", "iot", "ecology", "transport", 
            "safety", "health", "education", "housing", "future"
        ));
        return meta;
    }
}
