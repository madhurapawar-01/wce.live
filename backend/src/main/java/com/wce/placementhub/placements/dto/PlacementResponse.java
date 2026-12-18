
package com.wce.placementhub.placements.dto;

import java.time.Instant;
import java.util.UUID;

public record PlacementResponse(
        UUID id,
        UUID companyId,
        String companyName,
        String title,
        String description,
        String eligibilityCriteria,
        String jobRole,
        String packageDetails,
        Integer placementYear,
        String status,
        Instant createdAt,
        Instant updatedAt
) {}
