
package com.wce.placementhub.placements.controller;

import com.wce.placementhub.placements.dto.PlacementResponse;
import com.wce.placementhub.placements.entity.Placement;
import com.wce.placementhub.placements.service.PlacementService;
import com.wce.placementhub.common.response.ApiResponse;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/placements")
public class PlacementController {

    private final PlacementService placementService;

    public PlacementController(PlacementService placementService) {
        this.placementService = placementService;
    }

    @GetMapping
    public ApiResponse<List<PlacementResponse>> getAllPlacements() {
        return new ApiResponse<>(
                true,
                "Placements fetched successfully",
                placementService.getAllPlacements()
        );
    }

    @GetMapping("/{id}")
    public ApiResponse<PlacementResponse> getPlacementById(
            @PathVariable UUID id) {
        return new ApiResponse<>(
                true,
                "Placement fetched successfully",
                placementService.getPlacementById(id)
        );
    }

    @GetMapping("/company/{companyId}")
    public ApiResponse<List<PlacementResponse>> getPlacementsByCompany(
            @PathVariable UUID companyId) {
        return new ApiResponse<>(
                true,
                "Company placements fetched successfully",
                placementService.getPlacementsByCompany(companyId)
        );
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<PlacementResponse> createPlacement(
            @RequestParam UUID companyId,
            @RequestBody Placement placement) {
        return new ApiResponse<>(
                true,
                "Placement created successfully",
                placementService.createPlacement(placement, companyId)
        );
    }

    @PutMapping("/{id}")
public ApiResponse<PlacementResponse> updatePlacement(
        @PathVariable UUID id,
        @RequestParam UUID companyId,
        @RequestBody Placement placement) {

    return new ApiResponse<>(
            true,
            "Placement updated successfully",
            placementService.updatePlacement(id, placement, companyId)
    );
}
}
