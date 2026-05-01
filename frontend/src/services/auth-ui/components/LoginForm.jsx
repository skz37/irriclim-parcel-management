import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import InputField from '../../../components/ui/InputField';
import PasswordInput from '../../../components/ui/PasswordInput';
import Alert from '../../../components/ui/Alert';
import { authService } from '../api';
import { validateLogin, parseBackendErrors } from '../validators';

const LoginForm = ({ onSwitchView, onLoginSuccess }) => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const setField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrors({});

    const validationErrors = validateLogin(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    try {
      const data = await authService.login(form.email, form.password);
      if (data.token) {
        authService.saveToken(data.token);
        setSuccessMessage('Connexion réussie ! Redirection...');
        // Callback vers App pour mettre à jour l'état global
        setTimeout(() => onLoginSuccess?.(data.token), 800);
      }
    } catch (error) {
      setErrors(parseBackendErrors(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Alert type="success" message={successMessage} />
      <Alert type="error" message={errors.server} />

      <InputField
        id="login-email"
        label="Email"
        type="email"
        value={form.email}
        onChange={(e) => setField('email', e.target.value)}
        placeholder="votre@email.com"
        icon={Mail}
        error={errors.email}
      />

      <PasswordInput
        id="login-password"
        label="Mot de passe"
        value={form.password}
        onChange={(e) => setField('password', e.target.value)}
        error={errors.password}
      />

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all disabled:opacity-50"
      >
        {isLoading ? 'Connexion...' : 'Se connecter'}
      </button>

      <div className="text-center text-sm text-gray-600 dark:text-gray-300 space-y-2 pt-2">
        <p>
          Pas encore de compte ?{' '}
          <button type="button" onClick={() => onSwitchView('register')} className="text-emerald-600 font-semibold hover:underline">
            Inscription
          </button>
        </p>
        <p>
          <button type="button" onClick={() => onSwitchView('forgotPassword')} className="text-emerald-600 font-semibold hover:underline">
            Mot de passe oublié ?
          </button>
        </p>
      </div>
    </form>
  );
};

export default LoginForm;
