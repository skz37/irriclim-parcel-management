// ═══════════════════════════════════════════════
// IrriClim — Service API Cultures
// Kong API Gateway : http://localhost:8000/api/cultures
// ═══════════════════════════════════════════════

const API_BASE_URL = 'http://localhost:8000/api/cultures';

import { fetchWithAuth } from '../auth-ui/api';

export const cultureService = {

  // Récupérer toutes les cultures
  async recupererToutesCultures() {
    return fetchWithAuth(API_BASE_URL);
  },

  // Récupérer les cultures d'une parcelle
  async recupererCulturesParParcelle(parcelId) {
    return fetchWithAuth(`${API_BASE_URL}/parcel/${parcelId}`);
  },

  // Créer une nouvelle culture
  async creerCulture(donneesCulture) {
    console.log('🚀 API POST:', API_BASE_URL, donneesCulture);
    return fetchWithAuth(API_BASE_URL, {
      method: 'POST',
      body: JSON.stringify(donneesCulture),
    });
  },

  // Modifier une culture
  async modifierCulture(id, donneesCulture) {
    console.log('🚀 API PUT:', `${API_BASE_URL}/${id}`, donneesCulture);
    return fetchWithAuth(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(donneesCulture),
    });
  },

  // Supprimer une culture
  async supprimerCulture(id) {
    console.log('🚀 API DELETE:', `${API_BASE_URL}/${id}`);
    await fetchWithAuth(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    return { success: true };
  }
};

