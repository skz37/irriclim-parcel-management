import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import InputField from '../../../components/ui/InputField';
import Alert from '../../../components/ui/Alert';
import { authService } from '../api';
import { validateForgotPassword, parseBackendErrors } from '../validators';

const ForgotPasswordForm = ({ onSwitchView }) => {
  const [form, setForm] = useState({ email: '' });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage('');

    const validationErrors = validateForgotPassword(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    try {
      const data = await authService.forgotPassword(form.email);
      setSuccessMessage(data.message || 'Si un compte existe, un email a été envoyé.');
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

      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
        Entrez votre adresse email. Si un compte existe, vous recevrez un lien de réinitialisation.
      </p>

      <InputField
        id="forgot-email"
        label="Email"
        type="email"
        value={form.email}
        onChange={(e) => {
          setForm({ email: e.target.value });
          setErrors({});
        }}
        placeholder="votre@email.com"
        icon={Mail}
        error={errors.email}
      />

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all disabled:opacity-50"
      >
        {isLoading ? 'Envoi...' : 'Envoyer le lien'}
      </button>

      <div className="text-center text-sm text-gray-600 dark:text-gray-300 pt-2">
        <button type="button" onClick={() => onSwitchView('login')} className="text-emerald-600 font-semibold hover:underline">
          Retour connexion
        </button>
      </div>
    </form>
  );
};

export default ForgotPasswordForm;
