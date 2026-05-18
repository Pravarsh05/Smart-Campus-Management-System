package com.smartcampus.backend.controller;

import com.smartcampus.backend.model.ERole;
import com.smartcampus.backend.repository.CourseRepository;
import com.smartcampus.backend.repository.UserRepository;
import com.smartcampus.backend.repository.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    UserRepository userRepository;

    @Autowired
    CourseRepository courseRepository;

    @Autowired
    RoleRepository roleRepository;

    @GetMapping("/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();

        long totalUsers = userRepository.count();
        long totalCourses = courseRepository.count();

        // Count users per role
        long studentCount = roleRepository.findByName(ERole.ROLE_STUDENT)
                .map(role -> userRepository.findAll().stream()
                        .filter(u -> u.getRoles().contains(role)).count())
                .orElse(0L);

        long facultyCount = roleRepository.findByName(ERole.ROLE_FACULTY)
                .map(role -> userRepository.findAll().stream()
                        .filter(u -> u.getRoles().contains(role)).count())
                .orElse(0L);

        long adminCount = roleRepository.findByName(ERole.ROLE_ADMIN)
                .map(role -> userRepository.findAll().stream()
                        .filter(u -> u.getRoles().contains(role)).count())
                .orElse(0L);

        stats.put("totalUsers", totalUsers);
        stats.put("totalCourses", totalCourses);
        stats.put("studentCount", studentCount);
        stats.put("facultyCount", facultyCount);
        stats.put("adminCount", adminCount);
        stats.put("systemStatus", "Online");

        return stats;
    }
}
