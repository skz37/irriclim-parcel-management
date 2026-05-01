import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    Grid, MapPin, Sun, Activity, Layers, AlertCircle, Droplet, Menu, X, History, LogOut
} from 'lucide-react';
import { authService } from '../services/auth-ui/api';
import ThemeToggle from './ThemeToggle';

const Sidebar = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const isActive = (path) => location.pathname === path;

    const baseLinkClass = "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold ";
    const activeLinkClass = "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md font-bold ";
    const inactiveLinkClass = "text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 dark:text-gray-300 dark:hover:text-emerald-400 dark:hover:bg-slate-800 ";

    const toggleSidebar = () => setIsOpen(!isOpen);
    const closeSidebarMobile = () => {
        if (window.innerWidth < 768) {
            setIsOpen(false);
        }
    };

    return (
        <>
            {/* Bouton Menu Mobile Flottant */}
            <button 
                onClick={toggleSidebar}
                className="md:hidden fixed top-4 right-4 z-[60] p-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md text-emerald-600 dark:text-emerald-400 rounded-xl shadow-lg border border-emerald-100 dark:border-slate-700 hover:bg-emerald-50 dark:hover:bg-slate-700 transition-all active:scale-95"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Overlay d'assombrissement pour mobile */}
            {isOpen && (
                <div 
                    className="md:hidden fixed inset-0 bg-emerald-900/40 backdrop-blur-sm z-40 transition-opacity"
                    onClick={toggleSidebar}
                />
            )}

            {/* Barre latérale Principale (Drawer sur mobile, Sticky sur Desktop) */}
            <div className={`
                w-72 md:w-64 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-2xl border-r border-emerald-100 dark:border-slate-800 flex flex-col justify-between 
                fixed md:sticky top-0 h-[100dvh] z-50 
                transform transition-all duration-300 ease-in-out
                ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}>
                <div className="overflow-y-auto">
                    {/* En-tête du Menu / Logo */}
                    <div className="p-6 border-b border-emerald-50 dark:border-slate-800 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg">
                                <Droplet className="text-white" size={24} />
                            </div>
                            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-600">
                                IrriClim
                            </span>
                        </div>
                        <ThemeToggle />
                    </div>

                    {/* Liens Principaux */}
                    <div className="p-4 space-y-2">
                        <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Menu Principal</p>

                        <Link to="/accueil" onClick={closeSidebarMobile} className={baseLinkClass + (isActive('/accueil') ? activeLinkClass : inactiveLinkClass)}>
                            <Grid size={20} /> Accueil
                        </Link>

                        <Link to="/cultures" onClick={closeSidebarMobile} className={baseLinkClass + (isActive('/cultures') ? activeLinkClass : inactiveLinkClass)}>
                            <Layers size={20} /> Service Cultures
                        </Link>

                        <Link to="/parcelles" onClick={closeSidebarMobile} className={baseLinkClass + (isActive('/parcelles') ? activeLinkClass : inactiveLinkClass)}>
                            <MapPin size={20} /> Service Parcelles
                        </Link>

                        <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mt-6 mb-2">Autres Services</p>

                        <Link to="/meteo" onClick={closeSidebarMobile} className={baseLinkClass + (isActive('/meteo') ? activeLinkClass : inactiveLinkClass)}>
                            <Sun size={20} /> Météo & Climat
                        </Link>

                        <Link to="/planification" onClick={closeSidebarMobile} className={baseLinkClass + (isActive('/planification') ? activeLinkClass : inactiveLinkClass)}>
                            <Activity size={20} /> Planification Eau
                        </Link>

                        <Link to="/planification/historique" onClick={closeSidebarMobile} className={baseLinkClass + (isActive('/planification/historique') ? activeLinkClass : inactiveLinkClass)}>
                            <History size={20} /> Historique Prédictions
                        </Link>
                    </div>
                </div>

                {/* Bas du Menu / Compte */}
                <div className="p-4 border-t border-emerald-50 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                    <Link to="/compte" onClick={closeSidebarMobile}>
                        <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-200 hover:text-emerald-700 dark:hover:text-emerald-400 rounded-xl transition-all font-bold border-2 border-gray-100 dark:border-slate-700 hover:border-emerald-200 dark:hover:border-slate-600">
                            <AlertCircle size={18} /> Mon Compte
                        </button>
                    </Link>
                    <button 
                        onClick={() => {
                            authService.removeToken();
                            window.location.href = '/login';
                        }} 
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-50 dark:bg-red-900/20 hover:bg-red-500 dark:hover:bg-red-500/80 text-red-600 dark:text-red-400 hover:text-white dark:hover:text-white rounded-xl transition-all font-bold border-2 border-red-100 dark:border-red-900/30 hover:border-red-600 dark:hover:border-red-500/80"
                    >
                        <LogOut size={18} /> Déconnexion
                    </button>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
