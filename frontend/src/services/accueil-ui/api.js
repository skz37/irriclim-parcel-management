// ═══════════════════════════════════════════════
// IrriClim — Service API Accueil (Dashboard)
// Agrège les données de multiples microservices via Kong
// ═══════════════════════════════════════════════

const GATEWAY_URL = 'http://localhost:8000/api';

import { fetchWithAuth } from '../auth-ui/api';

export const accueilService = {
  
  // Récupérer les statistiques globales
  async getGlobalStats() {
    try {
      // On récupère les parcelles et les cultures en parallèle
      const [parcelsRaw, cultures] = await Promise.all([
        fetchWithAuth(`${GATEWAY_URL}/parcels`),
        fetchWithAuth(`${GATEWAY_URL}/cultures`)
      ]);
      
      // Support du format objet { Parcelles: [...] }
      const parcels = Array.isArray(parcelsRaw) ? parcelsRaw : (parcelsRaw.Parcelles || parcelsRaw.parcelles || []);

      // Calcul des agrégats
      const totalParcels = parcels.length;
      const totalArea = parcels.reduce((sum, p) => sum + parseFloat(p.surfaceHa ?? p.surface_ha ?? 0), 0);
      const activeCultures = cultures.length;

      return {
        totalParcels,
        totalArea: totalArea.toFixed(2),
        activeCultures,
        recentParcels: parcels.slice(-3).reverse(), // Les 3 dernières parcelles
      };
    } catch (error) {
      console.error("Erreur lors de la récupération des stats accueil:", error);
      // Retourne des valeurs par défaut en cas d'erreur (ex: backend non lancé)
      return {
        totalParcels: 0,
        totalArea: 0,
        activeCultures: 0,
        recentParcels: []
      };
    }
  },

  // Récupérer la météo (simplifié pour le dashboard)
  async getQuickWeather(lat = 33.5731, lon = -7.5898) { // Défaut Casablanca
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000); // 2 secondes de timeout

    try {
      const data = await fetchWithAuth(
         `${GATEWAY_URL}/weather/timeseries?lat=${lat}&lon=${lon}&historyDays=1&forecastDays=1`,
         { signal: controller.signal }
      );
       clearTimeout(timeoutId);
      
      // On prend le premier jour de prévision
      const today = data.forecast?.[0] || {};
      return {
        temp: today.temperature_2m ?? "--",
        humidity: today.relativehumidity_2m ?? "--",
        rain: today.precipitation ?? 0,
        description: today.precipitation > 0 ? "Pluie prévue" : "Ciel dégagé"
      };
    } catch (error) {
      if (error.name === 'AbortError') {
        console.warn("L'appel météo a pris trop de temps (timeout).");
      } else {
        console.error("Erreur météo:", error);
      }
      return { temp: 22, humidity: 45, rain: 0, description: "Données locales" };
    }
  }
};
