
package com.findit.service;

import com.findit.dto.ClaimResponse;
import com.findit.dto.CreateClaimRequest;
import com.findit.entity.*;
import com.findit.exception.ResourceNotFoundException;
import com.findit.repository.ClaimRepository;
import com.findit.repository.ItemRepository;
import com.findit.repository.UserRepository;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ClaimService {

    private final ClaimRepository claimRepository;
    private final ItemRepository itemRepository;
    private final UserRepository userRepository;

    public ClaimService(
            ClaimRepository claimRepository,
            ItemRepository itemRepository,
            UserRepository userRepository) {

        this.claimRepository = claimRepository;
        this.itemRepository = itemRepository;
        this.userRepository = userRepository;
    }

    // Submit a new claim or resubmit a previously rejected claim.
    @Transactional
    public ClaimResponse submitClaim(
            Long itemId,
            String email,
            CreateClaimRequest request) {

        Item item = itemRepository.findById(itemId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Item not found"));

        User claimant = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        if (item.getType() != ItemType.FOUND) {
            throw new IllegalArgumentException(
                    "Claims can only be submitted for FOUND items");
        }

        if (item.getStatus() != ItemStatus.OPEN) {
            throw new IllegalArgumentException(
                    "This item is no longer available for claims");
        }

        if (item.getUser().getId().equals(claimant.getId())) {
            throw new IllegalArgumentException(
                    "You cannot claim your own item");
        }

        var existingClaim = claimRepository
                .findByItem_IdAndClaimant_Email(itemId, email);

        if (existingClaim.isPresent()) {

            Claim claim = existingClaim.get();

            if (claim.getStatus() == ClaimStatus.PENDING) {
                throw new IllegalArgumentException(
                        "Your claim is already under review");
            }

            if (claim.getStatus() == ClaimStatus.APPROVED) {
                throw new IllegalArgumentException(
                        "Your claim has already been approved");
            }

            // Resubmit the existing rejected claim.
            claim.setMessage(request.getMessage());
            claim.setStatus(ClaimStatus.PENDING);

            Claim updatedClaim = claimRepository.save(claim);

            return new ClaimResponse(
                    updatedClaim.getId(),
                    item.getId(),
                    item.getTitle(),
                    claimant.getId(),
                    claimant.getName(),
                    updatedClaim.getMessage(),
                    updatedClaim.getStatus(),
                    updatedClaim.getCreatedAt()
            );
        }

        // Create a new claim when no previous claim exists.
        Claim claim = new Claim();
        claim.setItem(item);
        claim.setClaimant(claimant);
        claim.setMessage(request.getMessage());

        Claim savedClaim = claimRepository.save(claim);

        return new ClaimResponse(
                savedClaim.getId(),
                item.getId(),
                item.getTitle(),
                claimant.getId(),
                claimant.getName(),
                savedClaim.getMessage(),
                savedClaim.getStatus(),
                savedClaim.getCreatedAt()
        );
    }

    // Get claims received by the logged-in item owner.
    @Transactional(readOnly = true)
    public List<ClaimResponse> getReceivedClaims(String email) {

        return claimRepository.findByItem_User_Email(email)
                .stream()
                .map(claim -> new ClaimResponse(
                        claim.getId(),
                        claim.getItem().getId(),
                        claim.getItem().getTitle(),
                        claim.getClaimant().getId(),
                        claim.getClaimant().getName(),
                        claim.getMessage(),
                        claim.getStatus(),
                        claim.getCreatedAt()
                ))
                .toList();
    }

    // Approve or reject a pending claim.
    @Transactional
    public ClaimResponse reviewClaim(
            Long claimId,
            String email,
            ClaimStatus decision) {

        if (decision != ClaimStatus.APPROVED &&
                decision != ClaimStatus.REJECTED) {

            throw new IllegalArgumentException(
                    "Invalid claim decision");
        }

        Claim claim = claimRepository
                .findByIdAndItem_User_Email(claimId, email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Claim not found"));

        if (claim.getStatus() != ClaimStatus.PENDING) {
            throw new IllegalArgumentException(
                    "This claim has already been reviewed");
        }

        if (claim.getItem().getStatus() != ItemStatus.OPEN) {
            throw new IllegalArgumentException(
                    "This item is no longer available");
        }

        claim.setStatus(decision);

        if (decision == ClaimStatus.APPROVED) {

            Item item = claim.getItem();
            item.setStatus(ItemStatus.RETURNED);

            List<Claim> otherPendingClaims =
                    claimRepository.findByItem_IdAndStatus(
                            item.getId(),
                            ClaimStatus.PENDING
                    );

            for (Claim otherClaim : otherPendingClaims) {

                if (!otherClaim.getId().equals(claim.getId())) {
                    otherClaim.setStatus(ClaimStatus.REJECTED);
                }
            }

            claimRepository.saveAll(otherPendingClaims);
        }

        Claim savedClaim = claimRepository.save(claim);

        return new ClaimResponse(
                savedClaim.getId(),
                savedClaim.getItem().getId(),
                savedClaim.getItem().getTitle(),
                savedClaim.getClaimant().getId(),
                savedClaim.getClaimant().getName(),
                savedClaim.getMessage(),
                savedClaim.getStatus(),
                savedClaim.getCreatedAt()
        );
    }

    // Get claims submitted by the logged-in claimant.
    @Transactional(readOnly = true)
    public List<ClaimResponse> getMyClaims(String email) {

        return claimRepository.findByClaimant_Email(email)
                .stream()
                .map(claim -> new ClaimResponse(
                        claim.getId(),
                        claim.getItem().getId(),
                        claim.getItem().getTitle(),
                        claim.getClaimant().getId(),
                        claim.getClaimant().getName(),
                        claim.getMessage(),
                        claim.getStatus(),
                        claim.getCreatedAt()
                ))
                .toList();
    }
}