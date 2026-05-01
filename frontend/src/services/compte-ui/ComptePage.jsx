import React, { useState, useEffect } from 'react';
import { authService } from '../auth-ui/api';
import { User, Mail, Lock, Shield, UserCheck, Calendar, RefreshCcw, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

const ComptePage = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    // Password change state
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passLoading, setPassLoading] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            const data = await authService.getProfile();
            setProfile(data.user);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        if (newPassword !== confirmPassword) {
            setError('Le nouveau mot de passe et la confirmation ne correspondent pas.');
            return;
        }

        try {
            setPassLoading(true);
            await authService.changePassword(oldPassword, newPassword);
            setSuccess('Mot de passe mis à jour avec succès.');
            setOldPassword('');
            setNewPassword('');
            setConfirmPassword('');
        } catch (err) {
            setError(err.message);
        } finally {
            setPassLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <Loader2 className="animate-spin text-emerald-600 mb-4" size={48} />
                <p className="text-gray-500 dark:text-gray-400 font-medium italic">Chargement de votre profil...</p>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
            {/* Header / Titre */}
            <div>
                <h1 className="text-3xl font-black text-gray-800 dark:text-gray-100">Mon Compte</h1>
                <p className="text-gray-500 dark:text-gray-400">Gérez vos informations personnelles et la sécurité de votre accès.</p>
            </div>

            {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl flex items-center gap-3 animate-in slide-in-from-top-4 duration-300">
                    <AlertCircle className="text-red-500 shrink-0" size={20} />
                    <p className="text-red-700 font-medium">{error}</p>
                </div>
            )}

            {success && (
                <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-xl flex items-center gap-3 animate-in slide-in-from-top-4 duration-300">
                    <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                    <p className="text-emerald-700 font-medium">{success}</p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Colonne de gauche : Profil Snapshot */}
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-emerald-900/5 border border-emerald-50 overflow-hidden">
                        <div className="h-24 bg-gradient-to-r from-emerald-500 to-teal-600 w-full relative">
                            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
                                <div className="w-20 h-20 rounded-2xl bg-white dark:bg-slate-800 p-1 shadow-lg">
                                    <div className="w-full h-full rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                                        <User size={40} />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="pt-12 pb-6 px-6 text-center">
                            <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">{profile?.firstName} {profile?.lastName}</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{profile?.email}</p>
                            <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-black uppercase tracking-widest rounded-full border border-emerald-200">
                                {profile?.status || 'Utilisateur'}
                            </span>
                        </div>
                        <div className="bg-gray-50 dark:bg-slate-700/50 border-t border-emerald-50 p-6 space-y-4">
                            <div className="flex items-center gap-3 text-sm">
                                <Calendar className="text-gray-400" size={16} />
                                <span className="text-gray-600 dark:text-gray-300">Inscrit le {new Date(profile?.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <Shield className="text-emerald-500" size={16} />
                                <span className="text-gray-600 dark:text-gray-300">Identification par Token sécurisée</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-emerald-600 rounded-3xl p-6 text-white shadow-lg shadow-emerald-600/20 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 -translate-y-4 translate-x-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                            <Droplet size={120} fill="white" />
                        </div>
                        <h3 className="font-bold mb-2">Support Technique</h3>
                        <p className="text-emerald-100 text-sm mb-4">Besoin d'aide pour gérer vos accès ou vos données ?</p>
                        <button className="w-full py-2 bg-white dark:bg-slate-800/20 hover:bg-white dark:bg-slate-800/30 backdrop-blur-md rounded-xl text-sm font-bold transition-all">
                            Contacter le support
                        </button>
                    </div>
                </div>

                {/* Colonne de droite : Détails & Sécurité */}
                <div className="md:col-span-2 space-y-8">
                    {/* Détails Personnels */}
                    <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-emerald-900/5 border border-emerald-50 p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                <UserCheck size={20} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Détails de l'utilisateur</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-400 uppercase">Prénom</label>
                                <div className="p-3 bg-gray-50 dark:bg-slate-700 border border-gray-100 dark:border-slate-700 rounded-xl font-semibold text-gray-700 dark:text-gray-200">
                                    {profile?.firstName}
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-400 uppercase">Nom</label>
                                <div className="p-3 bg-gray-50 dark:bg-slate-700 border border-gray-100 dark:border-slate-700 rounded-xl font-semibold text-gray-700 dark:text-gray-200">
                                    {profile?.lastName}
                                </div>
                            </div>
                            <div className="sm:col-span-2 space-y-1">
                                <label className="text-xs font-bold text-gray-400 uppercase">Adresse Email</label>
                                <div className="p-3 bg-gray-50 dark:bg-slate-700 border border-gray-100 dark:border-slate-700 rounded-xl flex items-center gap-2 font-semibold text-gray-700 dark:text-gray-200">
                                    <Mail size={16} className="text-gray-400" />
                                    {profile?.email}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Modification du mot de passe */}
                    <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-emerald-900/5 border border-emerald-50 p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                                <Lock size={20} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Changer de mot de passe</h3>
                        </div>

                        <form onSubmit={handlePasswordChange} className="space-y-6">
                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <label className="text-sm font-bold text-gray-600 dark:text-gray-300">Ancien mot de passe</label>
                                    <input 
                                        type="password"
                                        required
                                        value={oldPassword}
                                        onChange={(e) => setOldPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full p-4 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                                    />
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-gray-600 dark:text-gray-300">Nouveau mot de passe</label>
                                        <input 
                                            type="password"
                                            required
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full p-4 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-gray-600 dark:text-gray-300">Confirmation</label>
                                        <input 
                                            type="password"
                                            required
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full p-4 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button 
                                type="submit"
                                disabled={passLoading}
                                className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white rounded-2xl font-black shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 transition-all active:scale-95"
                            >
                                {passLoading ? (
                                    <RefreshCcw className="animate-spin" size={20} />
                                ) : (
                                    <Shield size={20} />
                                )}
                                Mettre à jour le mot de passe
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Icon simple mock for the green card
const Droplet = ({ size, fill, className }) => (
    <svg 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill={fill || "none"} 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
    </svg>
);

export default ComptePage;
