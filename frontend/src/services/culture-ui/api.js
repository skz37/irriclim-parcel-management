// ═══════════════════════════════════════════════
// IrriClim — Service API Cultures
// Kong API Gateway : http://localhost:8000/api/cultures
// ═══════════════════════════════════════════════

const API_BASE_URL = 'http://localhost:8000/api/cultures';

export const cultureService = {

  // Récupérer toutes les cultures
  async recupererToutesCultures() {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) throw new Error('Erreur lors du chargement des cultures');
    return response.json();
  },

  // Récupérer les cultures d'une parcelle
  async recupererCulturesParParcelle(parcelId) {
    const response = await fetch(`${API_BASE_URL}/parcel/${parcelId}`);
    if (!response.ok) throw new Error('Erreur lors du chargement des cultures de la parcelle');
    return response.json();
  },

  // Créer une nouvelle culture
  async creerCulture(donneesCulture) {
    console.log('🚀 API POST:', API_BASE_URL, donneesCulture);
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(donneesCulture),
    });
    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ API Error POST:', errorText);
      throw new Error(`Erreur ${response.status}: ${errorText || 'Erreur lors de la création'}`);
    }
    return response.json();
  },

  // Modifier une culture
  async modifierCulture(id, donneesCulture) {
    console.log('🚀 API PUT:', `${API_BASE_URL}/${id}`, donneesCulture);
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(donneesCulture),
    });
    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ API Error PUT:', errorText);
      throw new Error(`Erreur ${response.status}: ${errorText || 'Erreur lors de la mise à jour'}`);
    }
    return response.json();
  },

  // Supprimer une culture
  async supprimerCulture(id) {
    console.log('🚀 API DELETE:', `${API_BASE_URL}/${id}`);
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Erreur lors de la suppression de la culture');
    
    // Le code 204 No Content n'a pas de corps JSON
    if (response.status === 204) return { success: true };
    return response.json();
  }
};

