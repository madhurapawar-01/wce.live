
package com.wce.placementhub.placements.entity;

import com.wce.placementhub.companies.entity.Company;
import jakarta.persistence.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "placements")
public class Placement {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "eligibility_criteria", columnDefinition = "TEXT")
    private String eligibilityCriteria;

    @Column(name = "job_role", length = 150)
    private String jobRole;

    @Column(name = "package_details", length = 150)
    private String packageDetails;

    @Column(name = "placement_year", nullable = false)
    private Integer placementYear;

    @Column(nullable = false, length = 20)
    private String status = "UPCOMING";

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    protected Placement() {}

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
    public Company getCompany() { return company; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getEligibilityCriteria() { return eligibilityCriteria; }
    public String getJobRole() { return jobRole; }
    public String getPackageDetails() { return packageDetails; }
    public Integer getPlacementYear() { return placementYear; }
    public String getStatus() { return status; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }

    public void setCompany(Company company) { this.company = company; }
    public void setTitle(String title) { this.title = title; }
    public void setDescription(String description) { this.description = description; }
    public void setEligibilityCriteria(String eligibilityCriteria) { this.eligibilityCriteria = eligibilityCriteria; }
    public void setJobRole(String jobRole) { this.jobRole = jobRole; }
    public void setPackageDetails(String packageDetails) { this.packageDetails = packageDetails; }
    public void setPlacementYear(Integer placementYear) { this.placementYear = placementYear; }
    public void setStatus(String status) { this.status = status; }
}
