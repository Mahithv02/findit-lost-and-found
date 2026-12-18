package com.findit.controller;

import com.findit.dto.ClaimResponse;
import com.findit.dto.CreateClaimRequest;
import com.findit.service.ClaimService;
import com.findit.entity.ClaimStatus;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/claims")
public class ClaimController {

    private final ClaimService claimService;

    public ClaimController(ClaimService claimService) {
        this.claimService = claimService;
    }

    @PostMapping("/items/{itemId}")
    public ResponseEntity<ClaimResponse> submitClaim(
            @PathVariable Long itemId,
            @Valid @RequestBody CreateClaimRequest request,
            Authentication authentication) {

        ClaimResponse response = claimService.submitClaim(
                itemId,
                authentication.getName(),
                request
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    @GetMapping("/received")
    public ResponseEntity<List<ClaimResponse>> getReceivedClaims(
        Authentication authentication) {

    List<ClaimResponse> claims =
            claimService.getReceivedClaims(authentication.getName());

    return ResponseEntity.ok(claims);
}

@PutMapping("/{claimId}/review")
public ResponseEntity<ClaimResponse> reviewClaim(
        @PathVariable Long claimId,
        @RequestParam ClaimStatus decision,
        Authentication authentication) {

    ClaimResponse response = claimService.reviewClaim(
            claimId,
            authentication.getName(),
            decision
    );

    return ResponseEntity.ok(response);
}

@GetMapping("/my-claims")
public ResponseEntity<List<ClaimResponse>> getMyClaims(
        Authentication authentication) {

    List<ClaimResponse> claims =
            claimService.getMyClaims(authentication.getName());

    return ResponseEntity.ok(claims);
}
}