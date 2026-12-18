
package com.wce.placementhub.experiences.entity;

import com.wce.placementhub.placements.entity.Placement;
import com.wce.placementhub.users.entity.User;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "experiences")
public class Experience {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "placement_id", nullable = false)
    private Placement placement;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "round_name", nullable = false, length = 100)
    private String roundName;

    @Column(name = "round_number")
    private Integer roundNumber;

    @Column(name = "experience_text", nullable = false, columnDefinition = "TEXT")
    private String experienceText;

    @Column(nullable = false, length = 20)
    private String outcome;

    @Column(name = "display_anonymously", nullable = false)
    private boolean displayAnonymously = false;

    @Column(name = "moderation_status", nullable = false, length = 20)
    private String moderationStatus = "PENDING";

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public Experience() {}

    @PrePersist
    protected void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = Instant.now();
    }

    public UUID getId() { return id; }
    public Placement getPlacement() { return placement; }
    public User getUser() { return user; }
    public String getRoundName() { return roundName; }
    public Integer getRoundNumber() { return roundNumber; }
    public String getExperienceText() { return experienceText; }
    public String getOutcome() { return outcome; }
    public boolean isDisplayAnonymously() { return displayAnonymously; }
    public String getModerationStatus() { return moderationStatus; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }

    public void setPlacement(Placement placement) { this.placement = placement; }
    public void setUser(User user) { this.user = user; }
    public void setRoundName(String roundName) { this.roundName = roundName; }
    public void setRoundNumber(Integer roundNumber) { this.roundNumber = roundNumber; }
    public void setExperienceText(String experienceText) { this.experienceText = experienceText; }
    public void setOutcome(String outcome) { this.outcome = outcome; }
    public void setDisplayAnonymously(boolean displayAnonymously) { this.displayAnonymously = displayAnonymously; }
    public void setModerationStatus(String moderationStatus) { this.moderationStatus = moderationStatus; }
}
