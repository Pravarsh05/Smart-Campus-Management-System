package com.smartcampus.backend.controller;

import com.smartcampus.backend.model.Course;

import com.smartcampus.backend.repository.CourseRepository;
import com.smartcampus.backend.repository.EnrollmentRepository;
import com.smartcampus.backend.repository.UserRepository;
import com.smartcampus.backend.security.services.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/faculty")
public class FacultyController {

    @Autowired
    CourseRepository courseRepository;

    @Autowired
    EnrollmentRepository enrollmentRepository;

    @Autowired
    UserRepository userRepository;

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('FACULTY')")
    public Map<String, Object> getFacultyDashboard() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();

        List<Course> courses = courseRepository.findByFacultyId(userDetails.getId());

        List<Map<String, Object>> courseData = courses.stream().map(course -> {
            Map<String, Object> c = new HashMap<>();
            c.put("id", course.getId());
            c.put("name", course.getName());
            c.put("code", course.getCode());
            long studentCount = enrollmentRepository.findByCourseId(course.getId()).size();
            c.put("enrolledStudents", studentCount);
            return c;
        }).collect(Collectors.toList());

        Map<String, Object> result = new HashMap<>();
        result.put("courses", courseData);
        result.put("totalCourses", courses.size());

        return result;
    }
}
