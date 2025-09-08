package com.hexaware.fastx.entity;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) 
    private int paymentId;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

   // @OneToOne
    //@JoinColumn(name = "booking_id")
    //private Booking booking;
    //@ManyToMany
    //@JoinTable(
       // name = "payment_booking",
     //   joinColumns = @JoinColumn(name = "payment_id"),
      //  inverseJoinColumns = @JoinColumn(name = "booking_id")
    //)
    //@OneToMany(mappedBy = "payment", cascade = CascadeType.ALL)
    //@JsonIgnore
    //private List<Booking> bookings = new ArrayList<>();
    
    @OneToOne(mappedBy = "payment", cascade = CascadeType.ALL)
    @JsonIgnore
    private Booking booking;
    //private List<Booking> bookings = new ArrayList<>();
    //private Booking booking;

    private LocalDateTime paymentDate;

    @Enumerated(EnumType.STRING)
    private PaymentStatus paymentStatus = PaymentStatus.PendingRefund;

    public enum PaymentStatus {
        Completed, PendingRefund, Refunded
    }
}
