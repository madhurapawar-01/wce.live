
package com.wce.placementhub.placements.repository;

import com.wce.placementhub.placements.entity.Placement;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface PlacementRepository extends JpaRepository<Placement, UUID> {

    List<Placement> findByCompanyId(UUID companyId);

    List<Placement> findByPlacementYear(Integer placementYear);
}
