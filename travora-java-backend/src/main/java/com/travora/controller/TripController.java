
package com.travora.controller;

import com.travora.model.Trip;
import com.travora.model.User;
import com.travora.repository.TripRepository;
import com.travora.repository.UserRepository;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/trips")
public class TripController {

    private final TripRepository trips;
    private final UserRepository users;

    public TripController(TripRepository trips, UserRepository users) {
        this.trips = trips;
        this.users = users;
    }

    public record TripRequest(
            @NotBlank String title,
            @NotBlank String destination,
            LocalDate startDate,
            LocalDate endDate,
            BigDecimal budget,
            String notes,
            @Min(1) Integer travelers,
            String priority,
            String transport,
            String accommodation,
            String cover
    ) {}

    public record TripUpdate(
            String title,
            String destination,
            LocalDate startDate,
            LocalDate endDate,
            BigDecimal budget,
            String notes,
            @Min(1) Integer travelers,
            String priority,
            String transport,
            String accommodation,
            String cover
    ) {}

    @GetMapping
    public List<Trip> all(@AuthenticationPrincipal Long userId) {
        return trips.findAllByUser_IdOrderByIdDesc(userId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Trip create(
            @AuthenticationPrincipal Long userId,
            @Valid @RequestBody TripRequest req
    ) {
        validateTrip(req.startDate(), req.endDate(), req.budget(), req.travelers());

        User user = users.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "User not found."
                ));

        Trip trip = new Trip(
                req.title().trim(),
                req.destination().trim(),
                req.startDate(),
                req.endDate(),
                req.budget(),
                req.notes(),
                req.travelers(),
                cleanPriority(req.priority()),
                req.transport(),
                req.accommodation(),
                req.cover(),
                user
        );

        return trips.save(trip);
    }

    @GetMapping("/{id}")
    public Trip one(
            @AuthenticationPrincipal Long userId,
            @PathVariable Long id
    ) {
        return findOwned(id, userId);
    }

    @PutMapping("/{id}")
    public Trip update(
            @AuthenticationPrincipal Long userId,
            @PathVariable Long id,
            @Valid @RequestBody TripUpdate req
    ) {
        Trip trip = findOwned(id, userId);

        if (req.startDate() != null && req.endDate() != null
                && req.endDate().isBefore(req.startDate())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "End date cannot be before start date."
            );
        }

        if (req.budget() != null && req.budget().signum() < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Budget cannot be negative."
            );
        }

        if (req.travelers() != null && req.travelers() < 1) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "At least one traveler is required."
            );
        }

        trip.update(
                req.title() == null ? null : req.title().trim(),
                req.destination() == null ? null : req.destination().trim(),
                req.startDate(),
                req.endDate(),
                req.budget(),
                req.notes(),
                req.travelers(),
                req.priority() == null ? null : cleanPriority(req.priority()),
                req.transport(),
                req.accommodation(),
                req.cover()
        );

        return trips.save(trip);
    }

    @DeleteMapping("/{id}")
    public Map<String, String> delete(
            @AuthenticationPrincipal Long userId,
            @PathVariable Long id
    ) {
        Trip trip = findOwned(id, userId);
        trips.delete(trip);

        return Map.of("message", "Trip deleted.");
    }

    private Trip findOwned(Long id, Long userId) {
        return trips.findByIdAndUser_Id(id, userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Trip not found."
                ));
    }

    private void validateTrip(
            LocalDate startDate,
            LocalDate endDate,
            BigDecimal budget,
            Integer travelers
    ) {
        if (startDate != null && endDate != null
                && endDate.isBefore(startDate)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "End date cannot be before start date."
            );
        }

        if (budget != null && budget.signum() < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Budget cannot be negative."
            );
        }

        if (travelers != null && travelers < 1) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "At least one traveler is required."
            );
        }
    }

    private String cleanPriority(String priority) {
        if (priority == null || priority.isBlank()) {
            return "Medium";
        }

        String value = priority.trim();

        if (!value.equalsIgnoreCase("Low")
                && !value.equalsIgnoreCase("Medium")
                && !value.equalsIgnoreCase("High")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Priority must be Low, Medium, or High."
            );
        }

        return value.substring(0, 1).toUpperCase()
                + value.substring(1).toLowerCase();
    }
}
