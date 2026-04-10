export const planningService = {
  // Générer le plan d'irrigation 15 jours grâce au backend orchestrateur
  async genererPlan(parcelleId) {
    const response = await fetch(`http://localhost:8000/api/irrigation/plan/${parcelleId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) {
        throw new Error('Erreur lors de la génération du plan. Vérifiez que la parcelle contient toutes les données (culture, coords, sol) !');
    }
    
    return response.json();
  },

  async consulterHistorique(parcelleId = '') {
    const query = parcelleId ? `?parcelleId=${parcelleId}` : '';
    const response = await fetch(`http://localhost:8000/api/irrigation/history${query}`);

    if (!response.ok) {
      throw new Error("Erreur lors du chargement de l'historique des prédictions.");
    }

    return response.json();
  }
};
