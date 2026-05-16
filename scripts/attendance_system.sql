-- Student Attendance Management System Database
-- MCA Level Project

CREATE DATABASE IF NOT EXISTS attendance_system;
USE attendance_system;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  role ENUM('admin', 'faculty', 'student') NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  phone VARCHAR(15),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Courses Table
CREATE TABLE IF NOT EXISTS courses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  course_code VARCHAR(20) UNIQUE NOT NULL,
  course_name VARCHAR(100) NOT NULL,
  description TEXT,
  semester INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Subjects Table
CREATE TABLE IF NOT EXISTS subjects (
  id INT PRIMARY KEY AUTO_INCREMENT,
  course_id INT NOT NULL,
  subject_code VARCHAR(20) UNIQUE NOT NULL,
  subject_name VARCHAR(100) NOT NULL,
  credits INT,
  faculty_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id),
  FOREIGN KEY (faculty_id) REFERENCES users(id)
);

-- Enrollments Table
CREATE TABLE IF NOT EXISTS enrollments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  student_id INT NOT NULL,
  subject_id INT NOT NULL,
  enrollment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id),
  FOREIGN KEY (subject_id) REFERENCES subjects(id),
  UNIQUE KEY unique_enrollment (student_id, subject_id)
);

-- Attendance Table
CREATE TABLE IF NOT EXISTS attendance (
  id INT PRIMARY KEY AUTO_INCREMENT,
  subject_id INT NOT NULL,
  student_id INT NOT NULL,
  attendance_date DATE NOT NULL,
  status ENUM('present', 'absent', 'late', 'excused') DEFAULT 'absent',
  remarks VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (subject_id) REFERENCES subjects(id),
  FOREIGN KEY (student_id) REFERENCES users(id),
  UNIQUE KEY unique_attendance (subject_id, student_id, attendance_date)
);

-- Study Materials Table
CREATE TABLE IF NOT EXISTS study_materials (
  id INT PRIMARY KEY AUTO_INCREMENT,
  subject_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  material_type ENUM('pdf', 'video', 'document', 'link', 'other') DEFAULT 'document',
  file_url VARCHAR(500),
  uploaded_by INT NOT NULL,
  upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (subject_id) REFERENCES subjects(id),
  FOREIGN KEY (uploaded_by) REFERENCES users(id)
);

-- Admin User
INSERT INTO users (username, password, email, role, first_name, last_name, phone) 
VALUES ('admin', SHA2('admin123', 256), 'admin@university.edu', 'admin', 'Admin', 'User', '9876543210');

-- Faculty Users
INSERT INTO users (username, password, email, role, first_name, last_name, phone) 
VALUES 
('faculty1', SHA2('faculty123', 256), 'dr.sharma@university.edu', 'faculty', 'Dr. Rajesh', 'Sharma', '9876543211'),
('faculty2', SHA2('faculty123', 256), 'prof.gupta@university.edu', 'faculty', 'Prof. Priya', 'Gupta', '9876543212'),
('faculty3', SHA2('faculty123', 256), 'dr.patel@university.edu', 'faculty', 'Dr. Arjun', 'Patel', '9876543213');

-- Student Users
INSERT INTO users (username, password, email, role, first_name, last_name, phone) 
VALUES 
('student1', SHA2('student123', 256), 'student1@university.edu', 'student', 'Ankit', 'Singh', '9123456701'),
('student2', SHA2('student123', 256), 'student2@university.edu', 'student', 'Priya', 'Sharma', '9123456702'),
('student3', SHA2('student123', 256), 'student3@university.edu', 'student', 'Rohan', 'Kumar', '9123456703'),
('student4', SHA2('student123', 256), 'student4@university.edu', 'student', 'Neha', 'Verma', '9123456704'),
('student5', SHA2('student123', 256), 'student5@university.edu', 'student', 'Kavya', 'Desai', '9123456705');

-- Courses
INSERT INTO courses (course_code, course_name, description, semester) 
VALUES 
('MCA', 'Master of Computer Applications', 'Advanced Computer Science Program', 1),
('MCA', 'Master of Computer Applications', 'Advanced Computer Science Program', 2);

-- Subjects for Semester 1
INSERT INTO subjects (course_id, subject_code, subject_name, credits, faculty_id) 
VALUES 
(1, 'DS101', 'Data Structures & Algorithms', 4, 2),
(1, 'WEB101', 'Web Technologies', 3, 3),
(1, 'DB101', 'Database Management Systems', 4, 4);

-- Subjects for Semester 2
INSERT INTO subjects (course_id, subject_code, subject_name, credits, faculty_id) 
VALUES 
(2, 'AI201', 'Artificial Intelligence', 4, 2),
(2, 'CC201', 'Cloud Computing', 3, 3),
(2, 'SEC201', 'Cybersecurity', 4, 4);

-- Enrollments
INSERT INTO enrollments (student_id, subject_id) 
VALUES 
(5, 1), (5, 2), (5, 3),
(6, 1), (6, 2), (6, 3),
(7, 1), (7, 2), (7, 3),
(8, 4), (8, 5), (8, 6),
(9, 4), (9, 5), (9, 6);

-- Sample Attendance Records
INSERT INTO attendance (subject_id, student_id, attendance_date, status, remarks) 
VALUES 
(1, 5, '2024-01-15', 'present', 'On time'),
(1, 5, '2024-01-16', 'present', 'On time'),
(1, 5, '2024-01-17', 'absent', 'Medical reason'),
(1, 6, '2024-01-15', 'present', 'On time'),
(1, 6, '2024-01-16', 'late', '10 minutes late'),
(1, 6, '2024-01-17', 'present', 'On time'),
(2, 5, '2024-01-15', 'present', 'On time'),
(2, 5, '2024-01-16', 'present', 'On time'),
(2, 6, '2024-01-15', 'absent', 'No reason'),
(2, 6, '2024-01-16', 'present', 'On time');

-- Study Materials
INSERT INTO study_materials (subject_id, title, description, material_type, file_url, uploaded_by) 
VALUES 
(1, 'Data Structures Introduction', 'Learn basic concepts of Data Structures', 'pdf', '/materials/ds-intro.pdf', 2),
(1, 'Sorting Algorithms', 'Complete guide to sorting algorithms', 'document', '/materials/sorting.docx', 2),
(2, 'HTML & CSS Basics', 'Web development fundamentals', 'video', 'https://example.com/html-css-video', 3),
(2, 'JavaScript Advanced Concepts', 'Deep dive into JavaScript', 'pdf', '/materials/js-advanced.pdf', 3),
(3, 'SQL Tutorial', 'Complete SQL guide for beginners', 'video', 'https://example.com/sql-tutorial', 4),
(3, 'Database Design Principles', 'Normalization and database design', 'document', '/materials/db-design.pdf', 4);

CREATE INDEX idx_attendance_subject ON attendance(subject_id);
CREATE INDEX idx_attendance_student ON attendance(student_id);
CREATE INDEX idx_enrollments_student ON enrollments(student_id);
CREATE INDEX idx_subjects_faculty ON subjects(faculty_id);
