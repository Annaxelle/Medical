package com.dms.hospital.medicallms.service;

import com.dms.hospital.medicallms.entity.Course;
import com.dms.hospital.medicallms.entity.CourseCategory;
import com.dms.hospital.medicallms.entity.DifficultyLevel;
import com.dms.hospital.medicallms.repository.CourseCategoryRepository;
import com.dms.hospital.medicallms.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class CourseService {
    
    @Autowired
    private CourseRepository courseRepository;
    
    @Autowired
    private CourseCategoryRepository courseCategoryRepository;
    
    public List<Course> getAllActiveCourses() {
        return courseRepository.findActiveCoursesOrderByCreatedAt();
    }
    
    public List<Course> getCoursesByCategory(UUID categoryId) {
        return courseRepository.findActiveCoursesByCategoryId(categoryId);
    }
    
    public List<Course> getCoursesByDifficulty(DifficultyLevel difficulty) {
        return courseRepository.findActiveCoursesByDifficultyLevel(difficulty);
    }
    
    public List<Course> getMandatoryCourses() {
        return courseRepository.findActiveMandatoryCourses();
    }
    
    public List<Course> searchCourses(String keyword) {
        return courseRepository.searchActiveCoursesByKeyword(keyword);
    }
    
    public Optional<Course> getCourseById(UUID id) {
        return courseRepository.findById(id);
    }
    
    public List<CourseCategory> getAllCategories() {
        return courseCategoryRepository.findAll();
    }
    
    public Optional<CourseCategory> getCategoryById(UUID id) {
        return courseCategoryRepository.findById(id);
    }
}
