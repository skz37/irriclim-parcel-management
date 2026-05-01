import React, { useEffect, useMemo, useRef, useState } from "react";
import { History, Filter, Droplets, CalendarDays, RefreshCw, Eye, CheckCircle2, Info } from "lucide-react";
import { planningService } from "./api";
import { parcelService, convertBackendToFrontend } from "../parcel-ui/api";

const PlanningHistoryPage = () => {
  const [parcels, setParcels] = useState([]);
  const [selectedParcelId, setSelectedParcelId] = useState("");
  const [history, setHistory] = useState([]);
  const [selectedPlanId, setSelectedPlanId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const detailRef = useRef(null);

  const getPlanId = (item) => item?.planId ?? item?.id ?? null;

  const loadParcels = async () => {
    try {
      const data = await parcelService.recupererToutesParcelles();
      setParcels(data.map(convertBackendToFrontend));
    } catch (err) {
      console.error("Erreur chargement parcelles", err);
    }
  };

  const loadHistory = async (parcelleId = "") => {
    try {
      setLoading(true);
      setError(null);
      const data = await planningService.consulterHistorique(parcelleId);
      setHistory(data);
      if (data.length > 0) {
        setSelectedPlanId((prev) => prev ?? getPlanId(data[0]));
      } else {
        setSelectedPlanId(null);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadParcels();
    loadHistory();
  }, []);

  const stats = useMemo(() => {
    const totalPlans = history.length;
    const totalWater = history.reduce((sum, item) => sum + (item.totalEauLitres || 0), 0);
    const averageWater = totalPlans > 0 ? totalWater / totalPlans : 0;
    const lastCreatedAt = totalPlans > 0 ? history[0].creeLe : null;
    return { totalPlans, totalWater, averageWater, lastCreatedAt };
  }, [history]);

  const getParcelName = (parcelleId) => {
    const parcel = parcels.find((p) => p.id?.toString() === parcelleId?.toString());
    return parcel ? parcel.name : `Parcelle #${parcelleId}`;
  };

  const selectedPlan = useMemo(
    () => history.find((item) => getPlanId(item)?.toString() === selectedPlanId?.toString()) || null,
    [history, selectedPlanId]
  );

  const selectedParcelDetails = useMemo(() => {
    if (!selectedPlan) return null;
    return parcels.find((p) => p.id?.toString() === selectedPlan.parcelleId?.toString()) || null;
  }, [parcels, selectedPlan]);

  const totalTrees = selectedParcelDetails
    ? Math.max(1, Math.round((selectedParcelDetails.surface_ha || 0) * (selectedParcelDetails.densite_arbres_ha || 0)))
    : 1;

  const getIrrigationStatus = (litersPerTree) => {
    if (litersPerTree === 0) {
      return {
        color: "bg-emerald-50 border-emerald-200 text-emerald-800",
        barColor: "bg-emerald-400",
        iconColor: "text-emerald-500",
        message: "Pas besoin d'arroser"
      };
    }
    if (litersPerTree <= 20) {
      return {
        color: "bg-blue-50 border-blue-200 text-blue-800",
        barColor: "bg-blue-400",
        iconColor: "text-blue-500",
        message: "Irrigation légère de maintien"
      };
    }
    if (litersPerTree <= 50) {
      return {
        color: "bg-amber-50 border-amber-200 text-amber-800",
        barColor: "bg-amber-400",
        iconColor: "text-amber-500",
        message: "Irrigation modérée (normale)"
      };
    }
    return {
      color: "bg-red-50 border-red-200 text-red-800",
      barColor: "bg-red-500",
      iconColor: "text-red-600",
      message: "Arrosage intense (stress hydrique)"
    };
  };

  return (
    <div className="flex-1 p-4 md:p-8 relative overflow-y-auto h-screen w-full bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-8">
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 mb-2">
            Historique des prédictions
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">Dashboard des plans d'irrigation générés</p>
        </div>

        <div className="bg-white dark:bg-slate-800/85 backdrop-blur-xl rounded-2xl shadow-xl p-6 mb-8 border border-white/20 dark:border-slate-700">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 w-full">
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2 flex items-center gap-2">
                <Filter size={16} /> Filtrer par parcelle
              </label>
              <select
                className="w-full px-4 py-3.5 border-2 border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                value={selectedParcelId}
                onChange={(e) => setSelectedParcelId(e.target.value)}
              >
                <option value="">-- Toutes les parcelles --</option>
                {parcels.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={() => loadHistory(selectedParcelId)}
              className="px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-bold hover:shadow-lg transition-all flex items-center gap-2"
            >
              {loading ? <RefreshCw className="animate-spin" size={18} /> : <History size={18} />}
              Charger l'historique
            </button>
          </div>
        </div>

        {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-200 mb-6">{error}</div>}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border-l-4 border-l-emerald-500">
            <p className="text-gray-500 dark:text-gray-400 font-semibold mb-1 uppercase text-sm">Plans générés</p>
            <p className="text-4xl font-black text-gray-800 dark:text-gray-100">{stats.totalPlans}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border-l-4 border-l-teal-500">
            <p className="text-gray-500 dark:text-gray-400 font-semibold mb-1 uppercase text-sm">Volume total cumulé</p>
            <p className="text-4xl font-black text-gray-800 dark:text-gray-100">{Math.round(stats.totalWater)} L</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border-l-4 border-l-cyan-500">
            <p className="text-gray-500 dark:text-gray-400 font-semibold mb-1 uppercase text-sm">Moyenne par plan</p>
            <p className="text-4xl font-black text-gray-800 dark:text-gray-100">{Math.round(stats.averageWater)} L</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800/90 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-gray-100 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-black text-gray-800 dark:text-gray-100 flex items-center gap-2">
              <CalendarDays className="text-emerald-600" /> Historique détaillé
            </h2>
            {stats.lastCreatedAt && (
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Dernier plan: {new Date(stats.lastCreatedAt).toLocaleString("fr-FR")}
              </span>
            )}
          </div>

          {history.length === 0 ? (
            <div className="text-center text-gray-500 dark:text-gray-400 py-10">Aucun historique disponible pour le filtre sélectionné.</div>
          ) : (
            <div className="space-y-4">
              {history.map((item) => (
                <div key={getPlanId(item) ?? `plan-${item.creeLe}`} className="border border-emerald-100 dark:border-slate-700 rounded-2xl p-4 bg-emerald-50/30">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                    <div>
                      <p className="font-bold text-gray-800 dark:text-gray-100">{getParcelName(item.parcelleId)}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Généré le {new Date(item.creeLe).toLocaleString("fr-FR")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-700 font-bold">
                      <Droplets size={16} />
                      {Math.round(item.totalEauLitres || 0)} L / 15j
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedPlanId(getPlanId(item));
                      setTimeout(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
                    }}
                    className="mb-3 px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-all inline-flex items-center gap-2"
                  >
                    <Eye size={14} />
                    Voir le détail de ce programme
                  </button>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {(item.programme || []).slice(0, 6).map((jour, idx) => (
                      <div key={`${getPlanId(item) ?? "plan"}-${idx}`} className="bg-white dark:bg-slate-800 rounded-lg px-3 py-2 border border-gray-100 dark:border-slate-700 text-sm">
                        <span className="font-semibold text-gray-700 dark:text-gray-200">{new Date(jour.date).toLocaleDateString("fr-FR")}</span>
                        <span className="ml-2 text-emerald-700 font-bold">{Math.round(jour.eauLitres || 0)} L</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {selectedPlan && (
          <div ref={detailRef} className="mt-8 bg-white dark:bg-slate-800/90 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-gray-100 dark:border-slate-700">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-black text-gray-800 dark:text-gray-100">
                Détail du programme sélectionné
              </h3>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {getParcelName(selectedPlan.parcelleId)} - {new Date(selectedPlan.creeLe).toLocaleString("fr-FR")}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border-l-4 border-l-blue-500">
                <p className="text-gray-500 dark:text-gray-400 font-semibold mb-1 uppercase text-sm">Volume Global Total (Parcelle)</p>
                <p className="text-4xl font-black text-gray-800 dark:text-gray-100">{Math.round(selectedPlan.totalEauLitres || 0)} <span className="text-lg text-gray-500 dark:text-gray-400 font-normal">Litres /15j</span></p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border-l-4 border-l-teal-500">
                <p className="text-gray-500 dark:text-gray-400 font-semibold mb-1 uppercase text-sm">Nombre d'Arbres</p>
                <p className="text-4xl font-black text-gray-800 dark:text-gray-100">{totalTrees} <span className="text-lg text-gray-500 dark:text-gray-400 font-normal">Agrumes</span></p>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border-l-4 border-l-emerald-500">
                <p className="text-gray-500 dark:text-gray-400 font-semibold mb-1 uppercase text-sm">Moyenne par arbre /jour</p>
                <p className="text-4xl font-black text-gray-800 dark:text-gray-100">
                  {((selectedPlan.totalEauLitres || 0) / totalTrees / 15).toFixed(1)} <span className="text-lg text-gray-500 dark:text-gray-400 font-normal">L /jour</span>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {(selectedPlan.programme || []).map((jour, index) => {
                const litersPerTree = totalTrees > 0 ? (jour.eauLitres || 0) / totalTrees : 0;
                const status = getIrrigationStatus(litersPerTree);
                const dayDate = new Date(jour.date);
                const isToday = index === 0;

                return (
                  <div key={`${getPlanId(selectedPlan) ?? "selected-plan"}-${index}`} className={`relative flex flex-col md:flex-row rounded-2xl border-2 ${isToday ? "ring-4 ring-teal-200 border-teal-500" : status.color} p-4 md:items-center gap-6 shadow-sm transition-all`}>
                    {isToday && (
                      <span className="absolute -top-3 -right-3 bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                        Aujourd'hui
                      </span>
                    )}
                    <div className="flex items-center md:flex-col md:justify-center md:min-w-[120px] bg-white dark:bg-slate-800 rounded-xl p-3 shadow-inner">
                      <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">{dayDate.toLocaleDateString("fr-FR", { weekday: "short" })}</span>
                      <span className="text-3xl font-black text-gray-800 dark:text-gray-100 ml-2 md:ml-0">{dayDate.getDate()}</span>
                      <span className="text-xs font-bold text-gray-500 dark:text-gray-400 md:mt-1 ml-auto md:ml-0">{dayDate.toLocaleDateString("fr-FR", { month: "short" })}</span>
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full bg-white dark:bg-slate-800 shadow-sm ${status.iconColor}`}>
                          {litersPerTree === 0 ? <CheckCircle2 size={24} /> : <Droplets size={24} />}
                        </div>
                        <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white">
                          {litersPerTree.toFixed(1)} <span className="text-base font-semibold text-gray-600 dark:text-gray-300">Litres / arbre</span>
                        </h3>
                      </div>
                      <div className="w-full bg-white dark:bg-slate-800/50 h-3 rounded-full overflow-hidden shadow-inner border border-black/5">
                        <div className={`h-full ${status.barColor} transition-all duration-1000`} style={{ width: `${Math.min((litersPerTree / 60) * 100, 100)}%` }} />
                      </div>
                    </div>
                    <div className="md:min-w-[250px] flex flex-col items-start md:items-end justify-center rounded-xl bg-white dark:bg-slate-800/40 p-3 h-full">
                      <div className="flex items-center gap-2 font-bold mb-1">
                        <Info size={16} className={status.iconColor} />
                        <span className={status.iconColor}>{status.message}</span>
                      </div>
                      <div className="text-sm font-semibold text-gray-600 dark:text-gray-300 mt-2 bg-white dark:bg-slate-800/80 px-3 py-1 rounded-lg">
                        Dose Parcelle: <span className="text-gray-900 dark:text-white">{Math.round(jour.eauLitres || 0)} L</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlanningHistoryPage;
