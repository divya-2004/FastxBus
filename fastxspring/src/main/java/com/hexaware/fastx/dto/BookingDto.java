package com.hexaware.fastx.dto;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class BookingDto {

    private int bookingId;

    @NotNull(message = "User Id cannot be null")
    @Positive(message = "User Id must be positive")
    private int userId;

    @NotNull(message = "Schedule Id cannot be null")
    @Positive(message = "Schedule Id must be positive")
    private int scheduleId;

    @NotNull(message = "Seat Id cannot be null")
    @Positive(message = "Seat Id must be positive")
    private int seatId;

    @Min(value = 0, message = "Total amount must be greater than 0")
    private double totalAmount;

    private String bookingStatus; 
}
