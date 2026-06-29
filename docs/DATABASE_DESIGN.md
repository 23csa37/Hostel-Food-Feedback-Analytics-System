# Database Design - Hostel Food Feedback Analytics System

This document outlines the database design of the system, including table structures, fields, data types, primary and foreign key constraints, and entity-relationship mappings.

## Database Engine
- **Database Product**: MySQL 8.x
- **Schema Name**: `hostel_food_feedback_db`

---

## Entity Relationship Details

### 1. `roles` Table
Stores user role types.
- `id` (BIGINT PK): Unique identifier.
- `name` (VARCHAR(50)): Unique name (e.g. `ROLE_ADMIN`, `ROLE_STUDENT`, `ROLE_MANAGEMENT`).

### 2. `users` Table
Stores authentication details for all users (Admin, Student, Management).
- `id` (BIGINT PK): Unique identifier.
- `username` (VARCHAR(100)): Unique login name.
- `email` (VARCHAR(150)): Unique email address.
- `password` (VARCHAR(255)): BCrypt encrypted password.
- `enabled` (BOOLEAN): Active status of account.
- `created_at` (TIMESTAMP): Creation date time.

### 3. `user_roles` Table
Many-to-Many junction table matching users to roles.
- `user_id` (BIGINT FK): References `users(id)`.
- `role_id` (BIGINT FK): References `roles(id)`.

### 4. `hostels` Table
Stores hostel blocks details.
- `id` (BIGINT PK): Unique identifier.
- `hostel_name` (VARCHAR(100)): Name of the hostel.
- `location` (VARCHAR(150)): Block location.
- `warden_name` (VARCHAR(100)): Name of the hostel warden.

### 5. `students` Table
Stores detailed information of students, linked to their authentication user profile and hostel.
- `id` (BIGINT PK): Unique identifier.
- `register_number` (VARCHAR(50)): Unique registration number.
- `name` (VARCHAR(100)): Name of student.
- `email` (VARCHAR(150)): Unique email address.
- `phone` (VARCHAR(20)): Phone number.
- `room_number` (VARCHAR(20)): Room block number.
- `year_of_study` (INT): Current college study year (1-5).
- `department` (VARCHAR(100)): Engineering/Science department name.
- `hostel_id` (BIGINT FK): References `hostels(id)`.
- `user_id` (BIGINT FK): References `users(id)`.

### 6. `menus` Table
Stores daily meal menus.
- `id` (BIGINT PK): Unique identifier.
- `menu_date` (DATE): Target date of menu.
- `meal_type` (VARCHAR(20)): Type of meal (`BREAKFAST`, `LUNCH`, `SNACKS`, `DINNER`).
- `food_items` (TEXT): Full list of food items.
- `created_at` (TIMESTAMP): Creation date time.

### 7. `feedbacks` Table
Stores ratings submitted by students on specific meals.
- `id` (BIGINT PK): Unique identifier.
- `student_id` (BIGINT FK): References `students(id)`.
- `menu_id` (BIGINT FK): References `menus(id)`.
- `meal_type` (VARCHAR(20)): Type of meal rated.
- `taste_rating` (INT): Taste rating (1-5).
- `hygiene_rating` (INT): Hygiene rating (1-5).
- `quantity_rating` (INT): Quantity rating (1-5).
- `overall_rating` (INT): Overall rating (1-5).
- `comments` (TEXT): Descriptive remarks.
- `submitted_at` (TIMESTAMP): Submission date time.

### 8. `complaints` Table
Stores complaints raised by students.
- `id` (BIGINT PK): Unique identifier.
- `student_id` (BIGINT FK): References `students(id)`.
- `title` (VARCHAR(255)): Headline of the complaint.
- `description` (TEXT): Detailed description.
- `status` (VARCHAR(20)): Status (`PENDING`, `IN_PROGRESS`, `RESOLVED`, `REJECTED`).
- `priority` (VARCHAR(20)): Priority (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`).
- `created_at` (TIMESTAMP): Date time of submission.
- `updated_at` (TIMESTAMP): Date time of last state modification.

### 9. `reports` Table
Stores log database entries of generated PDF and Excel reports.
- `id` (BIGINT PK): Unique identifier.
- `report_type` (VARCHAR(50)): Type of report (`DAILY`, `WEEKLY`, `MONTHLY`, `YEARLY`, `COMPLAINT`, `FOOD_QUALITY`).
- `generated_by` (BIGINT FK): References `users(id)`.
- `generated_at` (TIMESTAMP): Date time generated.
- `file_name` (VARCHAR(255)): File location path.
