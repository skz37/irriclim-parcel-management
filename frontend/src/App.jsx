import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import DashboardLayout from './components/DashboardLayout';
import LandingPage from './pages/LandingPage';
import ParcelPage from './services/parcel-ui/ParcelPage';
import CulturePage from './services/culture-ui/CulturePage';
import AccueilPage from './services/accueil-ui/AccueilPage';
import MeteoPage from './services/meteo-ui/MeteoPage';
import PlanningPage from './services/planning-ui/PlanningPage';
import PlanningHistoryPage from './services/planning-ui/PlanningHistoryPage';
import AuthPage from './services/auth-ui/AuthPage';
import ProtectedRoute from './components/ProtectedRoute';
import ComptePage from './services/compte-ui/ComptePage';

const App = () => {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          {/* Pages publiques */}
          <Route path="/" element={<LandingPage />} />

          {/* Routes Auth (pages plein écran, sans sidebar) */}
          <Route path="/login" element={<AuthPage />} />
          <Route path="/register" element={<AuthPage />} />
          <Route path="/verify-pin" element={<AuthPage />} />
          <Route path="/forgot-password" element={<AuthPage />} />
          <Route path="/reset-password" element={<AuthPage />} />

          {/* Dashboard Routes (avec sidebar et protection) */}
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/accueil" element={<AccueilPage />} />
              <Route path="/parcelles" element={<ParcelPage />} />
              <Route path="/cultures" element={<CulturePage />} />
              <Route path="/meteo" element={<MeteoPage />} />
              <Route path="/planification" element={<PlanningPage />} />
              <Route path="/planification/historique" element={<PlanningHistoryPage />} />
              <Route path="/compte" element={<ComptePage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
