
package com.wce.placementhub.experiences.repository;

import com.wce.placementhub.experiences.entity.Experience;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ExperienceRepository extends JpaRepository<Experience, UUID> {

    List<Experience> findByPlacementIdAndModerationStatus(
            UUID placementId, String moderationStatus
    );

    List<Experience> findByModerationStatusOrderByCreatedAtDesc(
            String moderationStatus
    );
}
