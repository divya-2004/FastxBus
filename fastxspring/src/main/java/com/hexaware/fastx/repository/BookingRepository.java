package com.hexaware.fastx.repository;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.hexaware.fastx.entity.Booking;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Integer> {
	List<Booking> findByUser_UserId(int userId);
	

    @Query("""
        SELECT b FROM Booking b 
        LEFT JOIN FETCH b.payment p
        LEFT JOIN FETCH b.user u
        LEFT JOIN FETCH b.schedule s
        LEFT JOIN FETCH s.route r
    """)
    List<Booking> findAllWithPayment();
}
