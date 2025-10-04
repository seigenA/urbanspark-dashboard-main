package com.smartcity.catalog;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class CatalogApplication {

    public static void main(String[] args) {
        SpringApplication.run(CatalogApplication.class, args);
        System.out.println("\n🚀 Smart City Catalog API is running on http://localhost:3000");
        System.out.println("📚 API Documentation: http://localhost:3000/api");
        System.out.println("✅ Ready to accept requests\n");
    }
}
