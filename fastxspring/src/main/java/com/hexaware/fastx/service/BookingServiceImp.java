package com.hexaware.fastx.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.fastx.dto.BookingDto;
import com.hexaware.fastx.dto.BookingResponseDto;
import com.hexaware.fastx.entity.Booking;
import com.hexaware.fastx.entity.Payment;
import com.hexaware.fastx.entity.Schedule;
import com.hexaware.fastx.entity.Seat;
import com.hexaware.fastx.entity.User;
import com.hexaware.fastx.exception.BookingException;
import com.hexaware.fastx.exception.ResourceNotFoundException;
import com.hexaware.fastx.repository.BookingRepository;
import com.hexaware.fastx.repository.ScheduleRepository;
import com.hexaware.fastx.repository.SeatRepository;
import com.hexaware.fastx.repository.UserRepository;

import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;

/**
 * Booking Service
 * @author Divya
 * Modified: 09/08/2025
 * 
 * 
 *
 */

@Slf4j
@Service
@Transactional
public class BookingServiceImp implements IBookingService{
	@Autowired
	BookingRepository repo;
	
	
	@Autowired
	UserRepository userRepo;
	
	@Autowired
	ScheduleRepository scheduleRepo;
	
	@Autowired
	SeatRepository seatRepo;
	@Override
	public Booking createBooking(BookingDto dto) {
	    log.info("Creating new booking for User Id: {}", dto.getUserId());

	    Booking booking = new Booking();


	    booking.setTotalAmount(dto.getTotalAmount());
	    booking.setBookingStatus(Booking.BookingStatus.valueOf(dto.getBookingStatus()));

	    User user = userRepo.findById(dto.getUserId())
	            .orElseThrow(() -> new ResourceNotFoundException("User Not Found: " + dto.getUserId()));
	    booking.setUser(user);

	    Schedule schedule = scheduleRepo.findById(dto.getScheduleId())
	            .orElseThrow(() -> new ResourceNotFoundException("Schedule Not Found: " + dto.getScheduleId()));
	    booking.setSchedule(schedule);

	    Seat seat = seatRepo.findById(dto.getSeatId())
	            .orElseThrow(() -> new ResourceNotFoundException("Seat Not Found: " + dto.getSeatId()));

	    if (seat.isBooked()) {
	        throw new BookingException("Seat already booked");
	    }

	    seat.setBooked(true);
	    seatRepo.save(seat);

	    booking.setSeat(seat);

	    Booking savedBooking = repo.save(booking);
	    log.info("✅ Booking created with ID: {}", savedBooking.getBookingId());
	    return savedBooking;
	}


	
	@Override
	public Booking getBookingByBookingId(int bookingId) {
		log.debug("Get booking by Id:{}", bookingId);
		return repo.findById(bookingId).orElse(null);
	}
	@Override
	public List<Booking> getBookingByUserId(int userId) {
		log.debug("Get booking by user Id:{}", userId);
		return repo.findByUser_UserId(userId);
	}
	
