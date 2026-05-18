# Smart Campus Management System

A Full Stack Java Application (Java FSE) built with Spring Boot and React.

## Project Structure
- `backend/`: Spring Boot backend with JPA, H2 Database, JWT Security, and CORS configuration.
- `frontend/`: React application using Vite, React Router, and Vanilla CSS.

## Features
- **JWT Authentication** – Login/Signup via `/api/auth/signin` and `/api/auth/signup`
- **Token Expiration Validation** – Frontend auto-logs out users when JWT expires
- **Role-based Access Control** – Protected routes and API endpoints for Admin, Faculty, and Student
- **Real Dashboard Data** – All stats and course lists are fetched live from the database
- **Course Management** – Faculty-Course mapping with unique course codes
- **Enrollment Tracking** – Students are linked to courses via an enrollments table
- **CORS Configured** – Backend allows requests from `http://localhost:5173`
- **Premium UI** – Glassmorphism design with gradient text and smooth transitions

## API Endpoints

| Method | Endpoint | Role | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/signin` | Public | Login and receive JWT token |
| POST | `/api/auth/signup` | Public | Register a new user with role |
| GET | `/api/admin/stats` | ADMIN | Total users, courses, and role breakdown |
| GET | `/api/faculty/dashboard` | FACULTY | Assigned courses and enrolled student counts |
| GET | `/api/student/dashboard` | STUDENT | Enrolled courses with code and faculty name |
| GET | `/h2-console` | Public | H2 in-memory database browser |

## Database Schema

```
users         → id, username, name, email, password
roles         → id, name (ROLE_ADMIN / ROLE_FACULTY / ROLE_STUDENT)
user_roles    → user_id, role_id  (many-to-many join)
courses       → id, name, code, faculty_id
enrollments   → id, student_id, course_id
```

## How to Run

> ⚠️ **Important:** The backend must be running **before** you open the frontend. A "Network Error" on the login page means the backend is not started.

### 1. Run the Backend
1. Open a terminal in the `backend/` directory.
2. Run:
   ```bash
   ./mvnw spring-boot:run
   ```
3. Wait for: `Tomcat started on port(s): 8080`

### 2. Run the Frontend
1. Open a terminal in the `frontend/` directory.
2. Install dependencies (first time only):
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser.

### 3. Default Users (auto-seeded on first startup)
| Role | Username | Password |
|------|----------|----------|
| Admin | `admin` | `admin123` |
| Faculty | `faculty` | `faculty123` |
| Student | `student` | `student123` |

Default courses (CS101, DS201, MA101) are assigned to `faculty` and the `student` is pre-enrolled in all three.

You can also register a new account via the Signup page.

## Troubleshooting

| Issue | Cause | Fix |
|-------|-------|-----|
| Network Error on login | Backend not running | Run `./mvnw spring-boot:run` in `backend/` |
| Dashboard shows no data | Backend not running or JWT expired | Restart backend; logout and login again |
| White screen after login | Expired/corrupt JWT | Logout or clear site data, then login |
| Role mismatch / wrong dashboard | Wrong role assigned | Check `user_roles` table in H2 console |
