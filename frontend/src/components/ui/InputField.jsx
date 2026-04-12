import React from 'react';

/**
 * Composant Input réutilisable avec icône et gestion d'erreur.
 * Pattern cohérent pour tous les formulaires IrriClim.
 */
const InputField = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  icon: Icon,
  error,
  maxLength,
  className = '',
  disabled = false,
  id,
}) => (
  <div className="space-y-1.5">
    {label && (
      <label htmlFor={id} className="block text-sm font-semibold text-gray-700">
        {label}
      </label>
    )}
    <div className="relative">
      {Icon && (
        <Icon
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={20}
        />
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        disabled={disabled}
        className={`
          w-full py-3.5 border-2 rounded-xl border-gray-200
          focus:border-emerald-500 focus:outline-none
          transition-colors disabled:opacity-50 disabled:cursor-not-allowed
          ${Icon ? 'pl-12 pr-4' : 'px-4'}
          ${error ? 'border-red-300 focus:border-red-500' : ''}
          ${className}
        `}
      />
    </div>
    {error && <p className="text-sm text-red-500">{error}</p>}
  </div>
);

export default InputField;
