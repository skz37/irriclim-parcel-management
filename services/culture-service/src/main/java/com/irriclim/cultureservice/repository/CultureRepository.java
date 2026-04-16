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

        // Trouver les cultures par utilisateur
        List<Culture> findByUserId(String userId);

        // Trouver les cultures d'une parcelle pour un utilisateur spécifique
        List<Culture> findByUserIdAndParcelleId(String userId, Long parcelleId);

        // Trouver les cultures par type d'agrume
        List<Culture> findByUserIdAndTypeAgrume(String userId, TypeAgrume typeAgrume);

        // Trouver les cultures par saison
        List<Culture> findByUserIdAndSaison(String userId, Saison saison);

        // Trouver les cultures par stade phénologique
        List<Culture> findByUserIdAndStadePhenologique(String userId, StadePhenologique stadePhenologique);
}
