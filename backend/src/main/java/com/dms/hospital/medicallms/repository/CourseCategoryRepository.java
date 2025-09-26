package com.dms.hospital.medicallms.repository;

import com.dms.hospital.medicallms.entity.CourseCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface CourseCategoryRepository extends JpaRepository<CourseCategory, UUID> {
    
    boolean existsByName(String name);
}
