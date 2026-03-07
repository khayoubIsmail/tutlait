// frontend/src/services/api.js
import axios from 'axios';

// Base URL de l'API Django
const API_BASE_URL = 'http://127.0.0.1:8000/api';

// Instance axios configurée
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token JWT automatiquement
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercepteur pour gérer l'expiration du token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Si le token a expiré (401) et qu'on n'a pas déjà tenté de refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const response = await axios.post(`${API_BASE_URL}/auth/refresh/`, {
          refresh: refreshToken,
        });

        const { access } = response.data;
        localStorage.setItem('access_token', access);

        // Réessayer la requête originale avec le nouveau token
        originalRequest.headers.Authorization = `Bearer ${access}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Si le refresh échoue, déconnecter l'utilisateur
        localStorage.clear();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// ═══════════════════════════════════════════════════════════════════
// ENDPOINTS D'AUTHENTIFICATION
// ═══════════════════════════════════════════════════════════════════

export const authAPI = {
  // Inscription
  register: (userData) => api.post('/auth/register/', userData),

  // Connexion
  login: (credentials) => api.post('/auth/login/', credentials),

  // Récupérer le profil utilisateur
  getProfile: () => api.get('/auth/me/'),

  // Mettre à jour le profil
  updateProfile: (data) => api.put('/auth/me/', data),

  // Déconnexion
  logout: (refreshToken) => api.post('/auth/logout/', { refresh: refreshToken }),

  // Changer le mot de passe
  changePassword: (data) => api.post('/auth/change-password/', data),
};

// ═══════════════════════════════════════════════════════════════════
// ENDPOINTS D'ANNOTATION (Phase 4)
// ═══════════════════════════════════════════════════════════════════

export const annotationAPI = {
  // Récupérer une tâche audio
  getAudioTask: () => api.get('/annotations/tasks/audio-to-text/next/'),

  // Récupérer une tâche texte
  getTextTask: () => api.get('/annotations/tasks/text-to-audio/next/'),

  // Créer annotation audio→texte
  createAudioToText: (formData) =>
    api.post('/annotations/audio-to-text/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  // Créer annotation texte→audio
  createTextToAudio: (formData) =>
    api.post('/annotations/text-to-audio/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  // Lister mes annotations
  getMyAnnotations: () => api.get('/annotations/me/'),

  // Voir une annotation
  getAnnotation: (id) => api.get(`/annotations/${id}/`),

  // Modifier une annotation
  updateAnnotation: (id, data) => api.put(`/annotations/${id}/`, data),

  // Supprimer une annotation
  deleteAnnotation: (id) => api.delete(`/annotations/${id}/`),

  // NOUVELLE MÉTHODE requestDeletion
  requestDeletion: (annotationId, data) =>
    api.post(`/annotations/${annotationId}/request-deletion/`, data),
};

// ═══════════════════════════════════════════════════════════════════
// ENDPOINTS DE STATISTIQUES (Phase 4)
// ═══════════════════════════════════════════════════════════════════

export const statsAPI = {
  // Mes statistiques
  getMyStats: () => api.get('/annotations/stats/me/'),

  // Leaderboard
  getLeaderboard: () => api.get('/annotations/stats/leaderboard/'),
};

export default api;