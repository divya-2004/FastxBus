package com.hexaware.fastx.entity;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.SequenceGenerator;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Data
@NoArgsConstructor
public class Schedule {
	@Id
	@GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "schedule_seq")
    @SequenceGenerator(name = "schedule_seq", sequenceName = "schedule_sequence", allocationSize = 1, initialValue = 601)
	private int scheduleId;
	
	@ManyToOne
	@JoinColumn(name = "route_id", nullable = false)
	private BusRoute route;

	private LocalDateTime departureTime;
	private LocalDateTime arrivalTime;
	
	
	@OneToMany(mappedBy = "schedule", cascade = CascadeType.ALL)
	@JsonIgnore
	private List<Seat> seats;

	private LocalDate departureDate;
}
