package com.wce.placementhub.experiences.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record ExperienceRequest(

        @NotNull(message = "Placement ID is required")
        UUID placementId,

        @NotBlank(message = "Round name is required")
        @Size(max = 100, message = "Round name cannot exceed 100 characters")
        String roundName,

        Integer roundNumber,

        @NotBlank(message = "Experience text is required")
        @Size(max = 10000, message = "Experience cannot exceed 10000 characters")
        String experienceText,

        @NotBlank(message = "Outcome is required")
        String outcome,

        boolean displayAnonymously
) {}