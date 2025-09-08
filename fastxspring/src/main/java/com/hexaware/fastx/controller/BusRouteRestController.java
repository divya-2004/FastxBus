package com.hexaware.fastx.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hexaware.fastx.dto.BusRouteDto;
import com.hexaware.fastx.entity.BusRoute;
import com.hexaware.fastx.service.IBusRouteService;

import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;

/**
 * Bus Route Controller
 * @author Divya
 * Modified: 10/08/2025
 * add bus route
 * update bus route
 * get all bus routes
 * search bus route
 * delete bus route by id
 */



@Slf4j

@RestController
@RequestMapping("/api/route")
@CrossOrigin(origins = "http://localhost:3000")
public class BusRouteRestController {

    @Autowired
    IBusRouteService service;

    @PostMapping("/add")
    @PreAuthorize("hasRole('Admin')")
    public BusRoute addBusRoute(@RequestBody @Valid BusRouteDto dto) {
        return service.addRoute(dto);
    }

    @PutMapping("/update")
    @PreAuthorize("hasAnyRole('Admin')")
    public BusRoute updateBusRoute(@RequestBody @Valid BusRouteDto dto) {
        return service.updateRoute(dto);
    }
    @GetMapping("/getall")
    @PreAuthorize("hasAnyRole('Admin','Operator', 'User')")
    public List<BusRoute> getAllBusRoute() {
        org.springframework.security.core.Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_Operator"))) {
            Object principal = auth.getPrincipal();
            int operatorId;
            if (principal instanceof UserDetails userDetails) {
               
                operatorId = Integer.parseInt(userDetails.getUsername());
            } else {
                throw new RuntimeException("Operator ID not found in authentication context");
            }
            return service.getRoutesByOperator(operatorId);
        }

        return service.getAllBusRoute();
    }
    @GetMapping("/operator/{operatorId}")
    @PreAuthorize("hasAnyRole('Operator','Admin')")
    public List<BusRoute> getRoutesByOperator(@PathVariable int operatorId) {
        log.info("Fetching routes for Operator ID: {}", operatorId);
        return service.getRoutesByOperator(operatorId);
    }
    @GetMapping("/search/{origin}/{destination}")
    @PreAuthorize("hasAnyRole('Admin','Operator','User')")
    public List<BusRoute> searchBusRoute(@PathVariable String origin, @PathVariable String destination) {
        return service.searchRoute(origin, destination);
    }

    @DeleteMapping("/deletebyid/{routeId}")
    @PreAuthorize("hasAnyRole('Admin','Operator','User')")
    public String deleteBusRoute(@PathVariable int routeId) {
        return service.deleteByRouteId(routeId);
    }
}
