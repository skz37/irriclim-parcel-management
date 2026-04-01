package com.irriclim.cultureservice.repository;

import com.irriclim.cultureservice.entity.Culture;
import com.irriclim.cultureservice.entity.enums.Saison;
import com.irriclim.cultureservice.entity.enums.StadePhenologique;
import com.irriclim.cultureservice.entity.enums.TypeAgrume;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CultureRepository extends JpaRepository<Culture, Long> {

        // Trouver les cultures d'une parcelle
        List<Culture> findByParcelleId(Long parcelleId);

        // Trouver les cultures par type d'agrume
        List<Culture> findByTypeAgrume(TypeAgrume typeAgrume);

        // Trouver les cultures par saison
        List<Culture> findBySaison(Saison saison);

        // Trouver les cultures par stade phénologique
        List<Culture> findByStadePhenologique(StadePhenologique stadePhenologique);

        // Trouver les cultures d'une parcelle par type d'agrume
        List<Culture> findByParcelleIdAndTypeAgrume(Long parcelleId, TypeAgrume typeAgrume);
}
