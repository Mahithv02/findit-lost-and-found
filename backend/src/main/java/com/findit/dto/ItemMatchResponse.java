package com.findit.dto;

public class ItemMatchResponse {

    private Long itemId;
    private String title;
    private String category;
    private String location;
    private String color;
    private int matchingScore;

    public ItemMatchResponse(
            Long itemId,
            String title,
            String category,
            String location,
            String color,
            int matchingScore) {

        this.itemId = itemId;
        this.title = title;
        this.category = category;
        this.location = location;
        this.color = color;
        this.matchingScore = matchingScore;
    }

    public Long getItemId() {
        return itemId;
    }

    public String getTitle() {
        return title;
    }

    public String getCategory() {
        return category;
    }

    public String getLocation() {
        return location;
    }

    public String getColor() {
        return color;
    }

    public int getMatchingScore() {
        return matchingScore;
    }
}