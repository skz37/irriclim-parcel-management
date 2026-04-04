package com.pfa.planningservice.repository;

import com.pfa.planningservice.entity.PlanIrrigation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PlanIrrigationRepository extends JpaRepository<PlanIrrigation, Long> {
}
