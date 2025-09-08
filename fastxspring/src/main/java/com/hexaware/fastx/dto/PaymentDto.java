package com.hexaware.fastx.dto;
import java.time.LocalDateTime;
import java.util.List;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class PaymentDto {
    private int paymentId;              // optional, mainly for updates
    private int userId;                 // the user making the payment
    private List<Integer> bookingIds;   // list of booking IDs being paid for
    private double amount;              // total amount of payment
    private String paymentStatus;       // e.g., "Completed"
    private LocalDateTime paymentDate = LocalDateTime.now(); // default to now
    private String transactionId;       // optional, for tracking
}
