// frontend/src/hooks/useAnnotations.js
import { useState, useEffect } from 'react';
import { annotationAPI, statsAPI } from '../services/api';

const useAnnotations = () => {
  const [stats, setStats] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [statsRes, leaderboardRes] = await Promise.all([
        statsAPI.getMyStats(),
        statsAPI.getLeaderboard(),
      ]);

      setStats(statsRes.data);
      setLeaderboard(leaderboardRes.data.leaderboard);
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  const updateAnnotation = async (id, data) => {
    try {
      await annotationAPI.updateAnnotation(id, data);
      await fetchData(); // Recharger les données
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data };
    }
  };

  const deleteAnnotation = async (id) => {
    try {
      await annotationAPI.deleteAnnotation(id);
      await fetchData(); // Recharger les données
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data };
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ NOUVELLE FONCTION : Demander la suppression
  const requestDeletion = async (annotationId, reason, details) => {
    try {
      await annotationAPI.requestDeletion(annotationId, { reason, details });
      
      // Pas de refresh car l'annotation n'est pas supprimée
      // L'utilisateur la voit toujours jusqu'à validation admin
      
      return { success: true };
    } catch (err) {
      return { 
        success: false, 
        error: err.response?.data?.error || 'Erreur lors de la demande'
      };
    }
  };

  return {
    stats,
    leaderboard,
    loading,
    error,
    requestDeletion,
    updateAnnotation,
    deleteAnnotation,
    refresh: fetchData,
  };
};

export default useAnnotations;