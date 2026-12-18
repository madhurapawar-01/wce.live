package com.wce.placementhub.experiences.dto;

import java.time.Instant;
import java.util.UUID;

public record ExperienceResponse(
        UUID id,
        UUID placementId,
        String companyName,
        String placementTitle,
        String roundName,
        Integer roundNumber,
        String experienceText,
        String outcome,
        String authorName,
        boolean displayAnonymously,
        Instant createdAt
) {}