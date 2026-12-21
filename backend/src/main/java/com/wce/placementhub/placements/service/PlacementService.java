
package com.wce.placementhub.placements.service;

import com.wce.placementhub.placements.dto.PlacementResponse;
import com.wce.placementhub.companies.entity.Company;
import com.wce.placementhub.companies.repository.CompanyRepository;
import com.wce.placementhub.placements.entity.Placement;
import com.wce.placementhub.placements.repository.PlacementRepository;

import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

import static org.springframework.http.HttpStatus.NOT_FOUND;

@Service
@Transactional(readOnly = true)
public class PlacementService {

    private final PlacementRepository placementRepository;
    private final CompanyRepository companyRepository;

    public PlacementService(
            PlacementRepository placementRepository,
            CompanyRepository companyRepository) {
        this.placementRepository = placementRepository;
        this.companyRepository = companyRepository;
    }

    public List<PlacementResponse> getAllPlacements() {
        return placementRepository.findAll(
                Sort.by(Sort.Direction.DESC, "placementYear")
        ).stream().map(this::toResponse).toList();
    }

    public PlacementResponse getPlacementById(UUID id) {
        Placement placement = placementRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        NOT_FOUND, "Placement not found"
                ));

        return toResponse(placement);
    }

    public List<PlacementResponse> getPlacementsByCompany(UUID companyId) {
        return placementRepository.findByCompanyId(companyId)
                .stream().map(this::toResponse).toList();
    }

    @Transactional
    public PlacementResponse createPlacement(
            Placement placement, UUID companyId) {

        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new ResponseStatusException(
                        NOT_FOUND, "Company not found"
                ));

        placement.setCompany(company);

        return toResponse(placementRepository.save(placement));
    }

    @Transactional
    public PlacementResponse updatePlacement(
            UUID id, Placement updatedPlacement, UUID companyId) {

        Placement placement = placementRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        NOT_FOUND, "Placement not found"
                ));

        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new ResponseStatusException(
                        NOT_FOUND, "Company not found"
                ));

        placement.setCompany(company);
        placement.setTitle(updatedPlacement.getTitle());
        placement.setDescription(updatedPlacement.getDescription());
        placement.setEligibilityCriteria(updatedPlacement.getEligibilityCriteria());
        placement.setJobRole(updatedPlacement.getJobRole());
        placement.setPackageDetails(updatedPlacement.getPackageDetails());
        placement.setPlacementYear(updatedPlacement.getPlacementYear());
        placement.setStatus(updatedPlacement.getStatus());

        return toResponse(placementRepository.save(placement));
    }

    private PlacementResponse toResponse(Placement placement) {
        return new PlacementResponse(
                placement.getId(),
                placement.getCompany().getId(),
                placement.getCompany().getName(),
                placement.getTitle(),
                placement.getDescription(),
                placement.getEligibilityCriteria(),
                placement.getJobRole(),
                placement.getPackageDetails(),
                placement.getPlacementYear(),
                placement.getStatus(),
                placement.getCreatedAt(),
                placement.getUpdatedAt()
        );
    }
}
