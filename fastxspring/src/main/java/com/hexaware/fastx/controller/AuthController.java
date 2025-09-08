package com.hexaware.fastx.controller;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hexaware.fastx.dto.AuthRequest;
import com.hexaware.fastx.dto.AuthResponse;
import com.hexaware.fastx.entity.User;
import com.hexaware.fastx.repository.UserRepository;
import com.hexaware.fastx.service.JwtService;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtService jwtService;
    @Autowired
    private UserRepository userRepository;
    
    
    @PostMapping("/login/user")
    public AuthResponse userLogin(@RequestBody AuthRequest request) {
        Authentication auth = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        if (auth.isAuthenticated()) {
            boolean isUser = auth.getAuthorities().stream()
                    .anyMatch(a -> a.getAuthority().equals("ROLE_User"));

            if (!isUser) {
                throw new RuntimeException("Not authorized as user");
            }

            // ✅ Fetch User entity to get userId
            User user = userRepository.findByEmail(request.getEmail())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            return new AuthResponse(
                    jwtService.generateToken(request.getEmail(), "ROLE_User"),
                    "User",
                    request.getEmail(),
                    user.getUserId() // ✅ Include userId
            );
        } else {
            throw new RuntimeException("Invalid login credentials");
        }
    }

    

}
