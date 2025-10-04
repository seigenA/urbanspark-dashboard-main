package com.smartcity.catalog.service;

import org.apache.commons.io.FilenameUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class FileService {

    @Value("${file.upload.dir}")
    private String uploadDir;

    private static final List<String> ALLOWED_EXTENSIONS = Arrays.asList("jpg", "jpeg", "png", "pdf");
    private static final long MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

    public Map<String, Object> uploadFile(MultipartFile file) throws IOException {
        if (file.isEmpty()) {
            throw new RuntimeException("File is empty");
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new RuntimeException("File size exceeds 5MB limit");
        }

        String extension = FilenameUtils.getExtension(file.getOriginalFilename());
        if (!ALLOWED_EXTENSIONS.contains(extension.toLowerCase())) {
            throw new RuntimeException("Invalid file type. Only JPG, PNG, and PDF are allowed");
        }

        // Create upload directory if it doesn't exist
        File uploadDirFile = new File(uploadDir);
        if (!uploadDirFile.exists()) {
            uploadDirFile.mkdirs();
        }

        // Generate unique filename
        String filename = UUID.randomUUID().toString() + "." + extension;
        Path filePath = Paths.get(uploadDir, filename);

        // Save file
        Files.write(filePath, file.getBytes());

        Map<String, Object> response = new HashMap<>();
        response.put("url", "/files/" + filename);
        response.put("filename", filename);
        response.put("size", file.getSize());

        return response;
    }

    public byte[] getFile(String filename) throws IOException {
        Path filePath = Paths.get(uploadDir, filename);
        
        if (!Files.exists(filePath)) {
            throw new RuntimeException("File not found");
        }

        return Files.readAllBytes(filePath);
    }

    public String getContentType(String filename) {
        String extension = FilenameUtils.getExtension(filename).toLowerCase();
        
        return switch (extension) {
            case "jpg", "jpeg" -> "image/jpeg";
            case "png" -> "image/png";
            case "pdf" -> "application/pdf";
            default -> "application/octet-stream";
        };
    }
}
