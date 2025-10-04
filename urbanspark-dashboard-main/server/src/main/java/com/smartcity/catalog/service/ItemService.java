package com.smartcity.catalog.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.smartcity.catalog.dto.ItemRequest;
import com.smartcity.catalog.model.Item;
import com.smartcity.catalog.model.User;
import com.smartcity.catalog.repository.ItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class ItemService {

    @Autowired
    private ItemRepository itemRepository;

    @Autowired
    private UserService userService;

    private final ObjectMapper objectMapper = new ObjectMapper();

    public Page<Item> getAllItems(String search, Integer rating, String tag, Integer ratingGte, 
                                   String category, Pageable pageable) {
        // Complex filtering
        if (ratingGte != null && tag != null) {
            return itemRepository.findByRatingGreaterThanEqualAndTagsContaining(ratingGte, tag, pageable);
        }
        
        if (search != null && !search.isEmpty()) {
            return itemRepository.searchItems(search, pageable);
        }
        
        if (rating != null) {
            return itemRepository.findByRatingAndIsPublicTrue(rating, pageable);
        }
        
        if (tag != null) {
            return itemRepository.findByTagsContaining(tag, pageable);
        }
        
        if (category != null) {
            return itemRepository.findByCategoryAndIsPublicTrue(category, pageable);
        }
        
        return itemRepository.findByIsPublicTrue(pageable);
    }

    public Item getItemById(Long id) {
        return itemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item not found"));
    }

    public Item createItem(ItemRequest request, Long userId) {
        User author = userService.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Item item = new Item();
        item.setTitle(request.getTitle());
        item.setCategory(request.getCategory());
        item.setYear(request.getYear());
        item.setDescription(request.getDescription());
        item.setRating(request.getRating());
        item.setIsPublic(request.getIsPublic());
        item.setImageUrl(request.getImageUrl());
        item.setFileUrl(request.getFileUrl());
        item.setAuthor(author);

        // Convert tags list to JSON string
        if (request.getTags() != null) {
            try {
                item.setTags(objectMapper.writeValueAsString(request.getTags()));
            } catch (JsonProcessingException e) {
                item.setTags("[]");
            }
        }

        return itemRepository.save(item);
    }

    public Item updateItem(Long id, ItemRequest request, Long userId) {
        Item item = getItemById(id);

        if (!item.getAuthor().getId().equals(userId)) {
            throw new RuntimeException("You can only update your own items");
        }

        if (request.getTitle() != null) item.setTitle(request.getTitle());
        if (request.getCategory() != null) item.setCategory(request.getCategory());
        if (request.getYear() != null) item.setYear(request.getYear());
        if (request.getDescription() != null) item.setDescription(request.getDescription());
        if (request.getRating() != null) item.setRating(request.getRating());
        if (request.getIsPublic() != null) item.setIsPublic(request.getIsPublic());
        if (request.getImageUrl() != null) item.setImageUrl(request.getImageUrl());
        if (request.getFileUrl() != null) item.setFileUrl(request.getFileUrl());

        if (request.getTags() != null) {
            try {
                item.setTags(objectMapper.writeValueAsString(request.getTags()));
            } catch (JsonProcessingException e) {
                // Keep existing tags
            }
        }

        return itemRepository.save(item);
    }

    public void deleteItem(Long id, Long userId) {
        Item item = getItemById(id);

        if (!item.getAuthor().getId().equals(userId)) {
            throw new RuntimeException("You can only delete your own items");
        }

        itemRepository.delete(item);
    }
}
