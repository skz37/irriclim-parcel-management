package com.pfa.planningservice.repository;

import com.pfa.planningservice.entity.PlanIrrigation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PlanIrrigationRepository extends JpaRepository<PlanIrrigation, Long> {
    List<PlanIrrigation> findAllByOrderByCreeLeDesc();
    List<PlanIrrigation> findByParcelleIdOrderByCreeLeDesc(Long parcelleId);
    List<PlanIrrigation> findByParcelleIdInOrderByCreeLeDesc(List<Long> parcelleIds);
}
