package com.hexaware.fastx.dto;

import lombok.Data;

@Data
public class AuthResponse {
    private String token;
    private String role;
    private String email;
    private int userId;
    

    // Custom constructor
    public AuthResponse(String token, String role, String email, int userId) {
        this.token = token;
        this.role = role;
        this.email = email;
        this.userId = userId;
        
    }
}
