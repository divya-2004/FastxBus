package com.hexaware.fastx.repository;
import java.util.List;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hexaware.fastx.entity.Payment;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Integer> {
	
	//@Query("SELECT p FROM Payment p WHERE p.booking.bookingId = :bookingId")
    //Payment findByBookingId(@Param("bookingId") int bookingId);
	
	//@Query("SELECT p FROM Payment p JOIN p.bookings b WHERE b.bookingId = :bookingId")
	List<Payment> findByBooking_BookingId(int bookingId);
	//Optional<Payment> findByBooking_BookingId(int bookingId);
}
