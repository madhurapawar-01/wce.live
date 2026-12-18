
package com.wce.placementhub.moderation.service;

import com.wce.placementhub.experiences.entity.Experience;
import com.wce.placementhub.experiences.repository.ExperienceRepository;
import com.wce.placementhub.moderation.dto.ModerationResponse;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class ModerationService {

    private final ExperienceRepository experienceRepository;

    public ModerationService(ExperienceRepository experienceRepository) {
        this.experienceRepository = experienceRepository;
    }

    public List<ModerationResponse> getPendingExperiences() {
        return experienceRepository
                .findByModerationStatusOrderByCreatedAtDesc("PENDING")
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public ModerationResponse approveExperience(UUID id) {
        Experience experience = getExperience(id);
        experience.setModerationStatus("APPROVED");

        return toResponse(experienceRepository.save(experience));
    }

    @Transactional
    public ModerationResponse rejectExperience(UUID id) {
        Experience experience = getExperience(id);
        experience.setModerationStatus("REJECTED");

        return toResponse(experienceRepository.save(experience));
    }

    private Experience getExperience(UUID id) {
        return experienceRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Experience not found"
                ));
    }

    private ModerationResponse toResponse(Experience experience) {
        return new ModerationResponse(
                experience.getId(),
                experience.getPlacement().getId(),
                experience.getPlacement().getCompany().getName(),
                experience.getPlacement().getTitle(),
                experience.getRoundName(),
                experience.getRoundNumber(),
                experience.getExperienceText(),
                experience.getOutcome(),
                experience.getUser().getName(),
                experience.getUser().getEmail(),
                experience.getCreatedAt()
        );
    }
}
