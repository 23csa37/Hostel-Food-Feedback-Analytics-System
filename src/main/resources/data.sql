-- Seed Data for Hostel Food Feedback Analytics System

-- Insert Roles
INSERT INTO roles (id, name) VALUES (1, 'ROLE_ADMIN') ON DUPLICATE KEY UPDATE name=name;
INSERT INTO roles (id, name) VALUES (2, 'ROLE_STUDENT') ON DUPLICATE KEY UPDATE name=name;
INSERT INTO roles (id, name) VALUES (3, 'ROLE_MANAGEMENT') ON DUPLICATE KEY UPDATE name=name;

-- Insert Users (Passwords are BCrypt encrypted for 'password')
-- Admin User
INSERT INTO users (id, username, email, password, enabled, created_at)
VALUES (1, 'admin', 'admin@hostel.com', '$2a$10$8.27GkZzZfL.hG6Bv2Yw.OPmQ637U/F39e559x54c.q3VjU1z.v1q', true, NOW())
ON DUPLICATE KEY UPDATE username=username;

-- Management User
INSERT INTO users (id, username, email, password, enabled, created_at)
VALUES (2, 'mgmt', 'mgmt@hostel.com', '$2a$10$8.27GkZzZfL.hG6Bv2Yw.OPmQ637U/F39e559x54c.q3VjU1z.v1q', true, NOW())
ON DUPLICATE KEY UPDATE username=username;

-- Student User
INSERT INTO users (id, username, email, password, enabled, created_at)
VALUES (3, 'student1', 'student1@hostel.com', '$2a$10$8.27GkZzZfL.hG6Bv2Yw.OPmQ637U/F39e559x54c.q3VjU1z.v1q', true, NOW())
ON DUPLICATE KEY UPDATE username=username;

-- User Roles Mapping
INSERT INTO user_roles (user_id, role_id) VALUES (1, 1) ON DUPLICATE KEY UPDATE user_id=user_id;
INSERT INTO user_roles (user_id, role_id) VALUES (2, 3) ON DUPLICATE KEY UPDATE user_id=user_id;
INSERT INTO user_roles (user_id, role_id) VALUES (3, 2) ON DUPLICATE KEY UPDATE user_id=user_id;

-- Insert Hostels
INSERT INTO hostels (id, hostel_name, location, warden_name)
VALUES (1, 'Kaveri Boys Hostel', 'North Campus Block A', 'Dr. Ramesh Kumar')
ON DUPLICATE KEY UPDATE hostel_name=hostel_name;

INSERT INTO hostels (id, hostel_name, location, warden_name)
VALUES (2, 'Ganga Girls Hostel', 'South Campus Block B', 'Dr. Sunita Sharma')
ON DUPLICATE KEY UPDATE hostel_name=hostel_name;

-- Insert Students
INSERT INTO students (id, register_number, name, email, phone, room_number, year_of_study, department, hostel_id, user_id)
VALUES (1, 'REG1001', 'Arun Kumar', 'student1@hostel.com', '+919876543210', '102-A', 3, 'Computer Science', 1, 3)
ON DUPLICATE KEY UPDATE register_number=register_number;

-- Insert Menus
INSERT INTO menus (id, menu_date, meal_type, food_items, created_at)
VALUES (1, CURDATE(), 'BREAKFAST', 'Idli, Vada, Sambhar, Coconut Chutney, Tea/Coffee', NOW())
ON DUPLICATE KEY UPDATE food_items=food_items;

INSERT INTO menus (id, menu_date, meal_type, food_items, created_at)
VALUES (2, CURDATE(), 'LUNCH', 'Rice, Dal Fry, Mixed Vegetable Sabzi, Roti, Curd, Pickle', NOW())
ON DUPLICATE KEY UPDATE food_items=food_items;

INSERT INTO menus (id, menu_date, meal_type, food_items, created_at)
VALUES (3, CURDATE(), 'SNACKS', 'Samosa, Mint Chutney, Hot Tea', NOW())
ON DUPLICATE KEY UPDATE food_items=food_items;

INSERT INTO menus (id, menu_date, meal_type, food_items, created_at)
VALUES (4, CURDATE(), 'DINNER', 'Jeera Rice, Paneer Butter Masala, Chapati, Kheer', NOW())
ON DUPLICATE KEY UPDATE food_items=food_items;

-- Insert Feedbacks
INSERT INTO feedbacks (id, student_id, menu_id, meal_type, taste_rating, hygiene_rating, quantity_rating, overall_rating, comments, submitted_at)
VALUES (1, 1, 1, 'BREAKFAST', 4, 5, 4, 4, 'Very good idlis. Soft and tasty.', NOW())
ON DUPLICATE KEY UPDATE comments=comments;

INSERT INTO feedbacks (id, student_id, menu_id, meal_type, taste_rating, hygiene_rating, quantity_rating, overall_rating, comments, submitted_at)
VALUES (2, 1, 2, 'LUNCH', 3, 3, 4, 3, 'Dal was a bit watery, but curd was fresh.', NOW())
ON DUPLICATE KEY UPDATE comments=comments;

-- Insert Complaints
INSERT INTO complaints (id, student_id, title, description, status, priority, created_at, updated_at)
VALUES (1, 1, 'Poor hygiene in dining hall during Lunch', 'Flies were hovering around the vegetable counters. Needs immediate pest control.', 'PENDING', 'HIGH', NOW(), NOW())
ON DUPLICATE KEY UPDATE title=title;

INSERT INTO complaints (id, student_id, title, description, status, priority, created_at, updated_at)
VALUES (2, 1, 'Inadequate drinking water in Kaveri Hostel', 'Water cooler on the first floor is dispensing warm water and has filters overdue for clean-up.', 'IN_PROGRESS', 'MEDIUM', NOW(), NOW())
ON DUPLICATE KEY UPDATE title=title;
