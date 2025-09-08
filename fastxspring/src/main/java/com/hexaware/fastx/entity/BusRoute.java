package com.hexaware.fastx.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data

public class BusRoute {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "route_seq")
    @SequenceGenerator(name = "route_seq", sequenceName = "route_sequence", allocationSize = 1, initialValue = 301)
    private int routeId;

    @ManyToOne // Removed cascade=CascadeType.ALL for safety; adjust as needed
    @JoinColumn(name = "operator_id", nullable = false)
    private BusOperator operator; // Renamed for clarity

    @Column(nullable = false)
    private String busName;

    @Column(nullable = false)
    private String busNumber;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BusType busType;

    @Column(name = "origin", nullable = false)
    private String origin; // Corrected typo

    @Column(name = "destination", nullable = false)
    private String destination;

    @Column(nullable = false)
    private int totalSeats;

    @Column(nullable = false)
    private double fare;

    private String amenities;

    public enum BusType {
        Sleeper_AC, Sleeper_Non_AC, Seater_AC, Seater_Non_AC
    }
}