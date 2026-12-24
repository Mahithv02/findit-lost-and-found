package com.findit.repository;

import com.findit.entity.Claim;
import com.findit.entity.ClaimStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ClaimRepository extends JpaRepository<Claim, Long> {

    List<Claim> findByClaimant_Email(String email);

    List<Claim> findByItem_Id(Long itemId);

    Optional<Claim> findByIdAndItem_User_Email(Long claimId, String email);

    boolean existsByItem_IdAndClaimant_Email(Long itemId, String email);

    Optional<Claim> findByItem_IdAndClaimant_Email(
        Long itemId,
        String email
    );

    List<Claim> findByItem_User_Email(String email);

    List<Claim> findByItem_User_EmailAndStatus(
            String email,
            ClaimStatus status
    );

    List<Claim> findByItem_IdAndStatus(Long itemId, ClaimStatus status);
}