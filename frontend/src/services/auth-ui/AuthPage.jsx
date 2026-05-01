import React, { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { Droplets, ArrowLeft } from 'lucide-react';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import VerifyPinForm from './components/VerifyPinForm';
import ForgotPasswordForm from './components/ForgotPasswordForm';
import ResetPasswordForm from './components/ResetPasswordForm';

const VIEWS = {
  login: 'login',
  register: 'register',
  verifyPin: 'verifyPin',
  forgotPassword: 'forgotPassword',
  resetPassword: 'resetPassword',
};

const VIEW_TITLES = {
  [VIEWS.login]: 'Connexion',
  [VIEWS.register]: 'Inscription',
  [VIEWS.verifyPin]: 'Vérification PIN',
  [VIEWS.forgotPassword]: 'Mot de passe oublié',
  [VIEWS.resetPassword]: 'Réinitialisation',
};

const AuthPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Déterminer la vue initiale depuis l'URL
  const getInitialView = () => {
    const path = window.location.pathname;
    if (path.includes('verify-pin')) return VIEWS.verifyPin;
    if (path.includes('reset-password')) return VIEWS.resetPassword;
    if (path.includes('register')) return VIEWS.register;
    if (path.includes('forgot-password')) return VIEWS.forgotPassword;
    return VIEWS.login;
  };

  const [view, setView] = useState(getInitialView);

  // État transitoire entre register → verifyPin
  const [verifyPinEmail, setVerifyPinEmail] = useState(searchParams.get('email') || '');
  const [verifyPinMessage, setVerifyPinMessage] = useState('');

  // Token pour reset-password depuis l'URL
  const resetToken = searchParams.get('token') || '';

  const switchView = (nextView) => {
    setView(nextView);
  };

  const handleLoginSuccess = () => {
    navigate('/accueil');
  };

  const handleRegistered = (email, message) => {
    setVerifyPinEmail(email);
    setVerifyPinMessage(message);
    setView(VIEWS.verifyPin);
  };

  // Sélection du formulaire actif
  const renderForm = () => {
    switch (view) {
      case VIEWS.login:
        return <LoginForm onSwitchView={switchView} onLoginSuccess={handleLoginSuccess} />;
      case VIEWS.register:
        return <RegisterForm onSwitchView={switchView} onRegistered={handleRegistered} />;
      case VIEWS.verifyPin:
        return <VerifyPinForm email={verifyPinEmail} successMessage={verifyPinMessage} onSwitchView={switchView} />;
      case VIEWS.forgotPassword:
        return <ForgotPasswordForm onSwitchView={switchView} />;
      case VIEWS.resetPassword:
        return <ResetPasswordForm token={resetToken} onSwitchView={switchView} />;
      default:
        return <LoginForm onSwitchView={switchView} onLoginSuccess={handleLoginSuccess} />;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-200">
      {/* Background décoratif */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-400/30 to-teal-400/30 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-br from-teal-400/30 to-cyan-400/30 rounded-full blur-3xl animate-pulse-slow-delayed" />
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Carte principale */}
          <div className="bg-white dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-slate-700 overflow-hidden">
            {/* En-tête gradient */}
            <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 p-8 relative">
              <Link to="/" className="absolute top-4 left-4 text-white/90 hover:text-white transition-colors flex items-center gap-1.5 text-sm font-medium bg-white dark:bg-slate-800/10 hover:bg-white dark:bg-slate-800/20 px-3 py-1.5 rounded-full shadow-sm">
                <ArrowLeft size={16} /> Accueil
              </Link>
              <div className="flex items-center justify-center gap-4 mb-2 mt-4">
                <div className="bg-white dark:bg-slate-800/20 backdrop-blur-sm p-3 rounded-xl">
                  <Droplets className="text-white" size={32} />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">{VIEW_TITLES[view]}</h1>
                  <p className="text-white/80 text-sm">IrriClim — Agriculture Intelligente</p>
                </div>
              </div>
            </div>

            {/* Contenu du formulaire */}
            <div className="p-8">
              {renderForm()}
            </div>
          </div>
        </div>
      </div>

      {/* Animations CSS */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.05); }
        }
        @keyframes pulse-slow-delayed {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.08); }
        }
        .animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }
        .animate-pulse-slow-delayed { animation: pulse-slow-delayed 9s ease-in-out infinite 2s; }
      `}</style>
    </div>
  );
};

export default AuthPage;
