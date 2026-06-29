package com.hostelfoodfeedback.controller;

import com.hostelfoodfeedback.dto.request.ComplaintRequest;
import com.hostelfoodfeedback.dto.request.FeedbackRequest;
import com.hostelfoodfeedback.dto.request.StudentRequest;
import com.hostelfoodfeedback.dto.response.ComplaintResponse;
import com.hostelfoodfeedback.dto.response.FeedbackResponse;
import com.hostelfoodfeedback.dto.response.MenuResponse;
import com.hostelfoodfeedback.dto.response.StudentResponse;
import com.hostelfoodfeedback.dto.response.UserSummaryResponse;
import com.hostelfoodfeedback.repository.UserRepository;
import com.hostelfoodfeedback.service.ComplaintService;
import com.hostelfoodfeedback.service.FeedbackService;
import com.hostelfoodfeedback.service.MenuService;
import com.hostelfoodfeedback.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
public class StudentController {

    private final FeedbackService feedbackService;
    private final ComplaintService complaintService;
    private final MenuService menuService;
    private final StudentService studentService;
    private final UserRepository userRepository;

    public StudentController(FeedbackService feedbackService, ComplaintService complaintService,
                             MenuService menuService, StudentService studentService,
                             UserRepository userRepository) {
        this.feedbackService = feedbackService;
        this.complaintService = complaintService;
        this.menuService = menuService;
        this.studentService = studentService;
        this.userRepository = userRepository;
    }

    // --- Student Endpoints ---

    @PostMapping("/api/student/feedback")
    public ResponseEntity<FeedbackResponse> submitFeedback(@Valid @RequestBody FeedbackRequest request, Principal principal) {
        FeedbackResponse response = feedbackService.submitFeedback(request, principal.getName());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/api/student/feedback/my")
    public ResponseEntity<List<FeedbackResponse>> getMyFeedback(Principal principal) {
        List<FeedbackResponse> responses = feedbackService.getMyFeedback(principal.getName());
        return ResponseEntity.ok(responses);
    }

    @PostMapping("/api/student/complaints")
    public ResponseEntity<ComplaintResponse> raiseComplaint(@Valid @RequestBody ComplaintRequest request, Principal principal) {
        ComplaintResponse response = complaintService.raiseComplaint(request, principal.getName());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/api/student/complaints/my")
    public ResponseEntity<List<ComplaintResponse>> getMyComplaints(Principal principal) {
        List<ComplaintResponse> responses = complaintService.getMyComplaints(principal.getName());
        return ResponseEntity.ok(responses);
    }

    @GetMapping("/api/student/menu/today")
    public ResponseEntity<List<MenuResponse>> getTodayMenu() {
        List<MenuResponse> responses = menuService.getMenusByDate(LocalDate.now());
        return ResponseEntity.ok(responses);
    }

    @GetMapping("/api/student/menu/all")
    public ResponseEntity<List<MenuResponse>> getAllMenusForStudent() {
        List<MenuResponse> responses = menuService.getAllMenus();
        return ResponseEntity.ok(responses);
    }

    // --- Admin Student CRUD Endpoints ---

    /**
     * Returns all registered Users that do NOT yet have a Student profile.
     * Used to populate the "Select User" dropdown in the Admin → Add Student form.
     */
    @GetMapping("/api/admin/users")
    public ResponseEntity<List<UserSummaryResponse>> getUnassignedUsers() {
        List<UserSummaryResponse> users = userRepository.findUsersWithoutStudentProfile(com.hostelfoodfeedback.enums.RoleName.ROLE_STUDENT)
                .stream()
                .map(u -> new UserSummaryResponse(u.getId(), u.getUsername(), u.getEmail()))
                .collect(Collectors.toList());
        return ResponseEntity.ok(users);
    }

    @PostMapping("/api/admin/students")
    public ResponseEntity<StudentResponse> createStudent(@Valid @RequestBody StudentRequest request) {
        StudentResponse response = studentService.createStudent(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/api/admin/students/{id}")
    public ResponseEntity<StudentResponse> getStudentById(@PathVariable Long id) {
        StudentResponse response = studentService.getStudentById(id);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/api/admin/students")
    public ResponseEntity<List<StudentResponse>> getAllStudents() {
        List<StudentResponse> responses = studentService.getAllStudents();
        return ResponseEntity.ok(responses);
    }

    @PutMapping("/api/admin/students/{id}")
    public ResponseEntity<StudentResponse> updateStudent(@PathVariable Long id, @Valid @RequestBody StudentRequest request) {
        StudentResponse response = studentService.updateStudent(id, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/api/admin/students/{id}")
    public ResponseEntity<?> deleteStudent(@PathVariable Long id) {
        studentService.deleteStudent(id);
        return ResponseEntity.ok(Map.of("message", "Student deleted successfully"));
    }
}
