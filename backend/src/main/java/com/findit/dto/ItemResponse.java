
package com.findit.dto;

import com.findit.entity.ItemStatus;
import com.findit.entity.ItemType;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class ItemResponse {

    private Long id;
    private String title;
    private String description;
    private String category;
    private ItemType type;
    private ItemStatus status;
    private String location;
    private LocalDate eventDate;
    private String color;
    private Long userId;
    private LocalDateTime createdAt;

    public ItemResponse(
            Long id,
            String title,
            String description,
            String category,
            ItemType type,
            ItemStatus status,
            String location,
            LocalDate eventDate,
            String color,
            Long userId,
            LocalDateTime createdAt) {

        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.type = type;
        this.status = status;
        this.location = location;
        this.eventDate = eventDate;
        this.color = color;
        this.userId = userId;
        this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getCategory() { return category; }
    public ItemType getType() { return type; }
    public ItemStatus getStatus() { return status; }
    public String getLocation() { return location; }
    public LocalDate getEventDate() { return eventDate; }
    public String getColor() { return color; }
    public Long getUserId() { return userId; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
