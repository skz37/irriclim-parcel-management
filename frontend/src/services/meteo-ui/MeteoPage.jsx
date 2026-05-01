import React, { useState, useEffect } from 'react';
import { 
  Cloud, Sun, CloudRain, Wind, Droplets, MapPin, 
  CalendarDays, Thermometer, Activity 
} from 'lucide-react';
import { weatherService } from './api';
import { parcelService, convertBackendToFrontend } from '../parcel-ui/api';

const METEO_STORAGE_KEY = 'irriclim_meteo_state';

const MeteoPage = () => {
  const [parcels, setParcels] = useState([]);
  const [selectedParcel, setSelectedParcel] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadParcels();
    restoreCachedState();
  }, []);

  const loadParcels = async () => {
    try {
      const data = await parcelService.recupererToutesParcelles();
      const converted = data.map(convertBackendToFrontend);
      setParcels(converted);
    } catch (err) {
      console.error("Erreur chargement parcelles", err);
    }
  };

  const restoreCachedState = () => {
    try {
      const raw = localStorage.getItem(METEO_STORAGE_KEY);
      if (!raw) return;
      const cached = JSON.parse(raw);
      if (cached.selectedParcel) setSelectedParcel(cached.selectedParcel);
      if (cached.weatherData) setWeatherData(cached.weatherData);
    } catch (err) {
      console.warn("Cache météo invalide", err);
    }
  };

  const persistState = (nextSelectedParcel, nextWeatherData) => {
    localStorage.setItem(
      METEO_STORAGE_KEY,
      JSON.stringify({
        selectedParcel: nextSelectedParcel ?? selectedParcel,
        weatherData: nextWeatherData ?? weatherData
      })
    );
  };

  const handleFetchWeather = async () => {
    if (!selectedParcel) return;
    const parcel = parcels.find(p => p.id.toString() === selectedParcel);
    if (!parcel) return;

    try {
      setLoading(true);
      setError(null);
      const data = await weatherService.getWeatherData(parcel.lat, parcel.lon);
      setWeatherData(data);
      persistState(selectedParcel, data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (precipitation, cloudCover = 50) => {
    if (precipitation > 0) return <CloudRain className="text-emerald-500" size={32} />;
    if (cloudCover > 60) return <Cloud className="text-teal-400" size={32} />;
    return <Sun className="text-cyan-500" size={32} />;
  };

  return (
    <div className="flex-1 p-4 md:p-8 relative overflow-y-auto h-screen w-full bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-200">
      
      {/* Decors de fond */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-8">
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 mb-2">
            Météo & Climat
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">Données microclimatiques ultra-localisées pour vos parcelles</p>
        </div>

        {/* Panneau de sélection */}
        <div className="bg-white dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-xl p-6 mb-8 border border-white/20 dark:border-slate-700 flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2 flex items-center gap-2">
              <MapPin size={16}/> Sélectionner une parcelle (Géolocalisation)
            </label>
            <select 
              className="w-full px-4 py-3.5 border-2 border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              value={selectedParcel}
              onChange={(e) => {
                setSelectedParcel(e.target.value);
                persistState(e.target.value, weatherData);
              }}
            >
              <option value="">-- Choisir une parcelle --</option>
              {parcels.map(p => (
                <option key={p.id} value={p.id}>{p.name} (Lat: {p.lat}, Lon: {p.lon})</option>
              ))}
            </select>
          </div>
          <button 
            onClick={handleFetchWeather}
            disabled={!selectedParcel || loading}
            className="px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-bold hover:shadow-lg disabled:opacity-50 transition-all flex items-center gap-2"
          >
            {loading ? <Activity className="animate-spin" size={20} /> : <Cloud size={20} />}
            Actualiser
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-200 mb-6">
            Erreur: {error}
          </div>
        )}

        {weatherData && weatherData.forecast && (
          <div className="space-y-8 animate-fade-in">
            {/* Résumé du jour J (Premier élément du forecast) */}
            <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-8 shadow-2xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white dark:bg-slate-800 opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
                <div>
                  <p className="text-emerald-100 font-semibold mb-1 flex items-center gap-2">
                    <CalendarDays size={16}/> Prévision du {new Date(weatherData.forecast[0]?.date).toLocaleDateString()}
                  </p>
                  <h2 className="text-6xl font-black mb-2 flex items-center gap-4">
                    {weatherData.forecast[0]?.temperature_2m}°C
                    {getWeatherIcon(weatherData.forecast[0]?.precipitation)}
                  </h2>
                  <p className="text-xl font-medium text-emerald-50">Localisation GPS: {weatherData.latitude}, {weatherData.longitude}</p>
                </div>

                <div className="flex gap-6 mt-6 md:mt-0">
                  <div className="bg-white dark:bg-slate-800/20 backdrop-blur-md rounded-2xl p-4 text-center min-w-[120px]">
                    <Droplets className="mx-auto mb-2 text-emerald-200" size={24}/>
                    <p className="text-3xl font-bold">{weatherData.forecast[0]?.precipitation} <span className="text-sm font-normal">mm</span></p>
                    <p className="text-xs text-emerald-200 font-semibold uppercase mt-1">Précipitations</p>
                  </div>
                  <div className="bg-white dark:bg-slate-800/20 backdrop-blur-md rounded-2xl p-4 text-center min-w-[120px]">
                    <Wind className="mx-auto mb-2 text-emerald-200" size={24}/>
                    <p className="text-3xl font-bold">{weatherData.forecast[0]?.windspeed_10m} <span className="text-sm font-normal">km/h</span></p>
                    <p className="text-xs text-emerald-200 font-semibold uppercase mt-1">Vent</p>
                  </div>
                  <div className="bg-white dark:bg-slate-800/20 backdrop-blur-md rounded-2xl p-4 text-center min-w-[120px] hidden sm:block">
                    <Thermometer className="mx-auto mb-2 text-emerald-200" size={24}/>
                    <p className="text-3xl font-bold">{Number(weatherData.forecast[0]?.relativehumidity_2m || 0).toFixed(2)}<span className="text-sm font-normal">%</span></p>
                    <p className="text-xs text-emerald-200 font-semibold uppercase mt-1">Humidité</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Liste des 15 prochains jours */}
            <div>
              <h3 className="text-2xl font-black text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
                <CalendarDays className="text-emerald-600"/> Prévisions à 15 jours
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-4">
                {weatherData.forecast.slice(1).map((day, idx) => (
                  <div key={idx} className="bg-white dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-4 border border-emerald-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-center group">
                    <p className="text-sm font-bold text-gray-500 dark:text-gray-400 mb-2">
                      {new Date(day.date).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })}
                    </p>
                    <div className="flex justify-center mb-3">
                      {getWeatherIcon(day.precipitation, 0)}
                    </div>
                    <p className="text-2xl font-black text-gray-800 dark:text-gray-100 mb-1">{day.temperature_2m}°</p>
                    <div className="bg-emerald-50 rounded-lg p-2 mt-2">
                      <p className="text-xs font-semibold text-emerald-700 flex items-center justify-center gap-1">
                        <Droplets size={12}/> {day.precipitation} mm
                      </p>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">ET0: {day.evapotranspiration} mm</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MeteoPage;
