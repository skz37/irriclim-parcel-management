package com.irriclim.cultureservice.repository;

import com.irriclim.cultureservice.entity.KcReference;
import com.irriclim.cultureservice.entity.enums.Saison;
import com.irriclim.cultureservice.entity.enums.StadePhenologique;
import com.irriclim.cultureservice.entity.enums.TypeAgrume;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface KcReferenceRepository extends JpaRepository<KcReference, Long> {

    // Trouver le Kc de référence pour un agrume/stade/saison
    Optional<KcReference> findByTypeAgrumeAndStadePhenologiqueAndSaison(
            TypeAgrume typeAgrume, StadePhenologique stadePhenologique, Saison saison);

    // Trouver tous les Kc d'un type d'agrume
    List<KcReference> findByTypeAgrume(TypeAgrume typeAgrume);
}
