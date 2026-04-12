// ═══════════════════════════════════════════════
// IrriClim — Validation Auth (alignée sur les DTOs backend)
// ═══════════════════════════════════════════════

/**
 * Vérifie la solidité d'un mot de passe.
 * Aligné sur RegisterRequest regex : /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/
 * ⚠️  PAS de caractère spécial requis (cohérence backend).
 */
export const isStrongPassword = (password) =>
  password.length >= 8 &&
  /[A-Z]/.test(password) &&
  /[a-z]/.test(password) &&
  /\d/.test(password);

/**
 * Validation du formulaire de connexion.
 */
export const validateLogin = ({ email, password }) => {
  const errors = {};
  if (!email.trim()) errors.email = 'Email requis.';
  if (!password) errors.password = 'Mot de passe requis.';
  return errors;
};

/**
 * Validation du formulaire d'inscription.
 * Aligné sur RegisterRequest (Assert\NotBlank, Assert\Email, Assert\Regex, Assert\EqualTo).
 */
export const validateRegister = ({ email, password, passwordConfirmation, firstName, lastName }) => {
  const errors = {};
  if (!email.trim()) errors.email = 'Email requis.';
  if (!firstName.trim()) errors.firstName = 'Prénom requis.';
  if (!lastName.trim()) errors.lastName = 'Nom requis.';

  if (!password) {
    errors.password = 'Mot de passe requis.';
  } else if (!isStrongPassword(password)) {
    errors.password = '8+ caractères, une majuscule, une minuscule et un chiffre.';
  }

  if (!passwordConfirmation) {
    errors.passwordConfirmation = 'Confirmation requise.';
  } else if (passwordConfirmation !== password) {
    errors.passwordConfirmation = 'Les mots de passe ne correspondent pas.';
  }

  return errors;
};

/**
 * Validation du formulaire de vérification PIN.
 * Aligné sur VerifyPinRequest (Assert\Regex: /^\d{6}$/).
 */
export const validateVerifyPin = ({ email, pin }) => {
  const errors = {};
  if (!email.trim()) errors.email = 'Email requis.';
  if (!/^\d{6}$/.test(pin)) errors.pin = 'Le code PIN doit contenir 6 chiffres.';
  return errors;
};

/**
 * Validation du formulaire mot de passe oublié.
 * Aligné sur ForgotPasswordRequest (Assert\NotBlank, Assert\Email).
 */
export const validateForgotPassword = ({ email }) => {
  const errors = {};
  if (!email.trim()) errors.email = 'Email requis.';
  return errors;
};

/**
 * Validation du formulaire de réinitialisation.
 * Aligné sur UpdatePasswordRequest (Assert\NotBlank, Assert\Length(min:8), Assert\EqualTo).
 */
export const validateResetPassword = ({ newPassword, confirmPassword, token }) => {
  const errors = {};
  if (!token) errors.token = 'Token de réinitialisation manquant.';

  if (!newPassword) {
    errors.newPassword = 'Nouveau mot de passe requis.';
  } else if (newPassword.length < 8) {
    errors.newPassword = 'Minimum 8 caractères.';
  }

  if (confirmPassword !== newPassword) {
    errors.confirmPassword = 'Les mots de passe ne correspondent pas.';
  }

  return errors;
};

/**
 * Validation du changement de mot de passe (profil connecté).
 */
export const validateChangePassword = ({ currentPassword, newPassword, confirmPassword }) => {
  const errors = {};
  if (!currentPassword) errors.currentPassword = 'Mot de passe actuel requis.';

  if (!newPassword) {
    errors.newPassword = 'Nouveau mot de passe requis.';
  } else if (newPassword.length < 8) {
    errors.newPassword = 'Minimum 8 caractères.';
  }

  if (confirmPassword !== newPassword) {
    errors.confirmPassword = 'Les mots de passe ne correspondent pas.';
  }

  return errors;
};

/**
 * Parse les erreurs backend vers un objet { field: message }.
 * Cohérent avec buildValidationErrorResponse du AuthController.
 */
export const parseBackendErrors = (error) => {
  const payload = error.payload;
  if (!payload) return { server: error.message || 'Erreur serveur.' };

  const errors = {};
  if (Array.isArray(payload.errors)) {
    payload.errors.forEach((item) => {
      if (item.field && item.message) errors[item.field] = item.message;
    });
  }

  if (Object.keys(errors).length === 0) {
    errors.server = payload.message || 'Une erreur est survenue.';
  }

  return errors;
};
