import React, { useState } from 'react';
import { Mail, User } from 'lucide-react';
import InputField from '../../../components/ui/InputField';
import PasswordInput from '../../../components/ui/PasswordInput';
import Alert from '../../../components/ui/Alert';
import { authService } from '../api';
import { validateRegister, parseBackendErrors } from '../validators';

const RegisterForm = ({ onSwitchView, onRegistered }) => {
  const [form, setForm] = useState({
    email: '',
    password: '',
    passwordConfirmation: '',
    firstName: '',
    lastName: '',
  });
  const [errors, setErrors] = useState({});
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

    const validationErrors = validateRegister(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    try {
      const data = await authService.register(form);
      // Succès → navigate vers verifyPin avec l'email pré-rempli
      onRegistered?.(form.email, data.message || 'Code PIN envoyé par email.');
    } catch (error) {
      setErrors(parseBackendErrors(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Alert type="error" message={errors.server} />

      <InputField
        id="register-email"
        label="Email"
        type="email"
        value={form.email}
        onChange={(e) => setField('email', e.target.value)}
        placeholder="votre@email.com"
        icon={Mail}
        error={errors.email}
      />

      <div className="grid grid-cols-2 gap-3">
        <InputField
          id="register-firstName"
          label="Prénom"
          value={form.firstName}
          onChange={(e) => setField('firstName', e.target.value)}
          placeholder="Youssef"
          icon={User}
          error={errors.firstName}
        />
        <InputField
          id="register-lastName"
          label="Nom"
          value={form.lastName}
          onChange={(e) => setField('lastName', e.target.value)}
          placeholder="Alaoui"
          icon={User}
          error={errors.lastName}
        />
      </div>

      <PasswordInput
        id="register-password"
        label="Mot de passe"
        value={form.password}
        onChange={(e) => setField('password', e.target.value)}
        error={errors.password}
      />

      <PasswordInput
        id="register-passwordConfirmation"
        label="Confirmer le mot de passe"
        value={form.passwordConfirmation}
        onChange={(e) => setField('passwordConfirmation', e.target.value)}
        error={errors.passwordConfirmation}
      />

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all disabled:opacity-50"
      >
        {isLoading ? 'Inscription...' : 'Créer un compte'}
      </button>

      <div className="text-center text-sm text-gray-600 dark:text-gray-300 pt-2">
        <p>
          Déjà inscrit ?{' '}
          <button type="button" onClick={() => onSwitchView('login')} className="text-emerald-600 font-semibold hover:underline">
            Connexion
          </button>
        </p>
      </div>
    </form>
  );
};

export default RegisterForm;
