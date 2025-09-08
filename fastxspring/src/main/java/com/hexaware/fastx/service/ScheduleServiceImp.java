package com.hexaware.fastx.service;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.fastx.dto.ScheduleDto;
import com.hexaware.fastx.entity.BusRoute;
import com.hexaware.fastx.entity.Schedule;
import com.hexaware.fastx.entity.Seat;
import com.hexaware.fastx.repository.BusRouteRepository;
import com.hexaware.fastx.repository.ScheduleRepository;

import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;

/**
 * Schedule Service
 * @author Divya
 * Modified: 09/08/2025
 * 
 * 
 *
 */

@Slf4j
@Service
@Transactional
public class ScheduleServiceImp implements IScheduleService {
	@Autowired
	ScheduleRepository repo;
	
	@Autowired
	BusRouteRepository routeRepo;
	@Override
	public Schedule addSchedule(ScheduleDto dto) {
	    BusRoute route = routeRepo.findById(dto.getRouteId())
	            .orElseThrow(() -> new RuntimeException("Route not found"));

	    Schedule schedule = new Schedule();
	    schedule.setRoute(route);
	    schedule.setDepartureTime(dto.getDepartureTime());
	    schedule.setArrivalTime(dto.getArrivalTime());
	    schedule.setDepartureDate(dto.getDepartureDate());
	    List<Seat> seatList = new ArrayList<>();
	    for (int i = 1; i <= route.getTotalSeats(); i++) {
	        Seat seat = new Seat();

	        char row = (char) ('A' + (i - 1) / 10);
	        int col = ((i - 1) % 10) + 1;
	        seat.setSeatNumber(row + String.valueOf(col));
	        
	        seat.setBooked(false);
	        seat.setSchedule(schedule);
	        seatList.add(seat);
	    }
	    schedule.setSeats(seatList);


	    return repo.save(schedule);
	}

	@Override
	public Schedule getScheduleId(int scheduleId) {
		log.info("Get Schedule by Id:{}",scheduleId);
		return repo.findById(scheduleId).orElse(null);
	}
	@Override
	public List<Schedule> getScheduleByRouteId(int routeId){
		log.info("Get Schedule by route Id:{}",routeId);
		return repo.findByRoute_RouteId(routeId);
	}
	@Override
	public List<Schedule> getScheduleByDate(LocalDate departureDate){
		log.info("Get Schedule by Date:{}",departureDate);
		LocalDateTime start=departureDate.atStartOfDay();
		LocalDateTime end=departureDate.atTime(23, 59, 59);
		return repo.findByDepartureTimeBetween(start, end);
	}
	@Override
	public Schedule updateSchedule(Schedule schedule) {
	    Schedule existing = repo.findById(schedule.getScheduleId())
	            .orElseThrow(() -> new RuntimeException("Schedule not found"));
	    existing.setDepartureTime(schedule.getDepartureTime());
	    existing.setArrivalTime(schedule.getArrivalTime());
	    existing.setDepartureDate(schedule.getDepartureDate());
	    
	    return repo.save(existing);
	}
	@Override
	public int getAvailableSeats(int scheduleId) {
	    Schedule schedule = repo.findById(scheduleId)
	            .orElseThrow(() -> new RuntimeException("Schedule not found"));
	    return (int) schedule.getSeats().stream()
	            .filter(seat -> !seat.isBooked())
	            .count();
	}

	@Override
	public String deleteSchedule(int scheduleId) {
		log.warn("Delete Schedule by Id:{}",scheduleId);
		repo.deleteById(scheduleId);
		return "Deleted Successfully";
	}

}
