package com.dms.hospital.medicallms.controller;

import com.dms.hospital.medicallms.entity.Course;
import com.dms.hospital.medicallms.entity.CourseCategory;
import com.dms.hospital.medicallms.entity.DifficultyLevel;
import com.dms.hospital.medicallms.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "*")
public class CourseController {
    
    @Autowired
    private CourseService courseService;
    
    @GetMapping
    public ResponseEntity<List<Course>> getAllCourses() {
        List<Course> courses = courseService.getAllActiveCourses();
        return ResponseEntity.ok(courses);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Course> getCourseById(@PathVariable UUID id) {
        return courseService.getCourseById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<Course>> getCoursesByCategory(@PathVariable UUID categoryId) {
        List<Course> courses = courseService.getCoursesByCategory(categoryId);
        return ResponseEntity.ok(courses);
    }
    
    @GetMapping("/difficulty/{difficulty}")
    public ResponseEntity<List<Course>> getCoursesByDifficulty(@PathVariable DifficultyLevel difficulty) {
        List<Course> courses = courseService.getCoursesByDifficulty(difficulty);
        return ResponseEntity.ok(courses);
    }
    
    @GetMapping("/mandatory")
    public ResponseEntity<List<Course>> getMandatoryCourses() {
        List<Course> courses = courseService.getMandatoryCourses();
        return ResponseEntity.ok(courses);
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<Course>> searchCourses(@RequestParam String keyword) {
        List<Course> courses = courseService.searchCourses(keyword);
        return ResponseEntity.ok(courses);
    }
    
    @GetMapping("/categories")
    public ResponseEntity<List<CourseCategory>> getAllCategories() {
        List<CourseCategory> categories = courseService.getAllCategories();
        return ResponseEntity.ok(categories);
    }
    
    @GetMapping("/categories/{id}")
    public ResponseEntity<CourseCategory> getCategoryById(@PathVariable UUID id) {
        return courseService.getCategoryById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
