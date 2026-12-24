package com.findit.dto;

import com.findit.entity.ClaimStatus;

import java.time.LocalDateTime;

public class ClaimResponse {

    private Long claimId;
    private Long itemId;
    private String itemTitle;
    private Long claimantId;
    private String claimantName;
    private String message;
    private ClaimStatus status;
    private LocalDateTime createdAt;

    public ClaimResponse(
            Long claimId,
            Long itemId,
            String itemTitle,
            Long claimantId,
            String claimantName,
            String message,
            ClaimStatus status,
            LocalDateTime createdAt) {

        this.claimId = claimId;
        this.itemId = itemId;
        this.itemTitle = itemTitle;
        this.claimantId = claimantId;
        this.claimantName = claimantName;
        this.message = message;
        this.status = status;
        this.createdAt = createdAt;
    }

    public Long getClaimId() {
        return claimId;
    }

    public Long getItemId() {
        return itemId;
    }

    public String getItemTitle() {
        return itemTitle;
    }

    public Long getClaimantId() {
        return claimantId;
    }

    public String getClaimantName() {
        return claimantName;
    }

    public String getMessage() {
        return message;
    }

    public ClaimStatus getStatus() {
        return status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