	@Override
	public String cancelBooking(int bookingId) {
	    log.info("Cancel booking by Id: {}", bookingId);
	    Booking booking = repo.findById(bookingId)
	            .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

	    booking.setBookingStatus(Booking.BookingStatus.Cancelled);

	    Seat seat = booking.getSeat();
	    if (seat != null) {
	        seat.setBooked(false);
	        seatRepo.save(seat);
	    }

	    if (booking.getPayment() != null) {
	        booking.getPayment().setPaymentStatus(Payment.PaymentStatus.PendingRefund);
	    }

	    repo.save(booking); 
	    return "Booking Cancelled Successfully. Refund request created.";
	}



	
	@Override
	public Booking updateBooking(Booking booking) {
	    log.info("Updating booking with ID: {}", booking.getBookingId());
	    return repo.save(booking); 
	    
	    
	}
	@Override
	public List<BookingResponseDto> getBookingHistoryByUser(int userId) {
	    List<Booking> bookings = repo.findByUser_UserId(userId);

	    return bookings.stream().map(b -> {
	        BookingResponseDto dto = new BookingResponseDto();
	        dto.setBookingId(b.getBookingId());
	        dto.setBookingStatus(b.getBookingStatus().name());
	        dto.setTotalAmount(b.getTotalAmount());
	        dto.setPassengerName(b.getUser().getName());

	        if (b.getSeat() != null)
	            dto.setSeatNumber(b.getSeat().getSeatNumber());

	        if (b.getSchedule() != null) {
	            dto.setDepartureDate(b.getSchedule().getDepartureDate());
	            if (b.getSchedule().getRoute() != null) {
	                dto.setOrigin(b.getSchedule().getRoute().getOrigin());
	                dto.setDestination(b.getSchedule().getRoute().getDestination());
	            }
	        }
	        if (b.getPayment() != null && b.getPayment().getPaymentStatus() != null) {
	            dto.setPaymentStatus(b.getPayment().getPaymentStatus().name());
	        } else {
	            dto.setPaymentStatus("Pending");
	        }

	        return dto;
	    }).toList();
	}
	@Override
	public List<BookingResponseDto> getAllBookingResponse() {
	    List<Booking> bookings = repo.findAllWithPayment();

	    return bookings.stream().map(b -> {
	        BookingResponseDto dto = new BookingResponseDto();
	        dto.setBookingId(b.getBookingId());
	        dto.setBookingStatus(b.getBookingStatus().name());
	        dto.setTotalAmount(b.getTotalAmount());

	        dto.setPassengerName(b.getUser() != null ? b.getUser().getName() : "N/A");

	        if (b.getSchedule() != null) {
	            dto.setDepartureDate(b.getSchedule().getDepartureDate());
	            if (b.getSchedule().getRoute() != null) {
	                dto.setOrigin(b.getSchedule().getRoute().getOrigin());
	                dto.setDestination(b.getSchedule().getRoute().getDestination());
	            }
	        }

	        if (b.getSeat() != null) {
	            dto.setSeatNumber(b.getSeat().getSeatNumber());
	        }

	        if (b.getPayment() != null && b.getPayment().getPaymentStatus() != null) {
	            dto.setPaymentStatus(b.getPayment().getPaymentStatus().name());
	        } else {
	            dto.setPaymentStatus("Pending");
	        }

	        return dto;
	    }).toList();
	}
	
	@Override
	public BookingResponseDto cancelBookingAndReturnDto(int bookingId) {
	    log.info("Cancel booking by Id: {}", bookingId);
	    Booking booking = repo.findById(bookingId)
	            .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

	    booking.setBookingStatus(Booking.BookingStatus.Cancelled);

	    Seat seat = booking.getSeat();
	    if (seat != null) {
	        seat.setBooked(false);
	        seatRepo.save(seat);
	    }

	    if (booking.getPayment() != null) {
	        booking.getPayment().setPaymentStatus(Payment.PaymentStatus.PendingRefund);
	    }

	    Booking updated = repo.save(booking);

	    BookingResponseDto dto = new BookingResponseDto();
	    dto.setBookingId(updated.getBookingId());
	    dto.setBookingStatus(updated.getBookingStatus().name());
	    dto.setTotalAmount(updated.getTotalAmount());
	    dto.setPassengerName(updated.getUser().getName());

	    if (updated.getSeat() != null)
	        dto.setSeatNumber(updated.getSeat().getSeatNumber());

	    if (updated.getSchedule() != null) {
	        dto.setDepartureDate(updated.getSchedule().getDepartureDate());
	        if (updated.getSchedule().getRoute() != null) {
	            dto.setOrigin(updated.getSchedule().getRoute().getOrigin());
	            dto.setDestination(updated.getSchedule().getRoute().getDestination());
	        }
	    }
	    if (updated.getPayment() != null && updated.getPayment().getPaymentStatus() != null) {
	        dto.setPaymentStatus(updated.getPayment().getPaymentStatus().name());
	    } else {
	        dto.setPaymentStatus("Pending");
	    }

	    return dto;
	}


}
