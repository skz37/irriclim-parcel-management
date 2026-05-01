import React, { useState, useEffect } from 'react';
import { 
  Calendar, Droplets, MapPin, Sparkles, Activity, CheckCircle2,
  AlertTriangle, Info
} from 'lucide-react';
import { planningService } from './api';
import { parcelService, convertBackendToFrontend } from '../parcel-ui/api';
import { cultureService } from '../culture-ui/api';

const PLANNING_STORAGE_KEY = 'irriclim_planning_state';

const PlanningPage = () => {
  const [parcels, setParcels] = useState([]);
  const [selectedParcelId, setSelectedParcelId] = useState('');
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    restoreCachedState();
    loadParcels();
  }, []);

  const restoreCachedState = () => {
    try {
      const raw = localStorage.getItem(PLANNING_STORAGE_KEY);
      if (!raw) return;
      const cached = JSON.parse(raw);
      if (cached.selectedParcelId) setSelectedParcelId(cached.selectedParcelId);
      if (cached.plan) setPlan(cached.plan);
    } catch (err) {
      console.warn("Cache planning invalide", err);
    }
  };

  const persistState = (nextSelectedParcelId, nextPlan) => {
    localStorage.setItem(
      PLANNING_STORAGE_KEY,
      JSON.stringify({
        selectedParcelId: nextSelectedParcelId ?? selectedParcelId,
        plan: nextPlan ?? plan
      })
    );
  };

  const loadParcels = async () => {
    try {
      const [parcelsData, culturesData] = await Promise.all([
        parcelService.recupererToutesParcelles(),
        cultureService.recupererToutesCultures()
      ]);
      const converted = parcelsData.map(convertBackendToFrontend);
      const parcellesAvecCulture = new Set(
        culturesData
          .map((culture) => culture.parcelleId)
          .filter((id) => id !== null && id !== undefined)
          .map((id) => id.toString())
      );
      const filtered = converted.filter((p) => parcellesAvecCulture.has(p.id?.toString()));
      setParcels(filtered);
    } catch (err) {
      console.error("Erreur chargement parcelles", err);
    }
  };

  const handleGeneratePlan = async () => {
    if (!selectedParcelId) return;

    try {
      setLoading(true);
      setError(null);
      const data = await planningService.genererPlan(selectedParcelId);
      setPlan(data);
      persistState(selectedParcelId, data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Helper pour trouver les infos de la parcelle
  const getSelectedParcelDetails = () => {
    if (!selectedParcelId) return null;
    return parcels.find(p => p.id.toString() === selectedParcelId.toString());
  };

  const parcelDetails = getSelectedParcelDetails();
  
  // Calculer le nombre total d'arbres
  const totalTrees = parcelDetails ? Math.round(parcelDetails.surface_ha * parcelDetails.densite_arbres_ha) : 1;

  // Fonction logique pour classer la quantité d'irrigation, renvoyer couleurs et messages (selon la quantité d'eau par arbre !!).
  // A ajuster selon les ordres de grandeur du projet, ici on fait une echelle générique.
  const getIrrigationStatus = (litersPerTree) => {
    if (litersPerTree === 0) {
      return {
        color: 'bg-emerald-50 border-emerald-200 text-emerald-800',
        barColor: 'bg-emerald-400',
        iconColor: 'text-emerald-500',
        message: 'Pas besoin d\'arroser',
        level: 'Nul'
      };
    } else if (litersPerTree > 0 && litersPerTree <= 20) {
      return {
        color: 'bg-blue-50 border-blue-200 text-blue-800',
        barColor: 'bg-blue-400',
        iconColor: 'text-blue-500',
        message: 'Irrigation légère de maintien',
        level: 'Léger'
      };
    } else if (litersPerTree > 20 && litersPerTree <= 50) {
      return {
        color: 'bg-amber-50 border-amber-200 text-amber-800',
        barColor: 'bg-amber-400',
        iconColor: 'text-amber-500',
        message: 'Irrigation modérée (Normale)',
        level: 'Modéré'
      };
    } else {
      return {
        color: 'bg-red-50 border-red-200 text-red-800',
        barColor: 'bg-red-500',
        iconColor: 'text-red-600',
        message: 'Arrosage intense ! (Stress Hydrique)',
        level: 'Intense'
      };
    }
  };

  return (
    <div className="flex-1 p-4 md:p-8 relative overflow-y-auto h-screen w-full bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600 mb-2">
              Emploi du Temps d'Irrigation
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg">Prédiction IA ultra-précise basée sur XGBoost et Features croisées</p>
          </div>
        </div>

        {/* Console / Sélection */}
        <div className="bg-white dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-xl p-6 mb-8 border border-white/20 dark:border-slate-700">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 w-full">
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2 flex items-center gap-2">
                <MapPin size={16}/> Quelle parcelle souhaitez-vous planifier ?
              </label>
              <select 
                className="w-full px-4 py-3.5 border-2 border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                value={selectedParcelId}
                onChange={(e) => {
                  setSelectedParcelId(e.target.value);
                  persistState(e.target.value, plan);
                }}
              >
                <option value="">-- Choisir une parcelle avec culture --</option>
                {parcels.map(p => (
                  <option key={p.id} value={p.id}>{p.name} (Surface: {p.surface_ha} ha, Densité: {p.densite_arbres_ha} arb/ha)</option>
                ))}
              </select>
            </div>
            <button 
              onClick={handleGeneratePlan}
              disabled={!selectedParcelId || loading}
              className="px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-black hover:shadow-lg hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 transition-all flex items-center gap-2 shadow-md"
            >
              {loading ? <Activity className="animate-spin" size={20} /> : <Sparkles size={20} />}
              Générer le plan
            </button>
          </div>
          {parcels.length === 0 && (
            <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mt-3">
              Aucune parcelle avec culture plantée. Ajoute une culture dans le service Cultures pour planifier l'irrigation.
            </p>
          )}
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-200 mb-6 flex items-center gap-3">
            <AlertTriangle /> {error}
          </div>
        )}

        {/* Affichage du plan généré */}
        {plan && parcelDetails && (
          <div className="animate-fade-in space-y-6">
            
            {/* Global Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border-l-4 border-l-blue-500">
                <p className="text-gray-500 dark:text-gray-400 font-semibold mb-1 uppercase text-sm">Volume Global Total (Parcelle)</p>
                <p className="text-4xl font-black text-gray-800 dark:text-gray-100">{Math.round(plan.totalEauLitres)} <span className="text-lg text-gray-500 dark:text-gray-400 font-normal">Litres /15j</span></p>
              </div>
              
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border-l-4 border-l-teal-500">
                <p className="text-gray-500 dark:text-gray-400 font-semibold mb-1 uppercase text-sm">Nombre d'Arbres</p>
                <p className="text-4xl font-black text-gray-800 dark:text-gray-100">{totalTrees} <span className="text-lg text-gray-500 dark:text-gray-400 font-normal">Agrumes</span></p>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border-l-4 border-l-emerald-500">
                <p className="text-gray-500 dark:text-gray-400 font-semibold mb-1 uppercase text-sm">Moyenne par arbre /jour</p>
                <p className="text-4xl font-black text-gray-800 dark:text-gray-100">
                  {((plan.totalEauLitres / totalTrees) / 15).toFixed(1)} <span className="text-lg text-gray-500 dark:text-gray-400 font-normal">L /jour</span>
                </p>
              </div>
            </div>

            {/* Listes de l'emploi du temps */}
            <div className="bg-white dark:bg-slate-800/90 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-gray-100 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-6 p-2">
                <Calendar className="text-teal-600" size={24}/>
                <h2 className="text-2xl font-black text-gray-800 dark:text-gray-100">Cahier d'Irrigation - 15 prochains jours</h2>
              </div>
              
              <div className="space-y-4">
                {plan.programme.map((jour, index) => {
                  const dayDate = new Date(jour.date);
                  const isToday = index === 0;
                  
                  // Calcul hyper important : On convertit la dose "Parcelle Totale" en "Dose par Arbre"
                  const litersPerTree = totalTrees > 0 ? (jour.eauLitres / totalTrees) : 0;
                  const status = getIrrigationStatus(litersPerTree);

                  return (
                    <div key={index} className={`relative flex flex-col md:flex-row rounded-2xl border-2 ${isToday ? 'ring-4 ring-teal-200 border-teal-500' : status.color} p-4 md:items-center gap-6 shadow-sm transition-all hover:shadow-md`}>
                      
                      {/* Badge "Aujourd'hui" */}
                      {isToday && (
                        <span className="absolute -top-3 -right-3 bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">Aujourd'hui</span>
                      )}

                      {/* Colonne 1 : Date (Calendrier) */}
                      <div className="flex items-center md:flex-col md:justify-center md:min-w-[120px] bg-white dark:bg-slate-800 rounded-xl p-3 shadow-inner">
                        <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">{dayDate.toLocaleDateString('fr-FR', { weekday: 'short' })}</span>
                        <span className="text-3xl font-black text-gray-800 dark:text-gray-100 ml-2 md:ml-0">{dayDate.getDate()}</span>
                        <span className="text-xs font-bold text-gray-500 dark:text-gray-400 md:mt-1 ml-auto md:ml-0">{dayDate.toLocaleDateString('fr-FR', { month: 'short' })}</span>
                      </div>

                      {/* Colonne 2 : Dose par ARBRE (L'information clé pour l'agriculteur) */}
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                           <div className={`p-2 rounded-full bg-white dark:bg-slate-800 shadow-sm ${status.iconColor}`}>
                             {litersPerTree === 0 ? <CheckCircle2 size={24}/> : <Droplets size={24}/>}
                           </div>
                           <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white">
                              {litersPerTree.toFixed(1)} <span className="text-base font-semibold text-gray-600 dark:text-gray-300">Litres / arbre</span>
                           </h3>
                        </div>
                        <div className="w-full bg-white dark:bg-slate-800/50 h-3 rounded-full overflow-hidden shadow-inner border border-black/5">
                           <div 
                              className={`h-full ${status.barColor} transition-all duration-1000`} 
                              style={{ width: `${Math.min((litersPerTree / 60) * 100, 100)}%` }} // Echelle sur 60L max
                            />
                        </div>
                      </div>

                      {/* Colonne 3 : Message Agricole & Dose totale parcelle */}
                      <div className="md:min-w-[250px] flex flex-col items-start md:items-end justify-center rounded-xl bg-white dark:bg-slate-800/40 p-3 h-full">
                         <div className="flex items-center gap-2 font-bold mb-1">
                            <Info size={16} className={status.iconColor}/> 
                            <span className={status.iconColor}>{status.message}</span>
                         </div>
                         <div className="text-sm font-semibold text-gray-600 dark:text-gray-300 mt-2 bg-white dark:bg-slate-800/80 px-3 py-1 rounded-lg">
                           Dose Parcelle: <span className="text-gray-900 dark:text-white">{Math.round(jour.eauLitres)} L</span>
                         </div>
                      </div>
                      
                    </div>
                  );
                })}
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default PlanningPage;
