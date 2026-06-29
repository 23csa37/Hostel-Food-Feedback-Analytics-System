# Hostel Food Feedback Analytics System - Backend

A complete, production-ready enterprise Spring Boot backend for the **Hostel Food Feedback Analytics System**. 

Built with Java 17, Spring Security 6, JWT Authentication, and Spring Data JPA. Designed around clean layered architecture principles.

---

## 🚀 Key Features

1. **Authentication Module**: Secure signup and login using JWT tokens (Access and Refresh) and password hashing with BCrypt.
2. **Role-Based Authorization**: Distinct permissions for `ROLE_ADMIN`, `ROLE_STUDENT`, and `ROLE_MANAGEMENT`.
3. **Student Operations**: Submit daily meal feedbacks, view ratings history, raise complaints, and read menus.
4. **Administrative Panels**: Full CRUD capabilities for hostels, student registry, food menus, feedback tracking, and resolving complaints.
5. **Analytics and Trends**: Derived ratings, food quality indices, complaints resolution charts, and monthly/yearly comparison grids.
6. **Reporting engine**: Instant report generation in PDF format (using iTextPDF) and Excel spreadsheets (using Apache POI).

---

## 🛠 Technology Stack

- **Java Version**: 17
- **Framework**: Spring Boot 3.2.5
- **Security Engine**: Spring Security 6.x
- **JWT Provider**: JSON Web Tokens (JJWT 0.11.5)
- **Database Driver**: MySQL Connector 8.x
- **ORM Framework**: Spring Data JPA / Hibernate
- **DTO Mapping Compiler**: MapStruct 1.5.5.Final
- **Report Generation**: Apache POI 5.2.3 & iTextPDF 5.5.13.3

---

## 📂 Project Directory Structure

