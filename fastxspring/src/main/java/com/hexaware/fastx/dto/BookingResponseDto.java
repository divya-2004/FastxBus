package com.hexaware.fastx.dto;

import java.time.LocalDate;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class BookingResponseDto {
    private int bookingId;
    private String bookingStatus;
    private double totalAmount;
    private String seatNumber;
    private String origin;
    private String destination;
    private LocalDate departureDate;
    private String passengerName;
    private String paymentStatus;
}