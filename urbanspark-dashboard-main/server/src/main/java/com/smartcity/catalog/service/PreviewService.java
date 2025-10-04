package com.smartcity.catalog.service;

import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

@Service
public class PreviewService {

    public Map<String, String> getPreview(String url) throws IOException {
        Document doc = Jsoup.connect(url).get();
        
        Map<String, String> preview = new HashMap<>();
        
        // Get title
        String title = doc.select("meta[property=og:title]").attr("content");
        if (title.isEmpty()) {
            title = doc.title();
        }
        
        // Get description
        String description = doc.select("meta[property=og:description]").attr("content");
        if (description.isEmpty()) {
            description = doc.select("meta[name=description]").attr("content");
        }
        
        // Trim description
        if (description.length() > 100) {
            description = description.substring(0, 100) + "...";
        }
        
        // Get image
        String image = doc.select("meta[property=og:image]").attr("content");
        
        preview.put("title", title);
        preview.put("description", description);
        preview.put("image", image);
        preview.put("url", url);
        
        return preview;
    }
}
