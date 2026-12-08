
package com.travora.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "trips")
public class Trip {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String destination;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(name = "budget", precision = 12, scale = 2)
    private BigDecimal budget = BigDecimal.ZERO;

    private String notes;

    private Integer travelers = 1;

    private String priority = "Medium";

    @Column(length = 255)
    private String transport;

    @Column(length = 255)
    private String accommodation;

    @Column(length = 1000)
    private String cover;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnore
    private User user;

    protected Trip() {
    }

    // Original constructor retained for compatibility
    public Trip(
            String title,
            String destination,
            LocalDate startDate,
            LocalDate endDate,
            BigDecimal budget,
            String notes,
            User user
    ) {
        this(title, destination, startDate, endDate, budget, notes,
                1, "Medium", null, null, null, user);
    }

    // Constructor with all trip details
    public Trip(
            String title,
            String destination,
            LocalDate startDate,
            LocalDate endDate,
            BigDecimal budget,
            String notes,
            Integer travelers,
            String priority,
            String transport,
            String accommodation,
            String cover,
            User user
    ) {
        this.title = title;
        this.destination = destination;
        this.startDate = startDate;
        this.endDate = endDate;
        this.budget = budget == null ? BigDecimal.ZERO : budget;
        this.notes = notes;
        this.travelers = travelers == null ? 1 : travelers;
        this.priority = priority == null ? "Medium" : priority;
        this.transport = transport;
        this.accommodation = accommodation;
        this.cover = cover;
        this.user = user;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getDestination() {
        return destination;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public BigDecimal getBudget() {
        return budget;
    }

    public String getNotes() {
        return notes;
    }

    public Integer getTravelers() {
        return travelers;
    }

    public String getPriority() {
        return priority;
    }

    public String getTransport() {
        return transport;
    }

    public String getAccommodation() {
        return accommodation;
    }

    public String getCover() {
        return cover;
    }

    public Long getUserId() {
        return user.getId();
    }

    public void update(
            String title,
            String destination,
            LocalDate startDate,
            LocalDate endDate,
            BigDecimal budget,
            String notes,
            Integer travelers,
            String priority,
            String transport,
            String accommodation,
            String cover
    ) {
        if (title != null) this.title = title;
        if (destination != null) this.destination = destination;
        if (startDate != null) this.startDate = startDate;
        if (endDate != null) this.endDate = endDate;
        if (budget != null) this.budget = budget;
        if (notes != null) this.notes = notes;
        if (travelers != null) this.travelers = travelers;
        if (priority != null) this.priority = priority;
        if (transport != null) this.transport = transport;
        if (accommodation != null) this.accommodation = accommodation;
        if (cover != null) this.cover = cover;
    }
}
