// ═══════════════════════════════════════════════
// IrriClim — Service API Parcelles
// Backend : http://localhost:8081 (accès direct)
// Kong :    http://localhost:8000 (via API Gateway)
// ═══════════════════════════════════════════════

// Utiliser le port 8081 pour le développement direct
// Utiliser le port 8000 quand Kong est démarré (docker-compose)
const API_BASE_URL = 'http://localhost:8000/api/parcels';

import { fetchWithAuth } from '../auth-ui/api';

// Service API — toutes les opérations CRUD
export const parcelService = {

  async recupererToutesParcelles() {
    return fetchWithAuth(API_BASE_URL);
  },

  async recupererParcelleParId(id) {
    return fetchWithAuth(`${API_BASE_URL}/${id}`);
  },

  async creerParcelle(donneesParcelle) {
    return fetchWithAuth(API_BASE_URL, {
      method: 'POST',
      body: JSON.stringify(donneesParcelle),
    });
  },

  async modifierParcelle(id, donneesParcelle) {
    return fetchWithAuth(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(donneesParcelle),
    });
  },

  async supprimerParcelle(id) {
    return fetchWithAuth(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
  },

  async recupererStatistiques() {
    return fetchWithAuth(`${API_BASE_URL}/statistics`);
  },

  async rechercherParcelles(terme) {
    return fetchWithAuth(`${API_BASE_URL}/search?q=${encodeURIComponent(terme)}`);
  },

  async filtrerParStatut(statut) {
    return fetchWithAuth(`${API_BASE_URL}/filter/status/${encodeURIComponent(statut)}`);
  }
};

// ═══════════════════════════════════════════════
// Fonctions de conversion — Noms français
// ═══════════════════════════════════════════════

// Convertir les données du backend vers le format frontend
export const convertirVersFrontend = (parcelle) => ({
  ...parcelle,
  id: parcelle.id,
  name: parcelle.nom,
  surface_ha: parseFloat(parcelle.surfaceHa ?? parcelle.surface_ha ?? 0),
  densite_arbres_ha: parseInt(parcelle.densiteArbresHa ?? parcelle.densite_arbres_ha ?? 0),
  profondeur_racines_cm: parseInt(parcelle.profondeurRacinesCm ?? parcelle.profondeur_racines_cm ?? 0),
  date_plantation: parcelle.datePlantation ?? parcelle.date_plantation ?? null,
  lat: parseFloat(parcelle.latitude ?? 0),
  lon: parseFloat(parcelle.longitude ?? 0),
  address: parcelle.adresse,
  irrigation: parcelle.typeIrrigation ?? parcelle.type_irrigation,
  soilType: parcelle.typeSol ?? parcelle.type_sol,
  crops: parcelle.cultures ? (typeof parcelle.cultures === 'string' ? parcelle.cultures.split(',').map(c => c.trim()).filter(c => c) : parcelle.cultures) : [],
  status: parcelle.statut,
  color: parcelle.couleur,
  notes: parcelle.notes
});

// Convertir les données du frontend vers le format backend
export const convertirVersBackend = (parcelle) => ({
  id: parcelle.id,
  nom: parcelle.name,
  surfaceHa: parseFloat(parcelle.surface_ha),
  densiteArbresHa: parseInt(parcelle.densite_arbres_ha),
  datePlantation: parcelle.date_plantation,
  latitude: parseFloat(parcelle.lat),
  longitude: parseFloat(parcelle.lon),
  adresse: parcelle.address,
  typeSol: parcelle.soilType,
  typeIrrigation: parcelle.irrigation,
  cultures: Array.isArray(parcelle.crops) ? parcelle.crops.join(', ') : parcelle.crops,
  statut: parcelle.status,
  couleur: parcelle.color,
  notes: parcelle.notes,
});


// ═══════════════════════════════════════════════
// Rétro-compatibilité (ancien nommage anglais)
// Supprimer quand le frontend est entièrement migré
// ═══════════════════════════════════════════════
export const convertBackendToFrontend = convertirVersFrontend;
export const convertFrontendToBackend = convertirVersBackend;
