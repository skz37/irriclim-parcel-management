package com.pfa.planningservice.repository;

import com.pfa.planningservice.entity.ProgrammeIrrigation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProgrammeIrrigationRepository extends JpaRepository<ProgrammeIrrigation, Long> {
}
