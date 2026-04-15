// ═══════════════════════════════════════════════
// IrriClim — Service API Authentification
// Backend : http://localhost:8083/api (auth-service)
// ═══════════════════════════════════════════════

const API_BASE_URL = 'http://localhost:8000/api/auth';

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

// ── Helper générique pour injecter le token JWT dans n'importe quel appel API ──
export const fetchWithAuth = async (url, options = {}) => {
  const token = localStorage.getItem('token');
  
  // Si pas de token, on redirige ou on jette l'erreur
  const headers = { 
    'Content-Type': 'application/json',
    ...options.headers 
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, { ...options, headers });
  
  // Si 401, le token est probablement expiré
  if (response.status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/login';
    throw new Error('Session expirée, veuillez vous reconnecter.');
  }

  if (response.status === 204) {
    return null; // ou { success: true }
  }

  if (!response.ok) {
     const errorText = await response.text();
     console.error('❌ API Error:', errorText);
     throw new Error(`Erreur ${response.status}: ${errorText || 'Erreur lors de la requête'}`);
  }

  return response.json();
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
