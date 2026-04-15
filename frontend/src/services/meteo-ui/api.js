import { fetchWithAuth } from '../auth-ui/api';

export const weatherService = {
  // Récupérer la météo avec lat et lon
  async getWeatherData(lat, lon) {
    return fetchWithAuth(`http://localhost:8000/api/weather/timeseries?lat=${lat}&lon=${lon}&historyDays=1&forecastDays=15`);
  }
};
