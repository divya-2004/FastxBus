package com.hexaware.fastx.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hexaware.fastx.dto.PaymentDto;
import com.hexaware.fastx.entity.Payment;
import com.hexaware.fastx.service.IPaymentService;

import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;

/**
 * Payment Controller
 * @author Divya
 * Modified: 10/08/2025
 * make payment
 * get payment by id
 * get payment by booking id
 * get all payments
 * refund payment
 */

@Slf4j
 @RestController
 @RequestMapping("/api/payment")
 @CrossOrigin(origins = "http://localhost:3000")
 public class PaymentRestController {

     @Autowired
     private IPaymentService service;

     @PostMapping("/make")
     @PreAuthorize("hasRole('User')")
     public List<Payment> makePayment(@RequestBody @Valid PaymentDto dto) {
         log.info("REST API called: Make Payment");
         return service.makePayment(dto);
     }

     @PutMapping("/request-refund/{paymentId}")
     @PreAuthorize("hasRole('User')")
     public String requestRefund(@PathVariable int paymentId) {
         log.info("REST API called: Request Refund by PaymentId: {}", paymentId);
         return service.requestRefund(paymentId);
     }

     @PutMapping("/refund/{paymentId}")
     @PreAuthorize("hasRole('Admin')")
     public ResponseEntity<String> refundPayment(@PathVariable int paymentId) {
         log.info("REST API called: Refund Payment by Id: {}", paymentId);
         String result = service.refundPayment(paymentId);
         if (result.equals("Payment not found")) {
             return ResponseEntity.status(HttpStatus.NOT_FOUND).body(result);
         }
         return ResponseEntity.ok(result);
     }

     @GetMapping("/getbyid/{paymentId}")
     @PreAuthorize("hasAnyRole('User','Admin')")
     public Payment getPaymentById(@PathVariable int paymentId) {
         log.info("REST API called: Get Payment by Id: {}", paymentId);
         return service.getPaymentByPaymentId(paymentId);
     }

     /**@GetMapping("/getbybooking/{bookingId}")
     @PreAuthorize("hasAnyRole('User','Admin')")
     public List<Payment> getPaymentByBooking(@PathVariable int bookingId) {
         log.info("REST API called: Get Payment by Booking Id: {}", bookingId);
         return service.getPaymentByBookingId(bookingId);
     }*/
     @GetMapping("/getbybooking/{bookingId}")
     @PreAuthorize("hasAnyRole('User','Admin')")
     public List<Payment> getPaymentByBooking(@PathVariable int bookingId) {
         log.info("REST API called: Get Payment(s) by Booking Id: {}", bookingId);
         return service.getPaymentByBookingId(bookingId);
     }



     @GetMapping("/getall")
     @PreAuthorize("hasRole('Admin')")
     public List<Payment> getAllPayment() {
         log.info("REST API called: Get All Payments");
         return service.getAllPayment();
     }
 }
