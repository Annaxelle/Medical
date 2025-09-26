package com.dms.hospital.medicallms.service;

import com.dms.hospital.medicallms.dto.AuthResponse;
import com.dms.hospital.medicallms.dto.LoginRequest;
import com.dms.hospital.medicallms.dto.RegisterRequest;
import com.dms.hospital.medicallms.entity.User;
import com.dms.hospital.medicallms.entity.UserRole;
import com.dms.hospital.medicallms.repository.UserRepository;
import com.dms.hospital.medicallms.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @Autowired
    private AuthenticationManager authenticationManager;
    
    public AuthResponse register(RegisterRequest request) {
        // Check if user already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email is already registered");
        }
        
        if (request.getEmployeeId() != null && userRepository.existsByEmployeeId(request.getEmployeeId())) {
            throw new RuntimeException("Employee ID is already registered");
        }
        
        // Create new user
        User user = new User();
        user.setEmail(request.getEmail());
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmployeeId(request.getEmployeeId());
        user.setRole(request.getRole());
        user.setDepartment(request.getDepartment());
        user.setSpecialization(request.getSpecialization());
        user.setLicenseNumber(request.getLicenseNumber());
        user.setPhone(request.getPhone());
        user.setIsActive(true);
        user.setEmailVerified(false);
        
        user = userRepository.save(user);
        
        // Generate JWT token
        Map<String, Object> claims = new HashMap<>();
        claims.put("userId", user.getId().toString());
        claims.put("role", user.getRole().name());
        claims.put("firstName", user.getFirstName());
        claims.put("lastName", user.getLastName());
        
        String token = jwtUtil.generateToken(
            org.springframework.security.core.userdetails.User.builder()
                .username(user.getEmail())
                .password(user.getPasswordHash())
                .authorities("ROLE_" + user.getRole().name())
                .build(),
            claims
        );
        
        return new AuthResponse(token, user.getEmail(), user.getFirstName(), 
                              user.getLastName(), user.getRole());
    }
    
    public AuthResponse login(LoginRequest request) {
        // Authenticate user
        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );
        
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Update last login
        user.setLastLogin(LocalDateTime.now());
        userRepository.save(user);
        
        // Generate JWT token
        Map<String, Object> claims = new HashMap<>();
        claims.put("userId", user.getId().toString());
        claims.put("role", user.getRole().name());
        claims.put("firstName", user.getFirstName());
        claims.put("lastName", user.getLastName());
        
        String token = jwtUtil.generateToken(userDetails, claims);
        
        AuthResponse response = new AuthResponse(token, user.getEmail(), user.getFirstName(), 
                                               user.getLastName(), user.getRole());
        response.setDepartment(user.getDepartment());
        response.setSpecialization(user.getSpecialization());
        
        return response;
    }
    
    public AuthResponse verifyToken(String token) {
        try {
            // Validate token
            if (!jwtUtil.validateToken(token)) {
                throw new RuntimeException("Invalid token");
            }
            
            // Extract user info from token
            String email = jwtUtil.extractUsername(token);
            User user = userRepository.findByEmail(email)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            // Return user info
            AuthResponse response = new AuthResponse(token, user.getEmail(), user.getFirstName(), 
                                                   user.getLastName(), user.getRole());
            response.setDepartment(user.getDepartment());
            response.setSpecialization(user.getSpecialization());
            
            return response;
        } catch (Exception e) {
            throw new RuntimeException("Token verification failed");
        }
    }
}
