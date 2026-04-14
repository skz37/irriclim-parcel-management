import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import LandingPage from './pages/LandingPage';
import ParcelPage from './services/parcel-ui/ParcelPage';
import CulturePage from './services/culture-ui/CulturePage';
import AccueilPage from './services/accueil-ui/AccueilPage';
import AuthPage from './services/auth-ui/AuthPage';

// Placeholder pour les autres services non encore migrés
const Placeholder = ({ title }) => (
  <div className="flex-1 p-8 h-screen overflow-y-auto bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
    <div className="max-w-7xl mx-auto flex items-center justify-center h-full">
      <div className="bg-white/80 backdrop-blur-xl p-10 rounded-2xl shadow-xl border border-white/20 text-center">
        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-600 mb-4">{title}</h1>
        <p className="text-gray-600 text-lg">En cours d'intégration dans l'interface unifiée.</p>
      </div>
    </div>
  </div>
);

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Pages publiques */}
        <Route path="/" element={<LandingPage />} />

        {/* Routes Auth (pages plein écran, sans sidebar) */}
        <Route path="/compte" element={<AuthPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/register" element={<AuthPage />} />
        <Route path="/verify-pin" element={<AuthPage />} />
        <Route path="/forgot-password" element={<AuthPage />} />
        <Route path="/reset-password" element={<AuthPage />} />

        {/* Dashboard Routes (avec sidebar) */}
        <Route element={<DashboardLayout />}>
          <Route path="/accueil" element={<AccueilPage />} />
          <Route path="/parcelles" element={<ParcelPage />} />
          <Route path="/cultures" element={<CulturePage />} />
          <Route path="/meteo" element={<Placeholder title="Météo & Climat (AI Dashboard)" />} />
          <Route path="/planification" element={<Placeholder title="Planification Eau" />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
