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

import com.hexaware.fastx.dto.AdminAuthResponse;
import com.hexaware.fastx.dto.AuthRequest;
import com.hexaware.fastx.entity.Administrator;
import com.hexaware.fastx.repository.AdministratorRepository;
import com.hexaware.fastx.service.JwtService;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminAuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtService jwtService;
   
    @Autowired
    private AdministratorRepository adminRepository;

    
    
    @PostMapping("/login/admin")
    public AdminAuthResponse userLogin(@RequestBody AuthRequest request) {
        Authentication auth = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        if (auth.isAuthenticated()) {
            boolean isAdmin = auth.getAuthorities().stream()
                    .anyMatch(a -> a.getAuthority().equals("ROLE_Admin"));

            if (!isAdmin) {
                throw new RuntimeException("Not authorized as user");
            }
            Administrator admin = adminRepository.findByEmail(request.getEmail())
                    .orElseThrow(() -> new RuntimeException("User not found"));

           
            return new AdminAuthResponse(
                    jwtService.generateToken(request.getEmail(), "ROLE_Admin"),
                    "Admin",
                    request.getEmail(),
                    admin.getAdminId()
                   
            );
        } else {
            throw new RuntimeException("Invalid login credentials");
        }
    }

    

}
