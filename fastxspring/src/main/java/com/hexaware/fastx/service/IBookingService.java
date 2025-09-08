package com.hexaware.fastx.service;

import java.util.List;
import com.hexaware.fastx.dto.BookingDto;
import com.hexaware.fastx.dto.BookingResponseDto;
import com.hexaware.fastx.entity.Booking;

public interface IBookingService {
    Booking createBooking(BookingDto dto);
    Booking getBookingByBookingId(int bookingId);
    List<Booking> getBookingByUserId(int userId);
   
    String cancelBooking(int bookingId);
   
    Booking updateBooking(Booking booking);
    List<BookingResponseDto> getBookingHistoryByUser(int userId);
    List<BookingResponseDto> getAllBookingResponse();
    
    BookingResponseDto cancelBookingAndReturnDto(int bookingId);
}
