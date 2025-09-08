package com.hexaware.fastx.dto;
import lombok.Data;

@Data
public class OperatorAuthResponse {
    private String token;
    private String role;
    private String email;
    private int operatorId;
    

    // Custom constructor
    public OperatorAuthResponse(String token, String role, String email, int operatorId) {
        this.token = token;
        this.role = role;
        this.email = email;
        this.operatorId = operatorId;
        
    }
}
