import React, { useState, useEffect } from 'react';
import {
  Plus, Edit2, Trash2, Search, Filter, Save,
  AlertCircle, TrendingUp, MapPin, Leaf, Sun,
  Droplet, Activity, X, RefreshCcw
} from 'lucide-react';
import { cultureService } from './api';
import { parcelService, convertBackendToFrontend } from '../parcel-ui/api';

const CulturePage = () => {
  const [cultures, setCultures] = useState([]);
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCulture, setEditingCulture] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('Tous');
  const [showFilters, setShowFilters] = useState(false);

  // State pour la suppression
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [cultureToDelete, setCultureToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const typeAgrumeOptions = ['ORANGER', 'CITRONNIER', 'MANDARINIER', 'CLEMENTINIER', 'PAMPLEMOUSSE'];
  const saisonOptions = ['PRINTEMPS', 'ETE', 'AUTOMNE', 'HIVER'];
  const stadeOptions = ['DORMANCE', 'FLORAISON', 'NOUAISON', 'GROSSISSEMENT', 'MATURATION', 'RECOLTE'];

  const [formData, setFormData] = useState({
    parcelleId: '',
    typeAgrume: 'ORANGER',
    saison: 'PRINTEMPS',
    stadePhenologique: 'DORMANCE',
    kcCulture: 0.65
  });

  // Charger les données au démarrage
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      // On charge les cultures et les parcelles en parallèle pour le mapping des noms
      const [culturesData, parcelsData] = await Promise.all([
        cultureService.recupererToutesCultures(),
        parcelService.recupererToutesParcelles()
      ]);
      // Support du format objet { Parcelles: [...] }
      const parcelsArray = Array.isArray(parcelsData) ? parcelsData : (parcelsData.Parcelles || parcelsData.parcelles || []);

      setCultures(culturesData);
      setParcels(parcelsArray.map(convertBackendToFrontend));
      console.log('✅ Données chargées');
    } catch (err) {
      console.error('❌ Erreur lors du chargement:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'parcelleId' ? value : (name === 'kcCulture' ? parseFloat(value) : value)
    }));
  };

  const openModal = (culture = null) => {
    console.log('📂 Opening Modal. Culture:', culture);
    console.log('📦 Available Parcels:', parcels);

    if (culture) {
      setEditingCulture(culture);
      setFormData({
        parcelleId: culture.parcelleId,
        typeAgrume: culture.typeAgrume,
        saison: culture.saison,
        stadePhenologique: culture.stadePhenologique,
        kcCulture: culture.kcCulture
      });
    } else {
      setEditingCulture(null);
      const availableParcels = parcels.filter(p => !cultures.some(c => c.parcelleId === p.id));
      setFormData({
        parcelleId: availableParcels.length > 0 ? availableParcels[0].id : '',
        typeAgrume: 'ORANGER',
        saison: 'PRINTEMPS',
        stadePhenologique: 'DORMANCE',
        kcCulture: 0.65
      });
    }
    setIsModalOpen(true);
  };


  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCulture(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    console.log('💾 handleSave triggered. State:', formData);

    if (!formData.parcelleId) {
      alert('Veuillez sélectionner une parcelle.');
      return;
    }

    try {
      const cultureData = {
        parcelleId: parseInt(formData.parcelleId),
        typeAgrume: formData.typeAgrume,
        saison: formData.saison,
        stadePhenologique: formData.stadePhenologique,
        kcCulture: parseFloat(formData.kcCulture)
      };

      console.log('📤 Sending to API:', cultureData);


      if (editingCulture) {
        await cultureService.modifierCulture(editingCulture.id, cultureData);
      } else {
        await cultureService.creerCulture(cultureData);
      }

      await loadData();
      closeModal();
    } catch (err) {
      console.error('❌ Erreur sauvegarde:', err);
      alert('Erreur lors de la sauvegarde: ' + err.message);
    }
  };

  const confirmDelete = (culture) => {
    setCultureToDelete(culture);
    setIsDeleteModalOpen(true);
  };

  const cancelDelete = () => {
    setIsDeleteModalOpen(false);
    setCultureToDelete(null);
  };

  const processDeletion = async () => {
    if (!cultureToDelete) return;

    try {
      setIsDeleting(true);
      console.log(`🗑️ Suppression de la culture ID: ${cultureToDelete.id}`);
      await cultureService.supprimerCulture(cultureToDelete.id);

      // Feedback immédiat en local
      setCultures(prev => prev.filter(c => c.id !== cultureToDelete.id));

      await loadData(); // Rechargement complet
      cancelDelete();
    } catch (err) {
      console.error('❌ Erreur suppression:', err);
      alert('Erreur lors de la suppression: ' + err.message);
    } finally {
      setIsDeleting(false);
    }
  };

  const getParcelName = (id) => {
    const parcel = parcels.find(p => p.id === id);
    return parcel ? parcel.name : `Parcelle #${id}`;
  };

  const filteredCultures = cultures.filter(c => {
    const pName = getParcelName(c.parcelleId);
    const matchesSearch =
      c.typeAgrume?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.stadePhenologique?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'Tous' || c.typeAgrume === filterType;
    return matchesSearch && matchesType;
  });

  const getTypeColor = (type) => {
    switch (type) {
      case 'ORANGER': return 'bg-orange-100 text-orange-800';
      case 'CITRONNIER': return 'bg-yellow-100 text-yellow-800';
      case 'MANDARINIER': return 'bg-amber-100 text-amber-800';
      case 'CLEMENTINIER': return 'bg-red-100 text-red-800';
      case 'PAMPLEMOUSSE': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 dark:bg-slate-700/50 text-gray-800 dark:text-gray-100';
    }
  };

  const getSaisonColor = (saison) => {
    switch (saison) {
      case 'PRINTEMPS': return 'text-green-600';
      case 'ETE': return 'text-yellow-600';
      case 'AUTOMNE': return 'text-orange-600';
      case 'HIVER': return 'text-blue-600';
      default: return 'text-gray-600 dark:text-gray-300';
    }
  };

  const getSaisonEmoji = (saison) => {
    switch (saison) {
      case 'PRINTEMPS': return '🌸';
      case 'ETE': return '☀️';
      case 'AUTOMNE': return '🍂';
      case 'HIVER': return '❄️';
      default: return '🌍';
    }
  };

  const getKcColor = (kc) => {
    if (kc <= 0.4) return 'text-blue-400';
    if (kc <= 0.7) return 'text-blue-600';
    if (kc <= 1.0) return 'text-blue-700';
    return 'text-blue-900';
  };

  const getStadeLabel = (stade) => {
    const labels = {
      'DORMANCE': '💤 Dormance',
      'FLORAISON': '🌺 Floraison',
      'NOUAISON': '🫒 Nouaison',
      'GROSSISSEMENT': '🍊 Grossissement',
      'MATURATION': '🟠 Maturation',
      'RECOLTE': '🧺 Récolte'
    };
    return labels[stade] || stade;
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-emerald-600"></div>
          <p className="mt-6 text-xl text-emerald-700 font-semibold">Chargement du Service Culture...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="text-center bg-white dark:bg-slate-800 p-10 rounded-2xl shadow-2xl max-w-md border border-red-100">
          <div className="text-red-600 text-6xl mb-4">❌</div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-3">Erreur Service Culture</h2>
          <p className="text-sm text-red-600 bg-red-50 p-3 rounded mb-6">{error}</p>
          <button
            onClick={loadData}
            className="w-full bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 font-semibold transition"
          >
            🔄 Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-4 md:p-8 h-screen overflow-y-auto bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        {/* Header - Identique au style ParcelPage */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-slate-800/40 backdrop-blur-xl p-8 rounded-3xl border border-white/40 shadow-xl">
            <div>
              <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 mb-2">
                IrriClim - Culture Service
              </h1>
              <p className="text-gray-600 dark:text-gray-300 font-medium">Gestion agronomique avancée des cultures d'agrumes.</p>
            </div>
            <button
              onClick={() => openModal()}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-2xl hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg shadow-emerald-200/50 transform hover:-translate-y-1 font-bold"
            >
              <Plus size={24} />
              <span>Nouvelle Culture</span>
            </button>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            {[
              { label: 'Total Cultures', value: cultures.length, icon: TrendingUp, color: 'emerald' },
              { label: "Types d'agrumes", value: new Set(cultures.map(c => c.typeAgrume)).size, icon: Leaf, color: 'orange' },
              { label: 'Parcelles', value: new Set(cultures.map(c => c.parcelleId)).size, icon: MapPin, color: 'teal' },
              { label: 'Kc Moyen', value: cultures.length > 0 ? (cultures.reduce((sum, c) => sum + c.kcCulture, 0) / cultures.length).toFixed(2) : '0.00', icon: Droplet, color: 'cyan' },
            ].map((stat, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-gray-50 flex items-center justify-between">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-semibold mb-1">{stat.label}</p>
                  <p className={`text-3xl font-black text-${stat.color}-600`}>{stat.value}</p>
                </div>
                <div className={`bg-${stat.color}-50 p-4 rounded-2xl text-${stat.color}-600`}>
                  <stat.icon size={24} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-slate-800/80 backdrop-blur-md rounded-2xl shadow-xl p-6 mb-8 border border-white">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 relative w-full group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-400 group-focus-within:text-emerald-600 transition-colors" size={20} />
              <input
                type="text"
                placeholder="Rechercher par type, stade ou parcelle..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-slate-700 border-2 border-transparent focus:border-emerald-500 rounded-xl outline-none transition-all font-medium text-gray-800 dark:text-gray-100"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-6 py-4 rounded-xl font-bold transition-all ${showFilters ? 'bg-emerald-600 text-white shadow-lg' : 'bg-white dark:bg-slate-800 text-emerald-600 border-2 border-emerald-100 dark:border-slate-700 hover:bg-emerald-50'}`}
            >
              <Filter size={20} />
              <span>Filtres</span>
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-700 animate-in slide-in-from-top-2 duration-300">
              <p className="text-sm font-bold text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wider">Type d'agrume :</p>
              <div className="flex flex-wrap gap-2">
                {['Tous', ...typeAgrumeOptions].map(type => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-6 py-2 rounded-xl transition-all font-bold ${filterType === type
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md'
                      : 'bg-gray-100 dark:bg-slate-700/50 text-gray-600 dark:text-gray-300 hover:bg-gray-200'
                      }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Cultures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCultures.map(culture => (
            <div key={culture.id} className="group bg-white dark:bg-slate-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-black text-white tracking-tight">{culture.typeAgrume}</h3>
                  <div className="bg-white dark:bg-slate-800/20 backdrop-blur-md px-3 py-1 rounded-lg text-white text-xs font-bold">
                    C-{culture.id}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-emerald-50">
                  <MapPin size={16} />
                  <span className="font-bold">{getParcelName(culture.parcelleId)}</span>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <Sun size={20} className={getSaisonColor(culture.saison)} />
                    <span className="text-sm font-bold text-gray-700 dark:text-gray-200">Saison</span>
                  </div>
                  <span className="text-sm font-black text-gray-900 dark:text-white">{getSaisonEmoji(culture.saison)} {culture.saison}</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <Leaf size={20} className="text-emerald-600" />
                    <span className="text-sm font-bold text-gray-700 dark:text-gray-200">Stade</span>
                  </div>
                  <span className="text-sm font-black text-emerald-700">{getStadeLabel(culture.stadePhenologique)}</span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-2">
                      <Droplet size={18} className={getKcColor(culture.kcCulture)} />
                      <span className="text-sm font-bold text-gray-700 dark:text-gray-200">Coeff Cultural (Kc)</span>
                    </div>
                    <span className="text-lg font-black text-teal-600">{culture.kcCulture}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-400 to-blue-600 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${(culture.kcCulture / 1.2) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => openModal(culture)}
                    className="flex-1 flex items-center justify-center gap-2 py-4 bg-emerald-50 text-emerald-600 rounded-2xl font-bold hover:bg-emerald-600 hover:text-white transition-all border-2 border-emerald-50 hover:border-emerald-600 shadow-sm"
                  >
                    <Edit2 size={18} />
                    <span className="text-sm">Modifier</span>
                  </button>
                  <button
                    onClick={() => confirmDelete(culture)}
                    className="p-4 text-red-400 hover:text-white hover:bg-red-500 rounded-2xl transition-all border-2 border-transparent hover:border-red-600"
                  >
                    <Trash2 size={22} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCultures.length === 0 && (
          <div className="bg-white dark:bg-slate-800/60 backdrop-blur-md rounded-3xl shadow-xl p-20 text-center border-2 border-dashed border-emerald-200 max-w-2xl mx-auto mt-20">
            <AlertCircle size={64} className="mx-auto text-emerald-200 mb-6" />
            <h3 className="text-2xl font-black text-emerald-900 mb-2">Aucune culture trouvée</h3>
            <p className="text-gray-500 dark:text-gray-400 font-medium">Démarrez en ajoutant une nouvelle culture à vos parcelles existantes.</p>
          </div>
        )}

        {/* Modal - Design Parcelle Premium */}
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-emerald-900/40 backdrop-blur-md" onClick={closeModal} />

            <div className="relative bg-white dark:bg-slate-800 rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in duration-300">
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-black tracking-tight">
                      {editingCulture ? 'Modifier la Culture' : 'Nouvelle Culture'}
                    </h2>
                    <p className="text-emerald-100 font-medium opacity-80 mt-1">Paramétrez les détails agronomiques.</p>
                  </div>
                  <button
                    onClick={closeModal}
                    className="p-2 hover:bg-white dark:bg-slate-800/20 rounded-xl transition-colors"
                  >
                    <X size={28} />
                  </button>
                </div>
              </div>

              <form onSubmit={handleSave} className="p-8 space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2 px-1">Sélectionner la Parcelle *</label>
                  <select
                    name="parcelleId"
                    value={formData.parcelleId}
                    onChange={handleInputChange}
                    required
                    className="w-full px-5 py-4 bg-gray-50 dark:bg-slate-700 border-2 border-emerald-50 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-gray-800 dark:text-gray-100"
                  >
                    <option value="" disabled>Choisir une parcelle...</option>
                    {parcels
                      .filter(p => !cultures.some(c => c.parcelleId === p.id) || (editingCulture && editingCulture.parcelleId === p.id))
                      .map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2 px-1">Type d'agrume *</label>
                    <select
                      name="typeAgrume"
                      value={formData.typeAgrume}
                      onChange={handleInputChange}
                      required
                      className="w-full px-5 py-4 bg-gray-50 dark:bg-slate-700 border-2 border-emerald-50 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-gray-800 dark:text-gray-100"
                    >
                      {typeAgrumeOptions.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2 px-1">Saison *</label>
                    <select
                      name="saison"
                      value={formData.saison}
                      onChange={handleInputChange}
                      required
                      className="w-full px-5 py-4 bg-gray-50 dark:bg-slate-700 border-2 border-emerald-50 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-gray-800 dark:text-gray-100"
                    >
                      {saisonOptions.map(s => (
                        <option key={s} value={s}>{getSaisonEmoji(s)} {s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-2 px-1">Stade phénologique *</label>
                  <select
                    name="stadePhenologique"
                    value={formData.stadePhenologique}
                    onChange={handleInputChange}
                    required
                    className="w-full px-5 py-4 bg-gray-50 dark:bg-slate-700 border-2 border-emerald-50 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-gray-800 dark:text-gray-100"
                  >
                    {stadeOptions.map(stade => (
                      <option key={stade} value={stade}>{getStadeLabel(stade)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2 px-1">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-200">Coefficient Cultural (Kc)</label>
                    <span className="text-emerald-600 font-black text-lg">{formData.kcCulture}</span>
                  </div>
                  <input
                    type="range"
                    name="kcCulture"
                    value={formData.kcCulture}
                    onChange={handleInputChange}
                    min="0"
                    max="1.2"
                    step="0.05"
                    className="w-full h-3 bg-gradient-to-r from-emerald-200 to-emerald-600 rounded-full appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 font-bold mt-2 px-1">
                    <span>Kc MIN (0.0)</span>
                    <span>Kc MAX (1.2)</span>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 py-4 border-2 border-emerald-100 dark:border-slate-700 text-emerald-700 font-black rounded-2xl hover:bg-emerald-50 transition-all"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="flex-[2] py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-200 hover:shadow-emerald-400 transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    <Save size={20} />
                    <span>{editingCulture ? 'Mettre à jour' : 'Enregistrer la Culture'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal de Confirmation de Suppression */}
        {isDeleteModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-[101] animate-in fade-in duration-300">
            <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-2xl max-w-md w-full p-8 animate-in zoom-in duration-300 border border-red-50">
              <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trash2 size={40} />
              </div>

              <h3 className="text-2xl font-black text-center text-gray-800 dark:text-gray-100 mb-2">Supprimer la culture</h3>
              <p className="text-gray-500 dark:text-gray-400 text-center mb-8">
                Voulez-vous vraiment supprimer la culture pour <span className="font-bold text-red-600">"{getParcelName(cultureToDelete?.parcelleId)}"</span> ?
                <br /><span className="text-sm italic">Cette action supprimera toutes les données agronomiques associées.</span>
              </p>

              <div className="flex gap-4">
                <button
                  onClick={cancelDelete}
                  disabled={isDeleting}
                  className="flex-1 py-4 bg-gray-100 dark:bg-slate-700/50 text-gray-700 dark:text-gray-200 rounded-2xl font-bold hover:bg-gray-200 transition-all disabled:opacity-50"
                >
                  Annuler
                </button>
                <button
                  onClick={processDeletion}
                  disabled={isDeleting}
                  className="flex-[1.5] flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl font-black shadow-lg shadow-red-200 hover:shadow-red-300 transition-all active:scale-95 disabled:opacity-50"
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
    </div>
  );
};

export default CulturePage;
