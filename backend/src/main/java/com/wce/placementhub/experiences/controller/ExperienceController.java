package com.wce.placementhub.experiences.controller;

import com.wce.placementhub.common.response.ApiResponse;
import com.wce.placementhub.experiences.dto.ExperienceRequest;
import com.wce.placementhub.experiences.dto.ExperienceResponse;
import com.wce.placementhub.experiences.service.ExperienceService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/experiences")
public class ExperienceController {

    private final ExperienceService experienceService;

    public ExperienceController(ExperienceService experienceService) {
        this.experienceService = experienceService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<ExperienceResponse> createExperience(
            @Valid @RequestBody ExperienceRequest request,
            Authentication authentication) {

        return new ApiResponse<>(
                true,
                "Experience submitted for moderation",
                experienceService.createExperience(
                        request, authentication.getName()
                )
        );
    }

    @GetMapping("/placement/{placementId}")
    public ApiResponse<List<ExperienceResponse>> getApprovedExperiences(
            @PathVariable UUID placementId) {

        return new ApiResponse<>(
                true,
                "Approved experiences fetched successfully",
                experienceService.getApprovedExperiences(placementId)
        );
    }
}