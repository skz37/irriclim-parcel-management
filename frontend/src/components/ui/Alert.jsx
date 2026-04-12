import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

/**
 * Composant alerte réutilisable (succès ou erreur).
 */
const Alert = ({ type = 'error', message }) => {
  if (!message) return null;

  const isSuccess = type === 'success';

  return (
    <div
      className={`
        rounded-xl border px-4 py-3 flex items-start gap-2 text-sm
        ${isSuccess
          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
          : 'border-red-200 bg-red-50 text-red-700'
        }
      `}
    >
      {isSuccess
        ? <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
        : <AlertCircle size={18} className="mt-0.5 shrink-0" />
      }
      <span>{message}</span>
    </div>
  );
};

export default Alert;
