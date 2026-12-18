
package com.wce.placementhub.moderation.controller;

import com.wce.placementhub.common.response.ApiResponse;
import com.wce.placementhub.moderation.dto.ModerationResponse;
import com.wce.placementhub.moderation.service.ModerationService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/moderation/experiences")
public class ModerationController {

    private final ModerationService moderationService;

    public ModerationController(ModerationService moderationService) {
        this.moderationService = moderationService;
    }

    @GetMapping
    public ApiResponse<List<ModerationResponse>> getPendingExperiences() {
        return new ApiResponse<>(
                true,
                "Pending experiences fetched successfully",
                moderationService.getPendingExperiences()
        );
    }

    @PostMapping("/{id}/approve")
    public ApiResponse<ModerationResponse> approveExperience(
            @PathVariable UUID id) {
        return new ApiResponse<>(
                true,
                "Experience approved successfully",
                moderationService.approveExperience(id)
        );
    }

    @PostMapping("/{id}/reject")
    public ApiResponse<ModerationResponse> rejectExperience(
            @PathVariable UUID id) {
        return new ApiResponse<>(
                true,
                "Experience rejected successfully",
                moderationService.rejectExperience(id)
        );
    }
}
