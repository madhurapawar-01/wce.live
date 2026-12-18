
package com.wce.placementhub.moderation.dto;

import java.time.Instant;
import java.util.UUID;

public record ModerationResponse(
        UUID id,
        UUID placementId,
        String companyName,
        String placementTitle,
        String roundName,
        Integer roundNumber,
        String experienceText,
        String outcome,
        String authorName,
        String authorEmail,
        Instant createdAt
) {}
