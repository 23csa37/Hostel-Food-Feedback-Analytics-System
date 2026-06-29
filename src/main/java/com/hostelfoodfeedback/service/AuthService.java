package com.hostelfoodfeedback.service;

import com.hostelfoodfeedback.dto.request.LoginRequest;
import com.hostelfoodfeedback.dto.request.RegisterRequest;
import com.hostelfoodfeedback.dto.response.JwtResponse;
import com.hostelfoodfeedback.entity.User;

public interface AuthService {
    JwtResponse authenticateUser(LoginRequest loginRequest);
    User registerUser(RegisterRequest registerRequest);
    JwtResponse refreshJwtToken(String refreshToken);
    User getCurrentUserProfile();
}
