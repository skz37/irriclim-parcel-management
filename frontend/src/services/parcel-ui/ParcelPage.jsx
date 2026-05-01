import React, { useState, useEffect } from 'react';
import {
  Plus, Edit2, Trash2, Search, Filter, MapPin, Ruler,
  Droplet, Sun, BarChart3,
  X, Save, AlertCircle, Map, Grid, Maximize2, Layers,
  TrendingUp, Activity, CheckCircle2, RefreshCcw, Locate
} from 'lucide-react';
import { parcelService, convertBackendToFrontend, convertFrontendToBackend } from './api';
import { cultureService } from '../culture-ui/api';


const ParcelPage = () => {
  const [parcels, setParcels] = useState([]);
  const [cultures, setCultures] = useState({}); // { parcelId: [cultures] }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State pour la suppression
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [parcelToDelete, setParcelToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);


  // Load parcels from API on component mount
  useEffect(() => {
    loadParcels();
  }, []);

  const loadParcels = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await parcelService.recupererToutesParcelles();

      // Support tant pour le format tableau brut que pour l'objet { Parcelles: [...] }
      const parcelsArray = Array.isArray(data) ? data : (data.Parcelles || data.parcelles || []);
      const convertedParcels = parcelsArray.map(convertBackendToFrontend);
      setParcels(convertedParcels);

      // Load cultures for all parcels
      loadAllCultures();
    } catch (err) {
      console.error('Erreur lors du chargement des parcelles:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadAllCultures = async () => {
    try {
      const allCultures = await cultureService.recupererToutesCultures();

      const culturesByParcel = allCultures.reduce((acc, culture) => {
        if (!acc[culture.parcelleId]) acc[culture.parcelleId] = [];
        acc[culture.parcelleId].push(culture);
        return acc;
      }, {});
      setCultures(culturesByParcel);
    } catch (err) {
      console.error('Erreur lors du chargement des cultures:', err);
    }
  };


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingParcel, setEditingParcel] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('Tous');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'map'
  const [showFilters, setShowFilters] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    surface_ha: '',
    densite_arbres_ha: '',
    date_plantation: '',
    lat: '',
    lon: '',
    address: '',
    soilType: 'Argileux',
    irrigation: 'Goutte à goutte',
    crops: '',
    status: 'Active',
    notes: '',
    color: '#10b981'
  });

  const statusOptions = ['Tous', 'Active', 'En repos', 'En préparation', 'Maintenance'];
  const soilTypeOptions = ['Argileux', 'Limoneux', 'Sableux', 'Humifère', 'Calcaire'];
  const irrigationOptions = ['Goutte à goutte', 'Aspersion', 'Pivot central', 'Gravitaire', 'Micro-aspersion'];
  const typeAgrumeOptions = ['ORANGER', 'CITRONNIER', 'MANDARINIER', 'CLEMENTINIER', 'PAMPLEMOUSSE'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const openModal = (parcel = null) => {
    if (parcel) {
      setEditingParcel(parcel);
      setFormData({
        name: parcel.name,
        surface_ha: parcel.surface_ha,
        densite_arbres_ha: parcel.densite_arbres_ha,
        date_plantation: parcel.date_plantation ? parcel.date_plantation.substring(0, 10) : '',
        lat: parcel.lat,
        lon: parcel.lon,
        address: parcel.address,
        soilType: parcel.soilType,
        irrigation: parcel.irrigation,
        crops: (cultures[parcel.id] && cultures[parcel.id].length > 0) ? cultures[parcel.id][0].typeAgrume : '',
        status: parcel.status,
        notes: parcel.notes,
        color: parcel.color
      });
    } else {
      setEditingParcel(null);
      setFormData({
        name: '',
        surface_ha: '',
        densite_arbres_ha: '',
        date_plantation: '',
        lat: '',
        lon: '',
        address: '',
        soilType: 'Argileux',
        irrigation: 'Goutte à goutte',
        crops: '',
        status: 'Active',
        notes: '',
        color: '#10b981'
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingParcel(null);
  };

  const handleGetLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            lat: position.coords.latitude.toFixed(6),
            lon: position.coords.longitude.toFixed(6)
          }));
        },
        (error) => {
          console.error("Erreur de géolocalisation: ", error);
          alert("Impossible de récupérer votre position. Veuillez vérifier vos autorisations.");
        }
      );
    } else {
      alert("La géolocalisation n'est pas supportée par votre navigateur.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const parcelData = convertFrontendToBackend({
        ...formData,
        surface_ha: parseFloat(formData.surface_ha),
        densite_arbres_ha: parseInt(formData.densite_arbres_ha),
        date_plantation: formData.date_plantation,
        lat: parseFloat(formData.lat),
        lon: parseFloat(formData.lon),
        crops: formData.crops ? formData.crops.split(',').map(c => c.trim()).filter(c => c) : []
      });

      let submittedParcelId;
      if (editingParcel) {
        await parcelService.modifierParcelle(editingParcel.id, parcelData);
        submittedParcelId = editingParcel.id;
      } else {
        const result = await parcelService.creerParcelle(parcelData);
        submittedParcelId = result.id;
      }

      // Synchronisation avec le Service Culture (Max 1 culture)
      if (formData.crops) {
        const existingCultures = cultures[submittedParcelId] || [];
        if (existingCultures.length > 0) {
          // Modification de la culture existante
          await cultureService.modifierCulture(existingCultures[0].id, {
            ...existingCultures[0],
            typeAgrume: formData.crops
          });
        } else {
          // Création de la nouvelle culture
          await cultureService.creerCulture({
            parcelleId: submittedParcelId,
            typeAgrume: formData.crops,
            saison: 'PRINTEMPS',
            stadePhenologique: 'DORMANCE',
            kcCulture: 0.65
          });
        }
      }

      // Reload parcels from API
      await loadParcels();
      closeModal();
    } catch (err) {
      console.error('Erreur lors de la sauvegarde:', err);
      alert(`Erreur: ${err.message}`);
    }
  };

  const confirmDelete = (parcel) => {
    setParcelToDelete(parcel);
    setIsDeleteModalOpen(true);
  };

  const cancelDelete = () => {
    setIsDeleteModalOpen(false);
    setParcelToDelete(null);
  };

  const processDeletion = async () => {
    if (!parcelToDelete) return;

    try {
      setIsDeleting(true);
      console.log(`🗑️ Suppression de la parcelle ID: ${parcelToDelete.id}`);
      await parcelService.supprimerParcelle(parcelToDelete.id);

      // Mise à jour de la liste locale pour un feedback instantané
      setParcels(prev => prev.filter(p => p.id !== parcelToDelete.id));

      await loadParcels(); // Recharger depuis le serveur pour être sûr
      cancelDelete();
    } catch (err) {
      console.error('❌ Erreur lors de la suppression:', err);
      alert(`Erreur lors de la suppression: ${err.message}`);
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredParcels = parcels.filter(parcel => {
    const matchesSearch = parcel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      parcel.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'Tous' || parcel.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 border-green-200';
      case 'En repos': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'En préparation': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Maintenance': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const totalSurface = parcels.reduce((sum, parcel) => sum + parseFloat(parcel.surface_ha || 0), 0);
  const activeParcels = parcels.filter(p => p.status === 'Active').length;
  const totalArbres = parcels.reduce((sum, parcel) => sum + (parseInt(parcel.densite_arbres_ha || 0) * parseFloat(parcel.surface_ha || 0)), 0);

  return (
    <div className="flex-1 p-4 md:p-8 relative overflow-y-auto h-screen w-full bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-200">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl animate-pulse-slow-delayed"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-400 dark:to-cyan-400 mb-2 tracking-tight">
                Gestion des Parcelles
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">Optimisez la gestion de vos terres agricoles</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => openModal()}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all font-semibold"
              >
                <Plus size={20} />
                <span>Nouvelle Parcelle</span>
              </button>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-emerald-100 dark:border-slate-700 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-1 font-medium">Total Parcelles</p>
                  <p className="text-4xl font-black text-emerald-600 dark:text-emerald-400">{parcels.length}</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-4 rounded-xl shadow-lg">
                  <Map className="text-white" size={28} />
                </div>
              </div>
            </div>

            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-teal-100 dark:border-slate-700 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-1 font-medium">Parcelles Actives</p>
                  <p className="text-4xl font-black text-teal-600 dark:text-teal-400">{activeParcels}</p>
                </div>
                <div className="bg-gradient-to-br from-teal-500 to-teal-600 p-4 rounded-xl shadow-lg">
                  <Activity className="text-white" size={28} />
                </div>
              </div>
            </div>

            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-cyan-100 dark:border-slate-700 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-1 font-medium">Surface Totale</p>
                  <p className="text-4xl font-black text-cyan-600 dark:text-cyan-400">{totalSurface.toFixed(1)}<span className="text-xl ml-1">ha</span></p>
                </div>
                <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 p-4 rounded-xl shadow-lg">
                  <Maximize2 className="text-white" size={28} />
                </div>
              </div>
            </div>

            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-blue-100 dark:border-slate-700 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-1 font-medium">Total Arbres (est.)</p>
                  <p className="text-4xl font-black text-blue-600 dark:text-blue-400">{Math.round(totalArbres)}<span className="text-xl ml-1"></span></p>
                </div>
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-xl shadow-lg">
                  <TrendingUp className="text-white" size={28} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search, Filters, and View Toggle */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-xl p-6 mb-6 border border-white/20 dark:border-slate-700">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 relative w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher par nom ou adresse..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-5 py-3.5 border-2 border-gray-200 dark:border-slate-600 dark:text-gray-200 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-all font-medium"
              >
                <Filter size={20} />
                <span>Filtres</span>
              </button>

              <div className="flex gap-1 bg-gray-100 dark:bg-slate-900 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 rounded-lg transition-all ${viewMode === 'grid'
                    ? 'bg-white dark:bg-slate-700 shadow-md text-emerald-600 dark:text-emerald-400'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                    }`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`p-3 rounded-lg transition-all ${viewMode === 'map'
                    ? 'bg-white dark:bg-slate-700 shadow-md text-emerald-600 dark:text-emerald-400'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                    }`}
                >
                  <Map size={20} />
                </button>
              </div>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t-2 border-gray-100 dark:border-slate-700">
              <div className="flex flex-wrap gap-2">
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 py-2">Statut:</span>
                {statusOptions.map(status => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${filterStatus === status
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                      }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Parcels Grid */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredParcels.map(parcel => (
              <div
                key={parcel.id}
                className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl rounded-2xl shadow-lg overflow-hidden border border-white/20 dark:border-slate-700 hover:shadow-2xl transition-all hover:-translate-y-2 group"
              >
                {/* Header with color indicator */}
                <div className="relative h-32 bg-gradient-to-br from-emerald-400 to-teal-500 p-6 overflow-hidden">
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full translate-y-1/2 -translate-x-1/2"></div>
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-2xl font-black text-white">{parcel.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${getStatusColor(parcel.status)} bg-white`}>
                        {parcel.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90">
                      <MapPin size={16} />
                      <span className="text-sm font-medium">{parcel.address}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Caractéristiques physiques ML */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-3 border border-emerald-100 dark:border-emerald-800/30 text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Ruler className="text-emerald-600 dark:text-emerald-400" size={15} />
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">Surface</span>
                      </div>
                      <p className="text-xl font-black text-emerald-600">{parcel.surface_ha}<span className="text-xs ml-1">ha</span></p>
                    </div>
                    <div className="bg-teal-50 dark:bg-teal-900/20 rounded-xl p-3 border border-teal-100 dark:border-teal-800/30 text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <TrendingUp className="text-teal-600 dark:text-teal-400" size={15} />
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">Densité</span>
                      </div>
                      <p className="text-xl font-black text-teal-600">{parcel.densite_arbres_ha}<span className="text-xs ml-1">arb/ha</span></p>
                    </div>
                    <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-xl p-3 border border-cyan-100 dark:border-cyan-800/30 text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <BarChart3 className="text-cyan-600 dark:text-cyan-400" size={15} />
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">Plantation</span>
                      </div>
                      <p className="text-sm font-black text-cyan-600">{parcel.date_plantation ? new Date(parcel.date_plantation).toLocaleDateString('fr-FR') : '—'}</p>
                    </div>
                  </div>

                  {/* Coordonnées météo */}
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3 border border-blue-100 dark:border-blue-800/30">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="text-blue-600 dark:text-blue-400" size={14} />
                      <span className="text-xs font-bold text-gray-600 dark:text-gray-400">Coordonnées météo</span>
                    </div>
                    <div className="flex gap-4 text-sm">
                      <span><span className="font-semibold text-gray-700 dark:text-gray-300">Lat:</span> <span className="text-blue-700 dark:text-blue-400">{parcel.lat}</span></span>
                      <span><span className="font-semibold text-gray-700 dark:text-gray-300">Lon:</span> <span className="text-blue-700 dark:text-blue-400">{parcel.lon}</span></span>
                    </div>
                  </div>

                  {/* Sol et Irrigation */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <Layers className="text-emerald-600 dark:text-emerald-400" size={16} />
                      <span className="text-sm"><span className="font-semibold">Sol:</span> {parcel.soilType}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <Droplet className="text-teal-600 dark:text-teal-400" size={16} />
                      <span className="text-sm"><span className="font-semibold">Irrigation:</span> {parcel.irrigation}</span>
                    </div>
                  </div>

                  {/* Cultures */}
                  {/* Cultures (Service Amal) */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Sun className="text-amber-500" size={16} />
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Cultures:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(cultures[parcel.id] || []).length > 0 ? (
                        cultures[parcel.id].map((culture) => (
                          <div
                            key={culture.id}
                            className="px-3 py-2 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border border-amber-200 dark:border-amber-800/30 rounded-xl"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-amber-900 dark:text-amber-200">{culture.typeAgrume}</span>
                              <span className="text-[10px] px-1.5 py-0.5 bg-amber-200 dark:bg-amber-800/50 rounded text-amber-800 dark:text-amber-300 uppercase">{culture.saison}</span>
                            </div>
                            <p className="text-[10px] text-amber-700 mt-0.5">{culture.stadePhenologique}</p>
                          </div>
                        ))
                      ) : (
                        <span className="text-xs text-gray-400 italic">Aucune culture enregistrée</span>
                      )}
                    </div>
                  </div>


                  {/* Notes */}
                  {parcel.notes && (
                    <div className="pt-3 border-t-2 border-gray-100">
                      <p className="text-sm text-gray-600 italic">"{parcel.notes}"</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => openModal(parcel)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg hover:scale-105 active:scale-95 transition-all font-semibold"
                    >
                      <Edit2 size={16} />
                      <span>Modifier</span>
                    </button>
                    <button
                      onClick={() => confirmDelete(parcel)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:shadow-lg hover:scale-105 active:scale-95 transition-all font-semibold"
                    >
                      <Trash2 size={16} />
                      <span>Supprimer</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Map View */}
        {viewMode === 'map' && (
          <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl rounded-2xl shadow-xl p-8 border border-white/20 dark:border-slate-700">
            <div className="flex items-center justify-center h-96 bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100 dark:from-emerald-900/30 dark:via-teal-900/30 dark:to-cyan-900/30 rounded-xl border-2 border-emerald-200 dark:border-emerald-800/30">
              <div className="text-center">
                <Map size={64} className="mx-auto text-emerald-600 dark:text-emerald-400 mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Vue Cartographique</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Intégration de carte interactive disponible</p>
                <div className="flex flex-wrap justify-center gap-4 mt-6">
                  {filteredParcels.map(parcel => (
                    <div
                      key={parcel.id}
                      className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md border-l-4 hover:shadow-lg transition-all"
                      style={{ borderColor: parcel.color }}
                    >
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: parcel.color }}
                      ></div>
                      <span className="font-semibold text-gray-800">{parcel.name}</span>
                      <span className="text-sm text-gray-600">({parcel.surface} ha)</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* No results */}
        {filteredParcels.length === 0 && (
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl p-16 text-center border border-white/20">
            <AlertCircle size={64} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-2xl font-bold text-gray-700 mb-2">Aucune parcelle trouvée</h3>
            <p className="text-gray-600 mb-6">Essayez de modifier vos critères de recherche ou ajoutez une nouvelle parcelle.</p>
            <button
              onClick={() => openModal()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:shadow-xl transition-all font-semibold"
            >
              <Plus size={20} />
              <span>Ajouter une parcelle</span>
            </button>
          </div>
        )}

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
              <div className="sticky top-0 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 p-8 z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                      <Map className="text-white" size={32} />
                    </div>
                    <h2 className="text-3xl font-black text-white">
                      {editingParcel ? 'Modifier la Parcelle' : 'Nouvelle Parcelle'}
                    </h2>
                  </div>
                  <button
                    onClick={closeModal}
                    className="text-white hover:bg-white/20 rounded-xl p-2 transition-all"
                  >
                    <X size={28} />
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6">

                {/* ── Section : Informations générales ── */}
                <div>
                  <h3 className="text-base font-extrabold text-emerald-700 mb-3 flex items-center gap-2">
                    <Map size={16} /> Informations générales
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Nom */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Nom de la parcelle *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3.5 border-2 border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                        placeholder="Ex: Parcelle A1"
                      />
                    </div>

                    {/* Adresse */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Adresse / Localisation *</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                          placeholder="Zone Nord, Secteur 1"
                        />
                      </div>
                    </div>

                    {/* Statut */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Statut *</label>
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3.5 border-2 border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      >
                        {statusOptions.filter(s => s !== 'Tous').map(status => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </div>

                    {/* Couleur */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Couleur</label>
                      <input
                        type="color"
                        name="color"
                        value={formData.color}
                        onChange={handleInputChange}
                        className="w-full h-12 border-2 border-gray-200 rounded-xl cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* ── Section : Caractéristiques physiques (features ML) ── */}
                <div>
                  <h3 className="text-base font-extrabold text-teal-700 mb-1 flex items-center gap-2">
                    <BarChart3 size={16} /> Caractéristiques physiques
                  </h3>
                  <p className="text-xs text-gray-500 mb-3">Champs necessaires .</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    {/* surface_ha */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">
                        Surface <span className="font-normal text-gray-500">(ha)</span> *
                      </label>
                      <p className="text-xs text-gray-400 mb-2">Échelle des litres d'eau</p>
                      <div className="relative">
                        <Ruler className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={17} />
                        <input
                          type="number"
                          name="surface_ha"
                          value={formData.surface_ha}
                          onChange={handleInputChange}
                          required
                          step="0.01"
                          min="0"
                          className="w-full pl-10 pr-3 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                          placeholder="5.25"
                        />
                      </div>
                    </div>

                    {/* densite_arbres_ha */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">
                        Densité arbres <span className="font-normal text-gray-500">(arb/ha)</span> *
                      </label>
                      <p className="text-xs text-gray-400 mb-2">Biomasse & demande totale</p>
                      <div className="relative">
                        <TrendingUp className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={17} />
                        <input
                          type="number"
                          name="densite_arbres_ha"
                          value={formData.densite_arbres_ha}
                          onChange={handleInputChange}
                          required
                          step="1"
                          min="0"
                          className="w-full pl-10 pr-3 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                          placeholder="120"
                        />
                      </div>
                    </div>

                    {/* date_plantation → profondeur_racines_cm calculée côté backend */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">
                        Date de plantation *
                      </label>
                      <p className="text-xs text-gray-400 mb-2">Date Exacte de plantation</p>
                      <div className="relative">
                        <BarChart3 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={17} />
                        <input
                          type="date"
                          name="date_plantation"
                          value={formData.date_plantation}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-3 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* ── Section : Coordonnées météo ── */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1 gap-2">
                    <h3 className="text-base font-extrabold text-blue-700 flex items-center gap-2">
                      <MapPin size={16} /> Coordonnées météo
                    </h3>
                    <button
                      type="button"
                      onClick={handleGetLocation}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg hover:bg-blue-100 transition-colors border border-blue-200"
                    >
                      <Locate size={14} /> Ma position
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mb-3">Saisie de la Latitude et longitude de la parcelle.</p>
                  <div className="grid grid-cols-2 gap-4">
                    {/* lat */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Latitude *</label>
                      <input
                        type="number"
                        name="lat"
                        value={formData.lat}
                        onChange={handleInputChange}
                        required
                        step="0.000001"
                        min="-90"
                        max="90"
                        className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="36.7372"
                      />
                    </div>
                    {/* lon */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Longitude *</label>
                      <input
                        type="number"
                        name="lon"
                        value={formData.lon}
                        onChange={handleInputChange}
                        required
                        step="0.000001"
                        min="-180"
                        max="180"
                        className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="3.0869"
                      />
                    </div>
                  </div>
                </div>

                {/* ── Section : Agronomie ── */}
                <div>
                  <h3 className="text-base font-extrabold text-amber-700 mb-3 flex items-center gap-2">
                    <Sun size={16} /> Agronomie
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Type de sol */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Type de sol *</label>
                      <select
                        name="soilType"
                        value={formData.soilType}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3.5 border-2 border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      >
                        {soilTypeOptions.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>

                    {/* Système d'irrigation */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Système d'irrigation *</label>
                      <select
                        name="irrigation"
                        value={formData.irrigation}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3.5 border-2 border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      >
                        {irrigationOptions.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>

                    {/* Cultures (Synchronisé) */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-gray-700 mb-2">Culture principale (Optionnel)</label>
                      <select
                        name="crops"
                        value={formData.crops}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      >
                        <option value="">Sélectionnez une culture...</option>
                        {typeAgrumeOptions.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                      <p className="text-xs text-gray-500 mt-2">Vous pouvez assigner une culture ici ou configurer ses détails avancés dans le menu "Service Cultures".</p>
                    </div>

                    {/* Notes */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-bold text-gray-700 mb-2">Notes</label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                        placeholder="Informations supplémentaires..."
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all font-semibold"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all font-semibold"
                  >
                    <Save size={20} />
                    <span>{editingParcel ? 'Mettre à jour' : 'Enregistrer'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        {/* Modal de Confirmation de Suppression */}
        {isDeleteModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-[100] animate-fade-in text-gray-800 dark:text-gray-200">
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl max-w-md w-full p-8 animate-scale-in border border-red-100 dark:border-slate-700">
              <div className="w-20 h-20 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trash2 size={40} />
              </div>

              <h3 className="text-2xl font-black text-center text-gray-800 dark:text-gray-100 mb-2">Confirmer la suppression</h3>
              <p className="text-gray-500 dark:text-gray-400 text-center mb-8">
                Voulez-vous vraiment supprimer la parcelle <span className="font-bold text-red-600 dark:text-red-400">"{parcelToDelete?.name}"</span> ? <br />
                <span className="text-sm italic">Cette action est irréversible.</span>
              </p>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={cancelDelete}
                  disabled={isDeleting}
                  className="flex-1 px-6 py-4 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-200 rounded-2xl font-bold hover:bg-gray-200 dark:hover:bg-slate-600 transition-all disabled:opacity-50"
                >
                  Annuler
                </button>
                <button
                  onClick={processDeletion}
                  disabled={isDeleting}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl font-black shadow-lg shadow-red-200 hover:shadow-red-300 transition-all active:scale-95 disabled:opacity-50"
                >
                  {isDeleting ? (
                    <RefreshCcw className="animate-spin" size={20} />
                  ) : (
                    <Trash2 size={20} />
                  )}
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Custom animations */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.05); }
        }
        
        @keyframes pulse-slow-delayed {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.08); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
        
        .animate-pulse-slow-delayed {
          animation: pulse-slow-delayed 9s ease-in-out infinite 2s;
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ParcelPage;