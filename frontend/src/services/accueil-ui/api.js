// ═══════════════════════════════════════════════
// IrriClim — Service API Accueil (Dashboard)
// Agrège les données de multiples microservices via Kong
// ═══════════════════════════════════════════════

const GATEWAY_URL = 'http://localhost:8000/api';

import { fetchWithAuth } from '../auth-ui/api';

export const accueilService = {
  
  // Récupérer les statistiques globales (Optimisé)
  async getGlobalStats() {
    try {
      // On récupère uniquement ce dont on a besoin via des endpoints légers
      const [statsRaw, cultureCount, recentParcels] = await Promise.all([
        fetchWithAuth(`${GATEWAY_URL}/parcels/statistics`),
        fetchWithAuth(`${GATEWAY_URL}/cultures/count`),
        fetchWithAuth(`${GATEWAY_URL}/parcels/recent`)
      ]);
      
      return {
        totalParcels: statsRaw.total_parcelles || 0,
        totalArea: parseFloat(statsRaw.surface_totale_ha || 0).toFixed(1),
        activeCultures: cultureCount || 0,
        recentParcels: recentParcels || [],
      };
    } catch (error) {
      console.error("Erreur stats accueil optimisées:", error);
      return {
        totalParcels: 0,
        totalArea: 0,
        activeCultures: 0,
        recentParcels: []
      };
    }
  },

  // Récupérer la météo (simplifié pour le dashboard + arrondi)
  async getQuickWeather(lat = 33.5731, lon = -7.5898) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000); 

    try {
      const data = await fetchWithAuth(
         `${GATEWAY_URL}/weather/timeseries?lat=${lat}&lon=${lon}&historyDays=1&forecastDays=1`,
         { signal: controller.signal }
      );
       clearTimeout(timeoutId);
      
      const today = data.forecast?.[0] || {};
      return {
        temp: today.temperature_2m !== undefined ? Math.round(today.temperature_2m * 10) / 10 : "--",
        humidity: today.relativehumidity_2m !== undefined ? Math.round(today.relativehumidity_2m) : "--",
        rain: today.precipitation !== undefined ? Math.round(today.precipitation * 10) / 10 : 0,
        description: today.precipitation > 0 ? "Pluie prévue" : "Ciel dégagé"
      };
    } catch (error) {
      clearTimeout(timeoutId);
      console.error("Erreur météo dashboard:", error);
      return { temp: 22, humidity: 45, rain: 0, description: "Données locales" };
    }
  }
};
