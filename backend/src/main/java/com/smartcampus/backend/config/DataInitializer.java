package com.smartcampus.backend.config;

import com.smartcampus.backend.model.Course;
import com.smartcampus.backend.model.ERole;
import com.smartcampus.backend.model.Enrollment;
import com.smartcampus.backend.model.Role;
import com.smartcampus.backend.model.User;
import com.smartcampus.backend.repository.CourseRepository;
import com.smartcampus.backend.repository.EnrollmentRepository;
import com.smartcampus.backend.repository.RoleRepository;
import com.smartcampus.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired RoleRepository roleRepository;
    @Autowired UserRepository userRepository;
    @Autowired CourseRepository courseRepository;
    @Autowired EnrollmentRepository enrollmentRepository;
    @Autowired PasswordEncoder encoder;

    @Override
    public void run(String... args) throws Exception {

        // --- Roles ---
        if (roleRepository.count() == 0) {
            roleRepository.save(new Role(ERole.ROLE_STUDENT));
            roleRepository.save(new Role(ERole.ROLE_FACULTY));
            roleRepository.save(new Role(ERole.ROLE_ADMIN));
            System.out.println("Roles initialized.");
        }

        // --- Default Users ---
        if (userRepository.count() == 0) {
            Role adminRole   = roleRepository.findByName(ERole.ROLE_ADMIN).get();
            Role facultyRole = roleRepository.findByName(ERole.ROLE_FACULTY).get();
            Role studentRole = roleRepository.findByName(ERole.ROLE_STUDENT).get();

            User admin = new User("admin", "Admin User", "admin@smartcampus.com", encoder.encode("admin123"));
            admin.setRoles(Set.of(adminRole));
            userRepository.save(admin);

            User faculty = new User("faculty", "Faculty User", "faculty@smartcampus.com", encoder.encode("faculty123"));
            faculty.setRoles(Set.of(facultyRole));
            userRepository.save(faculty);

            User student = new User("student", "Student User", "student@smartcampus.com", encoder.encode("student123"));
            student.setRoles(Set.of(studentRole));
            userRepository.save(student);

            System.out.println("Default users initialized.");

            // --- Courses (assigned to faculty) ---
            Course cs101 = new Course("Introduction to Computer Science", "CS101");
            cs101.setFaculty(faculty);
            courseRepository.save(cs101);

            Course ds201 = new Course("Data Structures & Algorithms", "DS201");
            ds201.setFaculty(faculty);
            courseRepository.save(ds201);

            Course ma101 = new Course("Calculus I", "MA101");
            ma101.setFaculty(faculty);
            courseRepository.save(ma101);

            System.out.println("Default courses initialized.");

            // --- Enroll default student in all courses ---
            enrollmentRepository.save(new Enrollment(student, cs101));
            enrollmentRepository.save(new Enrollment(student, ds201));
            enrollmentRepository.save(new Enrollment(student, ma101));

            System.out.println("Default enrollments initialized.");
        }
    }
}
