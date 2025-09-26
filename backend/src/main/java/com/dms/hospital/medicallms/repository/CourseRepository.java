package com.dms.hospital.medicallms.repository;

import com.dms.hospital.medicallms.entity.Course;
import com.dms.hospital.medicallms.entity.CourseCategory;
import com.dms.hospital.medicallms.entity.DifficultyLevel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface CourseRepository extends JpaRepository<Course, UUID> {
    
    List<Course> findByIsActive(Boolean isActive);
    
    List<Course> findByCategory(CourseCategory category);
    
    List<Course> findByDifficultyLevel(DifficultyLevel difficultyLevel);
    
    List<Course> findByIsMandatory(Boolean isMandatory);
    
    @Query("SELECT c FROM Course c WHERE c.isActive = true ORDER BY c.createdAt DESC")
    List<Course> findActiveCoursesOrderByCreatedAt();
    
    @Query("SELECT c FROM Course c WHERE c.category.id = :categoryId AND c.isActive = true")
    List<Course> findActiveCoursesByCategoryId(@Param("categoryId") UUID categoryId);
    
    @Query("SELECT c FROM Course c WHERE c.difficultyLevel = :level AND c.isActive = true")
    List<Course> findActiveCoursesByDifficultyLevel(@Param("level") DifficultyLevel level);
    
    @Query("SELECT c FROM Course c WHERE c.isMandatory = true AND c.isActive = true")
    List<Course> findActiveMandatoryCourses();
    
    @Query("SELECT c FROM Course c WHERE c.title LIKE %:keyword% OR c.description LIKE %:keyword% AND c.isActive = true")
    List<Course> searchActiveCoursesByKeyword(@Param("keyword") String keyword);
}
