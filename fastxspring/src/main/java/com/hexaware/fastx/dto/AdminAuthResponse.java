package com.hexaware.fastx.dto;
import lombok.Data;

@Data
public class AdminAuthResponse {
    private String token;
    private String role;
    private String email;
    private int adminId;
    

    // Custom constructor
    public AdminAuthResponse(String token, String role, String email, int adminId) {
        this.token = token;
        this.role = role;
        this.email = email;
        this.adminId = adminId;
        
    }
}
