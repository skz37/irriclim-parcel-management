import React from 'react';
import {
    Grid, MapPin, Sun, Activity, Layers, AlertCircle, Droplet
} from 'lucide-react';

const Sidebar = () => {
    return (
        <div className="w-64 bg-white/90 backdrop-blur-xl shadow-2xl border-r border-emerald-100 flex flex-col justify-between hidden md:flex z-50 h-screen sticky top-0">
            <div>
                {/* En-tête du Menu / Logo */}
                <div className="p-6 border-b border-emerald-50 flex items-center gap-3">
                    <div className="bg-gradient-to-br from-emerald-500 to-teal-600 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg">
                        <Droplet className="text-white" size={24} />
                    </div>
                    <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-600">
                        IrriClim
                    </span>
                </div>

                {/* Liens Principaux */}
                <div className="p-4 space-y-2">
                    <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Menu Principal</p>

                    <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all font-semibold">
                        <Grid size={20} /> Accueil
                    </a>

                    <a href="http://localhost:8082" target="_blank" rel="noopener noreferrer" title="Redirige vers Culture Service" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all font-semibold">
                        <Layers size={20} /> Service Cultures
                    </a>

                    <a href="#" className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md rounded-xl transition-all font-bold">
                        <MapPin size={20} /> Service Parcelles
                    </a>

                    <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mt-6 mb-2">Autres Services</p>

                    {/* Les autres services de l'architecture */}


                    <a href="http://localhost:8084" target="_blank" rel="noopener noreferrer" title="Redirige vers Weather Service" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:text-cyan-600 hover:bg-cyan-50 rounded-xl transition-all font-semibold">
                        <Sun size={20} /> Météo & Climat
                    </a>

                    <a href="http://localhost:8086" target="_blank" rel="noopener noreferrer" title="Redirige vers Planning Service" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all font-semibold">
                        <Activity size={20} /> Planification Eau
                    </a>
                </div>
            </div>

            {/* Bas du Menu / Compte */}
            <div className="p-4 border-t border-emerald-50">
                <a href="http://localhost:8083" target="_blank" rel="noopener noreferrer" title="Auth Service">
                    <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all font-bold border-2 border-gray-200">
                        <AlertCircle size={18} /> Mon Compte
                    </button>
                </a>
            </div>
        </div>
    );
};

export default Sidebar;
