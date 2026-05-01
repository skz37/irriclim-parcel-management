import React, { useState, useEffect } from 'react';
import { 
  Grid, MapPin, Layers, Sun, Droplet, 
  Plus, ArrowRight, Activity, TrendingUp,
  Clock, AlertTriangle, Calendar
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { accueilService } from './api';

const StatCard = ({ title, value, unit, icon: Icon, color, trend }) => (
  <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl p-6 rounded-2xl shadow-sm border border-emerald-100/50 dark:border-slate-700/50 hover:shadow-md transition-all group overflow-hidden relative">
    <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${color} opacity-5 -mr-8 -mt-8 rounded-full group-hover:scale-110 transition-transform`} />
    <div className="flex items-start justify-between">
      <div>
        <p className="text-gray-500 dark:text-gray-400 font-medium text-sm mb-1">{title}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-3xl font-black text-gray-800 dark:text-gray-100">{value}</h3>
          <span className="text-gray-400 dark:text-gray-500 font-bold text-lg">{unit}</span>
        </div>
        {trend && (
          <div className="flex items-center gap-1 mt-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs bg-emerald-50 dark:bg-emerald-900/20 w-fit px-2 py-0.5 rounded-full">
            <TrendingUp size={12} />
            <span>{trend}</span>
          </div>
        )}
      </div>
      <div className={`p-3 rounded-xl bg-gradient-to-br ${color} text-white shadow-lg shadow-emerald-200/50 dark:shadow-none`}>
        <Icon size={24} />
      </div>
    </div>
  </div>
);

const QuickAction = ({ title, description, icon: Icon, to, color }) => (
  <Link to={to} className="group">
    <div className="bg-white/60 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 p-5 rounded-2xl border border-emerald-50 dark:border-slate-700 hover:border-emerald-200 dark:hover:border-slate-600 transition-all shadow-sm hover:shadow-lg flex items-center gap-4">
      <div className={`p-4 rounded-xl bg-gradient-to-br ${color} text-white shadow-md group-hover:scale-110 transition-transform`}>
        <Icon size={20} />
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-gray-800 dark:text-gray-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">{title}</h4>
        <p className="text-gray-500 dark:text-gray-400 text-xs">{description}</p>
      </div>
      <ArrowRight size={18} className="text-gray-300 dark:text-gray-600 group-hover:text-emerald-500 dark:group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
    </div>
  </Link>
);

const AccueilPage = () => {
  const [stats, setStats] = useState({
    totalParcels: 0,
    totalArea: 0,
    activeCultures: 0,
    recentParcels: []
  });
  const [weather, setWeather] = useState({ temp: "--", humidity: "--", rain: 0, description: "Chargement..." });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const dashboardStats = await accueilService.getGlobalStats();
        setStats(dashboardStats);
      } catch (err) {
        console.error("Dashboard stats fetch failed", err);
      } finally {
        setLoading(false); // On débloque l'UI dès que les stats de base sont là
      }
    };

    const fetchWeather = async () => {
      try {
        const currentWeather = await accueilService.getQuickWeather();
        setWeather(currentWeather);
      } catch (err) {
        console.error("Weather data fetch failed", err);
      }
    };

    fetchStats();
    fetchWeather();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-emerald-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-8 h-screen overflow-y-auto bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto space-y-8 pb-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-400 dark:to-cyan-400">
              Tableau de bord
            </h1>
            <p className="text-gray-500 dark:text-gray-400 font-medium">Bon retour sur <span className="text-emerald-600 dark:text-emerald-400 font-bold">IrriClim</span>. Voici l'état de votre exploitation aujourd'hui.</p>
          </div>
          <div className="flex items-center gap-3 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md p-2 rounded-2xl border border-white/20 dark:border-slate-700 shadow-sm">
            <div className="bg-emerald-500 dark:bg-emerald-600 p-2.5 rounded-xl text-white">
              <Calendar size={20} />
            </div>
            <div className="pr-4">
              <p className="text-[10px] uppercase font-black text-gray-400 dark:text-gray-500">Date actuelle</p>
              <p className="text-sm font-bold text-gray-700 dark:text-gray-300">{new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Total Parcelles" 
            value={stats.totalParcels} 
            unit="unités" 
            icon={Grid} 
            color="from-emerald-500 to-teal-500"
            trend="+2 ce mois"
          />
          <StatCard 
            title="Surface Totale" 
            value={stats.totalArea} 
            unit="ha" 
            icon={MapPin} 
            color="from-blue-500 to-indigo-500"
          />
          <StatCard 
            title="Cultures Actives" 
            value={stats.activeCultures} 
            unit="cultures" 
            icon={Layers} 
            color="from-orange-500 to-amber-500"
          />
          <StatCard 
            title="Météo Directe" 
            value={weather.temp} 
            unit="°C" 
            icon={Sun} 
            color="from-cyan-500 to-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Dashboard Area */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Quick Actions */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Activity size={20} className="text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-xl font-black text-gray-800 dark:text-gray-200">Actions Rapides</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <QuickAction 
                  title="Nouvelle Parcelle"
                  description="Ajouter un terrain à votre exploitation"
                  icon={Plus}
                  to="/parcelles"
                  color="from-emerald-400 to-teal-500"
                />
                <QuickAction 
                  title="Gérer les Cultures"
                  description="Planifier vos types d'agrumes"
                  icon={Layers}
                  to="/cultures"
                  color="from-purple-400 to-indigo-500"
                />
                <QuickAction 
                  title="AI Dashboard"
                  description="Prédiction des besoins en eau"
                  icon={TrendingUp}
                  to="/meteo"
                  color="from-amber-400 to-orange-500"
                />
                <QuickAction 
                  title="Planification Eau"
                  description="Optimisation de l'arrosage"
                  icon={Droplet}
                  to="/planification"
                  color="from-cyan-400 to-blue-500"
                />
                <QuickAction 
                  title="Mon Compte"
                  description="Gérer votre profil utilisateur"
                  icon={Plus}
                  to="/compte"
                  color="from-gray-400 to-slate-600"
                />
              </div>
            </section>

            {/* Recent Activity / Parcels */}
            <section className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-sm p-6 rounded-3xl border border-white/50 dark:border-slate-700 shadow-sm transition-all hover:bg-white/60 dark:hover:bg-slate-800/60">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Clock size={20} className="text-blue-600 dark:text-blue-400" />
                  <h2 className="text-xl font-black text-gray-800 dark:text-gray-200">Dernières Parcelles</h2>
                </div>
                <Link to="/parcelles" className="text-emerald-600 dark:text-emerald-400 text-sm font-bold hover:underline flex items-center gap-1">
                  Voir tout <ArrowRight size={14} />
                </Link>
              </div>
              
              <div className="space-y-4">
                {stats.recentParcels.length > 0 ? stats.recentParcels.map((parcel, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-emerald-50 dark:border-slate-700 hover:translate-x-2 transition-transform cursor-pointer">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold" style={{ backgroundColor: parcel.couleur || '#10b981' }}>
                      {parcel.nom?.[0] || 'P'}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 dark:text-gray-200">{parcel.nom}</h4>
                      <p className="text-gray-500 dark:text-gray-400 text-xs">{parcel.adresse || 'Emplacement non défini'}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-gray-700 dark:text-gray-300">{parcel.surface_ha ?? parcel.surfaceHa} ha</p>
                      <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase">{parcel.statut}</p>
                    </div>
                  </div>
                )) : (
                  <div className="p-8 text-center text-gray-400 italic">
                    Aucune parcelle trouvée pour le moment.
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Sidebar Section */}
          <div className="space-y-8">
            
            {/* Weather Widget */}
            <section className="bg-gradient-to-br from-cyan-500 to-blue-600 p-6 rounded-3xl text-white shadow-xl shadow-cyan-200/50 relative overflow-hidden group">
              <Sun className="absolute top-0 right-0 w-32 h-32 text-white/10 -mr-12 -mt-12 group-hover:rotate-12 transition-transform duration-1000" />
              <h3 className="font-black text-xl mb-6 flex items-center gap-2">
                <Sun size={20} /> Météo Locale
              </h3>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-5xl font-black mb-1">{weather.temp}°</div>
                  <p className="text-cyan-100 font-bold text-sm uppercase tracking-wider">{weather.description}</p>
                </div>
                <div className="text-right">
                  <Droplet className="inline-block mb-1" size={24} />
                  <p className="text-2xl font-black">{weather.humidity}%</p>
                  <p className="text-[10px] text-cyan-100 font-bold uppercase">Humidité</p>
                </div>
              </div>
              <div className="pt-4 border-t border-white/20 flex justify-between text-xs font-bold">
                <div className="flex items-center gap-1"><Droplet size={12} /> Précipitations: {weather.rain}mm</div>
                <Link to="/meteo" className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition-colors flex items-center gap-1">
                  Détails <ArrowRight size={10} />
                </Link>
              </div>
            </section>

            {/* Smart Tips / AI Alerts Placeholder */}
            <section className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl p-6 rounded-3xl border border-amber-100 dark:border-slate-700 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 w-2 h-full bg-amber-400 dark:bg-amber-500" />
               <h3 className="font-black text-gray-800 dark:text-gray-200 flex items-center gap-2 mb-4">
                 <AlertTriangle size={18} className="text-amber-500" /> Conseils Smart
               </h3>
               <div className="space-y-3">
                 <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-100/50 dark:border-amber-900/30">
                   <p className="text-xs text-amber-800 dark:text-amber-200 font-medium">
                     <span className="font-bold">Astuce :</span> Vérifiez l'humidité du sol sur la parcelle Nord, les températures augmentent demain.
                   </p>
                 </div>
                 <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100/50 dark:border-emerald-900/30">
                   <p className="text-xs text-emerald-800 dark:text-emerald-200 font-medium">
                     <span className="font-bold">Notification :</span> Le service AI a mis à jour vos prédictions d'irrigation.
                   </p>
                 </div>
               </div>
            </section>

          </div>
        </div>

      </div>
    </div>
  );
};

export default AccueilPage;
