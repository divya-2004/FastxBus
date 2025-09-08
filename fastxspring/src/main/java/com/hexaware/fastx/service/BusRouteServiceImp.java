package com.hexaware.fastx.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hexaware.fastx.dto.BusRouteDto;
import com.hexaware.fastx.entity.BusOperator;
import com.hexaware.fastx.entity.BusRoute;
import com.hexaware.fastx.repository.BusOperatorRepository;
import com.hexaware.fastx.repository.BusRouteRepository;

import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;

/**
 * Bus Route Service
 * @author Divya
 * Modified: 09/08/2025 (Updated: 02/09/2025)
 */

@Slf4j
@Service
@Transactional
public class BusRouteServiceImp implements IBusRouteService {

    @Autowired
    private BusRouteRepository repo;

    @Autowired
    private BusOperatorRepository operatorRepo;

    private BusRoute mapDtoToEntity(BusRouteDto dto, BusRoute route) {
  
        BusOperator operator = operatorRepo.findById(dto.getOperatorId())
                .orElseThrow(() -> new RuntimeException("Operator not found"));
        route.setOperator(operator); 
        route.setBusName(dto.getBusName());
        route.setBusType(dto.getBusType());
        route.setBusNumber(dto.getBusNumber());
        route.setOrigin(dto.getOrigin()); // Fixed typo
        route.setDestination(dto.getDestination());
        route.setTotalSeats(dto.getTotalSeats());
        route.setFare(dto.getFare());
        route.setAmenities(dto.getAmenities());

        return route;
    }

    @Override
    public BusRoute addRoute(BusRouteDto dto) {
        log.info("Adding Bus Route");
        BusRoute route = mapDtoToEntity(dto, new BusRoute());
        return repo.save(route);
    }

    @Override
    public BusRoute updateRoute(BusRouteDto dto) {
        log.info("Updating Bus Route by Route Id:{}", dto.getRouteId());
        BusRoute exist = repo.findById(dto.getRouteId()).orElse(null);

        if (exist != null) {
            exist = mapDtoToEntity(dto, exist);
            return repo.save(exist);
        }
        log.warn("No Bus Route found");
        return null;
    }

    @Override
    public List<BusRoute> getAllBusRoute() {
        log.debug("Get All Bus Routes");
        return repo.findAll();
    }

    @Override
    public List<BusRoute> searchRoute(String origin, String destination) {
        log.debug("Search Bus Routes from {} to {}", origin, destination);
        return repo.findByOriginAndDestination(origin, destination); // Fixed typo
    }

    @Override
    public String deleteByRouteId(int routeId) {
        log.debug("Delete Bus Routes by Id:{}", routeId);
        repo.deleteById(routeId);
        return "BusRoute deleted successfully!";
    }

    @Override
    public List<BusRoute> getRoutesByOperator(int operatorId) {
        log.debug("Get Routes by Operator Id: {}", operatorId);
        return repo.findByOperator_OperatorId(operatorId);
    }
}