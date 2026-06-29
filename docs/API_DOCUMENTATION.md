# API Documentation - Hostel Food Feedback Analytics System

This document catalogs all the REST API endpoints, HTTP request formats, and response JSON models.

## Base URL
`http://localhost:8080`

---

## 1. Authentication Module

### Register User
Creates a new authentication account.
- **URL**: `/api/auth/register`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Body**:
```json
{
  "username": "student_test",
  "email": "test_student@hostel.com",
  "password": "password123",
  "roles": ["student"]
}
```
- **Response**: `200 OK`
```json
{
  "message": "User registered successfully!",
  "username": "student_test",
  "email": "test_student@hostel.com"
}
```

### Login
Authenticates credentials and returns JWT token details.
- **URL**: `/api/auth/login`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Body**:
```json
{
  "username": "student1",
  "password": "password"
}
```
- **Response**: `200 OK`
```json
{
  "accessToken": "ey...",
  "tokenType": "Bearer",
  "refreshToken": "ey...",
  "id": 3,
  "username": "student1",
  "email": "student1@hostel.com",
  "roles": ["ROLE_STUDENT"]
}
```

### Refresh Token
Obtains a new access token using a valid refresh token.
- **URL**: `/api/auth/refresh-token`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Body**:
```json
{
  "refreshToken": "eyJhb..."
}
```
- **Response**: `200 OK`
```json
{
  "accessToken": "ey...",
  "tokenType": "Bearer",
  "refreshToken": "eyJhb...",
  "id": 3,
  "username": "student1",
  "email": "student1@hostel.com",
  "roles": ["ROLE_STUDENT"]
}
```

### Get User Profile
Retrieves the logged-in user profile detail.
- **URL**: `/api/auth/profile`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <jwt_token>`
- **Response**: `200 OK`

---

## 2. Student Module (`ROLE_STUDENT`)

### View Today's Menus
- **URL**: `/api/student/menu/today`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <jwt_token>`
- **Response**: `200 OK`
```json
[
  {
    "id": 1,
    "menuDate": "2026-06-24",
    "mealType": "BREAKFAST",
    "foodItems": "Idli, Vada, Sambhar, Coconut Chutney, Tea/Coffee",
    "createdAt": "2026-06-24 14:45:00"
  }
]
```

### Submit Meal Feedback
- **URL**: `/api/student/feedback`
- **Method**: `POST`
- **Headers**: `Authorization: Bearer <jwt_token>`, `Content-Type: application/json`
- **Body**:
```json
{
  "menuId": 1,
  "mealType": "BREAKFAST",
  "tasteRating": 5,
  "hygieneRating": 4,
  "quantityRating": 5,
  "overallRating": 5,
  "comments": "Absolutely delicious and hot!"
}
```
- **Response**: `200 OK`

### View My Submitted Feedbacks
- **URL**: `/api/student/feedback/my`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <jwt_token>`
- **Response**: `200 OK`

### Raise a Complaint
- **URL**: `/api/student/complaints`
- **Method**: `POST`
- **Headers**: `Authorization: Bearer <jwt_token>`, `Content-Type: application/json`
- **Body**:
```json
{
  "title": "Unclean plates in dining hall",
  "description": "Found stains on some dinner plates. Please wash them properly.",
  "priority": "HIGH"
}
```
- **Response**: `200 OK`

### View My Raised Complaints
- **URL**: `/api/student/complaints/my`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <jwt_token>`
- **Response**: `200 OK`

---

## 3. Administration Module (`ROLE_ADMIN`)

### CRUD Hostels
- **Create**: `POST /api/admin/hostels`
- **Read All**: `GET /api/admin/hostels`
- **Read Single**: `GET /api/admin/hostels/{id}`
- **Update**: `PUT /api/admin/hostels/{id}`
- **Delete**: `DELETE /api/admin/hostels/{id}`

### CRUD Menus
- **Create**: `POST /api/admin/menus`
- **Read All**: `GET /api/admin/menus`
- **Read Single**: `GET /api/admin/menus/{id}`
- **Update**: `PUT /api/admin/menus/{id}`
- **Delete**: `DELETE /api/admin/menus/{id}`

### CRUD Students
- **Create**: `POST /api/admin/students`
- **Read All**: `GET /api/admin/students`
- **Read Single**: `GET /api/admin/students/{id}`
- **Update**: `PUT /api/admin/students/{id}`
- **Delete**: `DELETE /api/admin/students/{id}`
- **Body Example for Create**:
```json
{
  "registerNumber": "REG1002",
  "name": "David Miller",
  "email": "david@hostel.com",
  "phone": "+918887776665",
  "roomNumber": "304-B",
  "yearOfStudy": 2,
  "department": "Mechanical Engineering",
  "hostelId": 1,
  "username": "david_miller",
  "password": "password"
}
```

### View Student Feedbacks
- **Get All Feedback**: `GET /api/admin/feedback`
- **Get Feedback for Menu**: `GET /api/admin/feedback/menu/{menuId}`

### Resolve/Manage Complaints
- **Get All Complaints**: `GET /api/admin/complaints`
- **Get Complaints by Status**: `GET /api/admin/complaints/status/{status}`
- **Update Complaint Status**: `PUT /api/admin/complaints/{id}/status`
  - **Body**: `{"status": "RESOLVED"}`

### Get Dashboard KPI Statistics
- **URL**: `/api/admin/dashboard`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <jwt_token>`
- **Response**: `200 OK`
```json
{
  "totalStudents": 1,
  "totalFeedbacks": 2,
  "totalComplaints": 2,
  "resolvedComplaints": 0,
  "pendingComplaints": 1,
  "averageFoodRating": 3.5,
  "foodQualityScore": 70.0,
  "complaintPercentage": 0.0,
  "mostComplainedMeal": "LUNCH",
  "latestFeedbacks": [...],
  "latestComplaints": [...]
}
```

### Get Analytical Metrics
- **Food Quality Ratings**: `GET /api/admin/analytics/quality`
- **Complaints Distributions**: `GET /api/admin/analytics/complaints`
- **Feedback & Comparison Trends**: `GET /api/admin/analytics/trends`

### Reports Generation History & Download
- **View Report Logs**: `GET /api/admin/reports`
- **Download Report**: `GET /api/admin/reports/download/{type}?format={format}`
  - **Path Variable `type`**: `daily`, `weekly`, `monthly`, `yearly`, `complaint`, `food_quality`
  - **Query Param `format`**: `pdf` (default) or `excel`

---

## 4. Management Module (`ROLE_MANAGEMENT`)

Exposes access to KPI summaries and dashboard panels. All endpoints require `Authorization: Bearer <jwt_token>` header.

- **View Dashboard**: `GET /api/management/dashboard`
- **View Quality Analytics**: `GET /api/management/analytics/quality`
- **View Complaint Distributions**: `GET /api/management/analytics/complaints`
- **View Trend Aggregates**: `GET /api/management/analytics/trends`
- **View Generated Reports History**: `GET /api/management/reports`
- **Download Reports**: `GET /api/management/reports/download/{type}?format={format}`
