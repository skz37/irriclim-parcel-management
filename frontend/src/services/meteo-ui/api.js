export const weatherService = {
  // Récupérer la météo avec lat et lon
  async getWeatherData(lat, lon) {
    const response = await fetch(`http://localhost:8000/api/weather/timeseries?lat=${lat}&lon=${lon}&historyDays=1&forecastDays=15`);
    if (!response.ok) throw new Error('Erreur lors de la récupération de la météo');
    return response.json();
  }
};
