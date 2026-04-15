import { fetchWithAuth } from '../auth-ui/api';

export const planningService = {
  // Générer le plan d'irrigation 15 jours grâce au backend orchestrateur
  async genererPlan(parcelleId) {
    try {
      return await fetchWithAuth(`http://localhost:8000/api/irrigation/plan/${parcelleId}`, {
        method: 'POST'
      });
    } catch (e) {
      throw new Error('Erreur lors de la génération du plan. Vérifiez que la parcelle contient toutes les données (culture, coords, sol) !');
    }
  },

  async consulterHistorique(parcelleId = '') {
    const query = parcelleId ? `?parcelleId=${parcelleId}` : '';
    try {
      return await fetchWithAuth(`http://localhost:8000/api/irrigation/history${query}`);
    } catch (e) {
      throw new Error("Erreur lors du chargement de l'historique des prédictions.");
    }
  }
};
