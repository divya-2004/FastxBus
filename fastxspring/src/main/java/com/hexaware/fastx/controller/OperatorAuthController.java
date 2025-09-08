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
import com.hexaware.fastx.dto.OperatorAuthResponse;
import com.hexaware.fastx.entity.BusOperator;
import com.hexaware.fastx.repository.BusOperatorRepository;
import com.hexaware.fastx.service.JwtService;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class OperatorAuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtService jwtService;
    
    @Autowired
    private BusOperatorRepository operatorRepository;
    
    @PostMapping("/login/operator")
    public OperatorAuthResponse userLogin(@RequestBody AuthRequest request) {
        Authentication auth = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        if (auth.isAuthenticated()) {
            boolean isOperator = auth.getAuthorities().stream()
                    .anyMatch(a -> a.getAuthority().equals("ROLE_Operator"));

            if (!isOperator) {
                throw new RuntimeException("Not authorized as Operator");
            }
            BusOperator operator = operatorRepository.findByEmail(request.getEmail())
                    .orElseThrow(() -> new RuntimeException("User not found"));

           
            return new OperatorAuthResponse(
                    jwtService.generateToken(request.getEmail(), "ROLE_Operator"),
                    "Operator",
                    request.getEmail(), 
                    operator.getOperatorId()
                   
            );
        } else {
            throw new RuntimeException("Invalid login credentials");
        }
    }

    

}
