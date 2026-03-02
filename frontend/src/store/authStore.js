// frontend/src/store/authStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authAPI } from '../services/api';

const useAuthStore = create(
  persist(
    (set, get) => ({
      // ─────────────────────────────────────────────────────────
      // État
      // ─────────────────────────────────────────────────────────
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // ─────────────────────────────────────────────────────────
      // Actions
      // ─────────────────────────────────────────────────────────

      // Connexion
      login: async (email, password) => {
        set({ isLoading: true, error: null });

        try {
          const response = await authAPI.login({ email, password });
          const { user, tokens } = response.data;

          // Stocker les tokens dans localStorage
          localStorage.setItem('access_token', tokens.access);
          localStorage.setItem('refresh_token', tokens.refresh);

          set({
            user,
            accessToken: tokens.access,
            refreshToken: tokens.refresh,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });

          return { success: true };
        } catch (error) {
          const errorMessage =
            error.response?.data?.error || 'Erreur de connexion';

          set({
            isLoading: false,
            error: errorMessage,
          });

          return { success: false, error: errorMessage };
        }
      },

      // Inscription
      register: async (userData) => {
        set({ isLoading: true, error: null });

        try {
          const response = await authAPI.register(userData);
          const { user, tokens } = response.data;

          // Stocker les tokens
          localStorage.setItem('access_token', tokens.access);
          localStorage.setItem('refresh_token', tokens.refresh);

          set({
            user,
            accessToken: tokens.access,
            refreshToken: tokens.refresh,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });

          return { success: true };
        } catch (error) {
          const errorMessage =
            error.response?.data || 'Erreur lors de l\'inscription';

          set({
            isLoading: false,
            error: errorMessage,
          });

          return { success: false, error: errorMessage };
        }
      },

      // Récupérer le profil utilisateur
      fetchProfile: async () => {
        set({ isLoading: true });

        try {
          const response = await authAPI.getProfile();
          set({
            user: response.data,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({
            isLoading: false,
            error: 'Impossible de charger le profil',
          });
          // Si échec, déconnecter
          get().logout();
        }
      },

      // Déconnexion
      logout: async () => {
        const { refreshToken } = get();

        try {
          if (refreshToken) {
            await authAPI.logout(refreshToken);
          }
        } catch (error) {
          console.error('Erreur lors de la déconnexion:', error);
        } finally {
          // Nettoyer le state et localStorage
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');

          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
            error: null,
          });
        }
      },

      // Réinitialiser l'erreur
      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage', // Nom du storage dans localStorage
      partialize: (state) => ({
        // Ne persister que certaines données
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useAuthStore;