```text
hostel-food-feedback-backend
│
├── src
│   ├── main
│   │   ├── java
│   │   │   └── com
│   │   │       └── hostelfoodfeedback
│   │   │
│   │   │           ├── HostelFoodFeedbackApplication.java
│   │   │
│   │   │           ├── config
│   │   │           │   ├── SecurityConfig.java
│   │   │           │   ├── CorsConfig.java
│   │   │           │   ├── JacksonConfig.java
│   │   │           │   └── ModelMapperConfig.java
│   │   │
│   │   │           ├── security
│   │   │           │   ├── CustomUserDetails.java
│   │   │           │   ├── CustomUserDetailsService.java
│   │   │           │   └── JwtAuthenticationEntryPoint.java
│   │   │
│   │   │           ├── jwt
│   │   │           │   ├── JwtTokenProvider.java
│   │   │           │   ├── JwtAuthenticationFilter.java
│   │   │           │   └── JwtUtils.java
│   │   │
│   │   │           ├── entity
│   │   │           │   ├── User.java
│   │   │           │   ├── Role.java
│   │   │           │   ├── Student.java
│   │   │           │   ├── Hostel.java
│   │   │           │   ├── Menu.java
│   │   │           │   ├── Feedback.java
│   │   │           │   ├── Complaint.java
│   │   │           │   └── Report.java
│   │   │
│   │   │           ├── enums
│   │   │           │   ├── RoleName.java
│   │   │           │   ├── MealType.java
│   │   │           │   ├── ComplaintStatus.java
│   │   │           │   └── Priority.java
│   │   │
│   │   │           ├── repository
│   │   │           │   ├── UserRepository.java
│   │   │           │   ├── RoleRepository.java
│   │   │           │   ├── StudentRepository.java
│   │   │           │   ├── HostelRepository.java
│   │   │           │   ├── MenuRepository.java
│   │   │           │   ├── FeedbackRepository.java
│   │   │           │   ├── ComplaintRepository.java
│   │   │           │   └── ReportRepository.java
│   │   │
│   │   │           ├── dto
│   │   │           │   ├── request
│   │   │           │   │   ├── LoginRequest.java
│   │   │           │   │   ├── RegisterRequest.java
│   │   │           │   │   ├── StudentRequest.java
│   │   │           │   │   ├── FeedbackRequest.java
│   │   │           │   │   ├── ComplaintRequest.java
│   │   │           │   │   ├── MenuRequest.java
│   │   │           │   │   └── HostelRequest.java
│   │   │           │   └── response
│   │   │           │       ├── JwtResponse.java
│   │   │           │       ├── StudentResponse.java
│   │   │           │       ├── FeedbackResponse.java
│   │   │           │       ├── ComplaintResponse.java
│   │   │           │       ├── MenuResponse.java
│   │   │           │       ├── HostelResponse.java
│   │   │           │       └── DashboardResponse.java
│   │   │
│   │   │           ├── mapper
│   │   │           │   ├── StudentMapper.java
│   │   │           │   ├── FeedbackMapper.java
│   │   │           │   ├── ComplaintMapper.java
│   │   │           │   ├── MenuMapper.java
│   │   │           │   └── HostelMapper.java
│   │   │
│   │   │           ├── service
│   │   │           │   ├── AuthService.java
│   │   │           │   ├── StudentService.java
│   │   │           │   ├── FeedbackService.java
│   │   │           │   ├── ComplaintService.java
│   │   │           │   ├── MenuService.java
│   │   │           │   ├── HostelService.java
│   │   │           │   ├── DashboardService.java
│   │   │           │   ├── AnalyticsService.java
│   │   │           │   └── ReportService.java
│   │   │           │
│   │   │           │   └── impl
│   │   │           │       ├── AuthServiceImpl.java
│   │   │           │       ├── StudentServiceImpl.java
│   │   │           │       ├── FeedbackServiceImpl.java
│   │   │           │       ├── ComplaintServiceImpl.java
│   │   │           │       ├── MenuServiceImpl.java
│   │   │           │       ├── HostelServiceImpl.java
│   │   │           │       ├── DashboardServiceImpl.java
│   │   │           │       ├── AnalyticsServiceImpl.java
│   │   │           │       └── ReportServiceImpl.java
│   │   │
│   │   │           ├── controller
│   │   │           │   ├── AuthController.java
│   │   │           │   ├── StudentController.java
│   │   │           │   ├── FeedbackController.java
│   │   │           │   ├── ComplaintController.java
│   │   │           │   ├── MenuController.java
│   │   │           │   ├── HostelController.java
│   │   │           │   ├── DashboardController.java
│   │   │           │   ├── AnalyticsController.java
│   │   │           │   └── ReportController.java
│   │   │
│   │   │           ├── analytics
│   │   │           │   ├── FoodQualityAnalytics.java
│   │   │           │   ├── ComplaintAnalytics.java
│   │   │           │   └── TrendAnalytics.java
│   │   │
│   │   │           ├── dashboard
│   │   │           │   ├── DashboardStatistics.java
│   │   │           │   └── DashboardAggregator.java
│   │   │
│   │   │           ├── report
│   │   │           │   ├── PdfReportGenerator.java
			│   │   │   ├── ExcelReportGenerator.java
│   │   │           │   └── ReportExporter.java
│   │   │
│   │   │           ├── exception
│   │   │           │   ├── ResourceNotFoundException.java
│   │   │           │   ├── BadRequestException.java
│   │   │           │   ├── DuplicateResourceException.java
│   │   │           │   ├── UnauthorizedException.java
│   │   │           │   ├── ErrorResponse.java
│   │   │           │   └── GlobalExceptionHandler.java
│   │   │
│   │   │           ├── validation
│   │   │           │   └── ValidationGroups.java
│   │   │
│   │   │           └── util
│   │   │               ├── AppConstants.java
│   │   │               ├── DateUtil.java
│   │   │               └── FileUtil.java
│   │
│   └── resources
│       ├── application.properties
│       ├── data.sql
│       ├── schema.sql
│
├── postman
│   └── HostelFoodFeedback.postman_collection.json
│
├── docs
│   ├── API_DOCUMENTATION.md
│   └── DATABASE_DESIGN.md
│
├── pom.xml
└── README.md
```

---

## ⚙️ Step-by-Step Project Execution Guide

### Prerequisites
- Install **Java 17 SDK**.
- Install **Apache Maven 3.8+**.
- Install **MySQL Server 8.x** and verify it is running on default port `3306`.

### 1. Database Setup
Log in to your MySQL terminal and create the hostelfeedback database:
```sql
CREATE DATABASE hostel_food_feedback_db;
```

### 2. Configure Credentials
Open the `src/main/resources/application.properties` file and replace the username and password fields with your actual MySQL database credentials:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hostel_food_feedback_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### 3. Build the Application
Compile the backend application and generate dependencies (including the MapStruct compiler implementation classes) using Maven:
```bash
mvn clean compile
```

### 4. Run the Backend Server
Start the Spring Boot backend server application using Maven or execute the compiled jar file:
```bash
mvn spring-boot:run
```
The server will boot up and start listening for HTTP requests on port `8080`. During initial startup, Spring Boot Hibernate will create database tables, and the `data.sql` script will seed the default configurations.

### 5. Testing with Postman
1. Import the Postman collection located at `postman/HostelFoodFeedback.postman_collection.json` into your Postman application.
2. The collection has preconfigured environment tests.
3. Authenticate by firing the **Login User** request with default credentials.
4. You will automatically receive a Bearer JWT Token, saving it to the collection context. Now you can query protected APIs under Student, Admin, and Management.

#### Default Seed Accounts (Password: `password`):
- **Admin**: Username: `admin`, Email: `admin@hostel.com`
- **Student**: Username: `student1`, Email: `student1@hostel.com`
- **Management**: Username: `mgmt`, Email: `mgmt@hostel.com`
