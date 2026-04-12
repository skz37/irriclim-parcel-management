import React, { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';

/**
 * Input mot de passe avec toggle afficher/masquer.
 * Extrait en composant réutilisable pour éviter la duplication.
 */
const PasswordInput = ({
  label,
  value,
  onChange,
  placeholder = '••••••••',
  error,
  id,
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-sm font-semibold text-gray-700">
          {label}
        </label>
      )}
      <div className="relative">
        <Lock
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={20}
        />
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`
            w-full pl-12 pr-12 py-3.5 border-2 rounded-xl border-gray-200
            focus:border-emerald-500 focus:outline-none transition-colors
            ${error ? 'border-red-300 focus:border-red-500' : ''}
          `}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          tabIndex={-1}
        >
          {visible ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default PasswordInput;
