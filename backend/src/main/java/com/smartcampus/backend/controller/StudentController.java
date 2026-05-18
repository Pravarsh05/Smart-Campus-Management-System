package com.smartcampus.backend.controller;

import com.smartcampus.backend.model.Enrollment;
import com.smartcampus.backend.repository.EnrollmentRepository;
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
@RequestMapping("/api/student")
public class StudentController {

    @Autowired
    EnrollmentRepository enrollmentRepository;

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('STUDENT')")
    public Map<String, Object> getStudentDashboard() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();

        List<Enrollment> enrollments = enrollmentRepository.findByStudentId(userDetails.getId());

        List<Map<String, Object>> courses = enrollments.stream().map(e -> {
            Map<String, Object> c = new HashMap<>();
            c.put("id", e.getCourse().getId());
            c.put("name", e.getCourse().getName());
            c.put("code", e.getCourse().getCode());
            String faculty = e.getCourse().getFaculty() != null
                    ? e.getCourse().getFaculty().getName()
                    : "TBA";
            c.put("faculty", faculty);
            return c;
        }).collect(Collectors.toList());

        Map<String, Object> result = new HashMap<>();
        result.put("enrolledCourses", courses);
        result.put("totalEnrolled", courses.size());

        return result;
    }
}
