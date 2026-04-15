import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { authService } from '../services/auth-ui/api';

const ProtectedRoute = () => {
  const isAuthenticated = authService.isAuthenticated();

  if (!isAuthenticated) {
    // Redirige vers la page de connexion si l'utilisateur n'est pas authentifié
    return <Navigate to="/login" replace />;
  }

  // Affiche les routes descendantes si authentifié
  return <Outlet />;
};

export default ProtectedRoute;
