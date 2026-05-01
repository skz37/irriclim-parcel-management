import React, { useState } from 'react';
import PasswordInput from '../../../components/ui/PasswordInput';
import Alert from '../../../components/ui/Alert';
import { authService } from '../api';
import { validateResetPassword, parseBackendErrors } from '../validators';

const ResetPasswordForm = ({ token: initialToken = '', onSwitchView }) => {
  const [form, setForm] = useState({
    token: initialToken,
    newPassword: '',
    confirmPassword: '',
  });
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
    setErrors({});
    setSuccessMessage('');

    const validationErrors = validateResetPassword(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    try {
      const data = await authService.resetPassword(
        form.token,
        form.newPassword,
        form.confirmPassword
      );
      setSuccessMessage(data.message || 'Mot de passe réinitialisé avec succès.');
      setTimeout(() => onSwitchView('login'), 1500);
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

      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
        Utilisez uniquement le lien du <strong>dernier</strong> e-mail reçu : chaque nouvelle demande
        invalide les liens précédents. Le lien expire après 1 heure.
      </p>

      {errors.token && <Alert type="error" message={errors.token} />}

      <PasswordInput
        id="reset-newPassword"
        label="Nouveau mot de passe"
        value={form.newPassword}
        onChange={(e) => setField('newPassword', e.target.value)}
        error={errors.newPassword}
      />

      <PasswordInput
        id="reset-confirmPassword"
        label="Confirmer le nouveau mot de passe"
        value={form.confirmPassword}
        onChange={(e) => setField('confirmPassword', e.target.value)}
        error={errors.confirmPassword}
      />

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all disabled:opacity-50"
      >
        {isLoading ? 'Réinitialisation...' : 'Réinitialiser'}
      </button>

      <div className="text-center text-sm text-gray-600 dark:text-gray-300 pt-2">
        <button type="button" onClick={() => onSwitchView('login')} className="text-emerald-600 font-semibold hover:underline">
          Retour connexion
        </button>
      </div>
    </form>
  );
};

export default ResetPasswordForm;
