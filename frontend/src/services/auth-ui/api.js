// ═══════════════════════════════════════════════
// IrriClim — Service API Authentification
// Backend : http://localhost:8083/api (auth-service)
// ═══════════════════════════════════════════════

const API_BASE_URL = 'http://localhost:8083/api/auth';

// ── Helper générique pour les appels POST ────────
const postJson = async (path, body) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || 'Une erreur est survenue.');
    error.status = response.status;
    error.payload = data;
    throw error;
  }
  return data;
};

// ── Helper pour les appels authentifiés ───────────
const authenticatedFetch = async (path, options = {}) => {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('Non authentifié.');

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || 'Une erreur est survenue.');
    error.status = response.status;
    error.payload = data;
    throw error;
  }
  return data;
};

// ═══════════════════════════════════════════════
// authService — Cohérent avec parcelService, cultureService
// Champs alignés sur les DTOs du backend Symfony
// ═══════════════════════════════════════════════

export const authService = {

  // POST /api/login
  // security.yaml → username_path: email, password_path: password
  async login(email, password) {
    return postJson('/login', { email, password });
  },

  // POST /api/register
  // RegisterRequest::fromArray → email, password, passwordConfirmation, firstName, lastName
  async register({ email, password, passwordConfirmation, firstName, lastName }) {
    return postJson('/register', {
      email,
      password,
      passwordConfirmation,
      firstName,
      lastName,
    });
  },

  // POST /api/verify-pin
  // VerifyPinRequest → email, pin
  async verifyPin(email, pin) {
    return postJson('/verify-pin', { email, pin });
  },

  // POST /api/forgot-password
  // ForgotPasswordRequest → email
  async forgotPassword(email) {
    return postJson('/forgot-password', { email });
  },

  // POST /api/reset-password
  // UpdatePasswordRequest::fromArray → token, newPassword, confirmPassword
  async resetPassword(token, newPassword, confirmPassword) {
    return postJson('/reset-password', { token, newPassword, confirmPassword });
  },

  // GET /api/me — JWT requis
  async getMe() {
    return authenticatedFetch('/me');
  },

  // PUT /api/change-password — JWT requis
  // UpdatePasswordRequest::fromArray → currentPassword, newPassword, confirmPassword
  async changePassword(currentPassword, newPassword, confirmPassword) {
    return authenticatedFetch('/change-password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
    });
  },

  // ── Gestion du token JWT en localStorage ──────
  saveToken(token) {
    localStorage.setItem('token', token);
  },

  getToken() {
    return localStorage.getItem('token');
  },

  removeToken() {
    localStorage.removeItem('token');
  },

  isAuthenticated() {
    return Boolean(localStorage.getItem('token'));
  },
};
