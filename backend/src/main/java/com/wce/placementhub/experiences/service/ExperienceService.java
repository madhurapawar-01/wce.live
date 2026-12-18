package com.wce.placementhub.experiences.service;

import com.wce.placementhub.experiences.dto.ExperienceRequest;
import com.wce.placementhub.experiences.dto.ExperienceResponse;
import com.wce.placementhub.experiences.entity.Experience;
import com.wce.placementhub.experiences.repository.ExperienceRepository;
import com.wce.placementhub.placements.entity.Placement;
import com.wce.placementhub.placements.repository.PlacementRepository;
import com.wce.placementhub.users.entity.User;
import com.wce.placementhub.users.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Set;
import java.util.UUID;

import static org.springframework.http.HttpStatus.BAD_REQUEST;
import static org.springframework.http.HttpStatus.NOT_FOUND;

@Service
@Transactional(readOnly = true)
public class ExperienceService {

    private static final Set<String> VALID_OUTCOMES = Set.of(
            "SELECTED", "REJECTED", "IN_PROGRESS", "WITHDREW"
    );

    private final ExperienceRepository experienceRepository;
    private final PlacementRepository placementRepository;
    private final UserRepository userRepository;

    public ExperienceService(
            ExperienceRepository experienceRepository,
            PlacementRepository placementRepository,
            UserRepository userRepository) {
        this.experienceRepository = experienceRepository;
        this.placementRepository = placementRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public ExperienceResponse createExperience(
            ExperienceRequest request, String email) {

        String outcome = request.outcome().trim().toUpperCase();

        if (!VALID_OUTCOMES.contains(outcome)) {
            throw new ResponseStatusException(
                    BAD_REQUEST, "Invalid experience outcome"
            );
        }

        Placement placement = placementRepository.findById(
                request.placementId()
        ).orElseThrow(() -> new ResponseStatusException(
                NOT_FOUND, "Placement not found"
        ));

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        NOT_FOUND, "User not found"
                ));

        Experience experience = new Experience();
        experience.setPlacement(placement);
        experience.setUser(user);
        experience.setRoundName(request.roundName().trim());
        experience.setRoundNumber(request.roundNumber());
        experience.setExperienceText(request.experienceText().trim());
        experience.setOutcome(outcome);
        experience.setDisplayAnonymously(request.displayAnonymously());
        experience.setModerationStatus("PENDING");

        return toResponse(experienceRepository.save(experience));
    }

    public List<ExperienceResponse> getApprovedExperiences(
            UUID placementId) {

        return experienceRepository
                .findByPlacementIdAndModerationStatus(
                        placementId, "APPROVED"
                )
                .stream()
                .map(this::toResponse)
                .toList();
    }

    private ExperienceResponse toResponse(Experience experience) {

        return new ExperienceResponse(
                experience.getId(),
                experience.getPlacement().getId(),
                experience.getPlacement().getCompany().getName(),
                experience.getPlacement().getTitle(),
                experience.getRoundName(),
                experience.getRoundNumber(),
                experience.getExperienceText(),
                experience.getOutcome(),
                experience.isDisplayAnonymously()
                        ? "Anonymous"
                        : experience.getUser().getName(),
                experience.isDisplayAnonymously(),
                experience.getCreatedAt()
        );
    }
}