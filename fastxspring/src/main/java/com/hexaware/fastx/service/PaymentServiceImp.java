package com.hexaware.fastx.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.fastx.dto.PaymentDto;
import com.hexaware.fastx.entity.Booking;
import com.hexaware.fastx.entity.Payment;
import com.hexaware.fastx.entity.User;
import com.hexaware.fastx.repository.BookingRepository;
import com.hexaware.fastx.repository.PaymentRepository;
import com.hexaware.fastx.repository.UserRepository;

import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;

/**
 * Payment Service
 * Handles payment creation, refund requests, and admin refund processing.
 * 
 * Author: Divya
 * Last Modified: 09/08/2025
 */
@Slf4j
@Service
@Transactional
public class PaymentServiceImp implements IPaymentService {

    @Autowired
    private PaymentRepository repo;

    @Autowired
    private BookingRepository bookingRepo;

    @Autowired
    private UserRepository userRepo;
    
    @Override
    public Payment getPaymentByPaymentId(int paymentId) {
        log.debug("Fetching Payment by ID: {}", paymentId);
        return repo.findById(paymentId).orElse(null);
    }
    @Override
    public List<Payment> makePayment(PaymentDto dto) {
        User user = userRepo.findById(dto.getUserId())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        List<Booking> bookings = bookingRepo.findAllById(dto.getBookingIds());
        List<Payment> payments = new ArrayList<>();

        for (Booking b : bookings) {
            Payment payment = new Payment();
            payment.setUser(user);
            payment.setPaymentDate(LocalDateTime.now());
            payment.setPaymentStatus(Payment.PaymentStatus.Completed);

            payment.setBooking(b);
            b.setPayment(payment);
            b.setBookingStatus(Booking.BookingStatus.Confirmed);

            payments.add(payment);
        }

        return repo.saveAll(payments); 
    }

    @Override
    public List<Payment> getPaymentByBookingId(int bookingId) {
        log.debug("Fetching Payment(s) by Booking ID: {}", bookingId);
        List<Payment> payments = repo.findByBooking_BookingId(bookingId);
        if (payments.isEmpty()) {
            throw new RuntimeException("No payments found for bookingId: " + bookingId);
        }
        return payments;
    }



    @Override
    public String requestRefund(int paymentId) {
        log.info("User requested refund for payment ID {}", paymentId);
        return repo.findById(paymentId).map(payment -> {
            payment.setPaymentStatus(Payment.PaymentStatus.PendingRefund);
            payment.setPaymentDate(LocalDateTime.now());
            repo.save(payment);
            return "Refund request submitted, waiting for admin approval.";
        }).orElse("Payment not found");
    }
    @Override
    public String refundPayment(int paymentId) {
        log.info("Admin processing refund for payment ID {}", paymentId);
        return repo.findById(paymentId).map(payment -> {
            // ✅ Update payment status
            payment.setPaymentStatus(Payment.PaymentStatus.Refunded);

            // ✅ Mark the associated booking as cancelled (1-to-1)
            if (payment.getBooking() != null) {
                payment.getBooking().setBookingStatus(Booking.BookingStatus.Cancelled);
            }

            repo.save(payment);
            return "Payment Refunded Successfully";
        }).orElse("Payment not found");
    }


    @Override
    public List<Payment> getAllPayment() {
        log.debug("Fetching all payments");
        return repo.findAll();
    }
}
