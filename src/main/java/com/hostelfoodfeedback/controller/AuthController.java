package com.hostelfoodfeedback.controller;

import com.hostelfoodfeedback.dto.request.LoginRequest;
import com.hostelfoodfeedback.dto.request.RegisterRequest;
import com.hostelfoodfeedback.dto.response.JwtResponse;
import com.hostelfoodfeedback.entity.User;
import com.hostelfoodfeedback.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<JwtResponse> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        JwtResponse jwtResponse = authService.authenticateUser(loginRequest);
        return ResponseEntity.ok(jwtResponse);
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterRequest registerRequest) {
        User user = authService.registerUser(registerRequest);
        return ResponseEntity.ok(Map.of(
                "message", "User registered successfully!",
                "username", user.getUsername(),
                "email", user.getEmail()
        ));
    }

    @PostMapping("/refresh-token")
    public ResponseEntity<JwtResponse> refreshToken(@RequestBody Map<String, String> requestMap) {
        String token = requestMap.get("refreshToken");
        JwtResponse jwtResponse = authService.refreshJwtToken(token);
        return ResponseEntity.ok(jwtResponse);
    }

    @GetMapping("/profile")
    public ResponseEntity<User> getUserProfile() {
        User user = authService.getCurrentUserProfile();
        return ResponseEntity.ok(user);
    }
}
