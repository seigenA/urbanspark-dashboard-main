package com.smartcity.catalog.repository;

import com.smartcity.catalog.model.Item;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ItemRepository extends JpaRepository<Item, Long> {
    
    Page<Item> findByIsPublicTrue(Pageable pageable);
    
    @Query("SELECT i FROM Item i WHERE " +
           "(LOWER(i.title) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(i.description) LIKE LOWER(CONCAT('%', :search, '%'))) AND " +
           "i.isPublic = true")
    Page<Item> searchItems(@Param("search") String search, Pageable pageable);
    
    Page<Item> findByRatingAndIsPublicTrue(Integer rating, Pageable pageable);
    
    Page<Item> findByCategoryAndIsPublicTrue(String category, Pageable pageable);
    
    @Query("SELECT i FROM Item i WHERE " +
           "LOWER(i.tags) LIKE LOWER(CONCAT('%', :tag, '%')) AND " +
           "i.isPublic = true")
    Page<Item> findByTagsContaining(@Param("tag") String tag, Pageable pageable);
    
    @Query("SELECT i FROM Item i WHERE " +
           "i.rating >= :minRating AND " +
           "LOWER(i.tags) LIKE LOWER(CONCAT('%', :tag, '%')) AND " +
           "i.isPublic = true")
    Page<Item> findByRatingGreaterThanEqualAndTagsContaining(
        @Param("minRating") Integer minRating, 
        @Param("tag") String tag, 
        Pageable pageable
    );
}
