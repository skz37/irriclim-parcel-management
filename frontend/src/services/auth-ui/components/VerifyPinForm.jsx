import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import InputField from '../../../components/ui/InputField';
import Alert from '../../../components/ui/Alert';
import { authService } from '../api';
import { validateVerifyPin, parseBackendErrors } from '../validators';

const VerifyPinForm = ({ email: initialEmail = '', successMessage: initialMsg = '', onSwitchView }) => {
  const [form, setForm] = useState({ email: initialEmail, pin: '' });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState(initialMsg);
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

    const validationErrors = validateVerifyPin(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    try {
      const data = await authService.verifyPin(form.email, form.pin);
      setSuccessMessage(data.message || 'Compte vérifié ! Vous pouvez vous connecter.');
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

      <InputField
        id="verify-email"
        label="Email"
        type="email"
        value={form.email}
        onChange={(e) => setField('email', e.target.value)}
        placeholder="votre@email.com"
        icon={Mail}
        error={errors.email}
      />

      <InputField
        id="verify-pin"
        label="Code PIN (6 chiffres)"
        value={form.pin}
        onChange={(e) => setField('pin', e.target.value.replace(/\D/g, ''))}
        placeholder="000000"
        maxLength={6}
        error={errors.pin}
        className="tracking-[0.35em] text-center text-lg"
      />

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all disabled:opacity-50"
      >
        {isLoading ? 'Vérification...' : 'Valider le PIN'}
      </button>

      <div className="text-center text-sm text-gray-600 dark:text-gray-300 pt-2">
        <p>
          Mauvais email ?{' '}
          <button type="button" onClick={() => onSwitchView('register')} className="text-emerald-600 font-semibold hover:underline">
            Retour inscription
          </button>
        </p>
      </div>
    </form>
  );
};

export default VerifyPinForm;
