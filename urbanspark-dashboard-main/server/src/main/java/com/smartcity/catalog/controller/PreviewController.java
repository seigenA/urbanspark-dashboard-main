package com.smartcity.catalog.controller;

import com.smartcity.catalog.service.PreviewService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class PreviewController {

    @Autowired
    private PreviewService previewService;

    @GetMapping("/preview")
    public ResponseEntity<?> getPreview(@RequestParam String url) {
        try {
            if (url == null || url.trim().isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "URL is required"));
            }
            
            Map<String, String> preview = previewService.getPreview(url);
            return ResponseEntity.ok(preview);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", "Failed to fetch preview: " + e.getMessage()));
        }
    }
}
