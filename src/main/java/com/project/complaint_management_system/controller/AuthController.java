package com.project.complaint_management_system.controller;

import com.project.complaint_management_system.dto.request.LoginRequest;
import com.project.complaint_management_system.dto.request.RegisterRequest;
import com.project.complaint_management_system.dto.response.AuthResponse;
import com.project.complaint_management_system.entity.User;
import com.project.complaint_management_system.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public User register(@RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }

}
