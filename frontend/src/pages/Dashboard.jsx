// frontend/src/pages/Dashboard.jsx
import React, { useState } from 'react';
import { FiBookmark, FiClock } from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import StatsCard from '../components/dashboard/StatsCard';
import LeaderboardTable from '../components/dashboard/LeaderboardTable';
import MyAnnotationsTable from '../components/dashboard/MyAnnotationsTable';
import EditAnnotationModal from '../components/dashboard/EditAnnotationModal';
import DeleteConfirmModal from '../components/dashboard/DeleteConfirmModal';
import useAnnotations from '../hooks/useAnnotations';
import useAuthStore from '../store/authStore';

const Dashboard = () => {
  const { user } = useAuthStore();
  const {
    stats,
    leaderboard,
    loading,
    error,
    updateAnnotation,
    deleteAnnotation,
  } = useAnnotations();

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedAnnotation, setSelectedAnnotation] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const handleEdit = (annotation) => {
    setSelectedAnnotation(annotation);
    setEditModalOpen(true);
  };

  const handleDelete = (annotation) => {
    setSelectedAnnotation(annotation);
    setDeleteModalOpen(true);
  };

  const handleSaveEdit = async (id, data) => {
    setActionLoading(true);
    const result = await updateAnnotation(id, data);
    setActionLoading(false);

    if (result.success) {
      setEditModalOpen(false);
      setSelectedAnnotation(null);
    } else {
      alert('Erreur lors de la mise à jour');
    }
  };

  const handleConfirmDelete = async () => {
    setActionLoading(true);
    const result = await deleteAnnotation(selectedAnnotation.id);
    setActionLoading(false);

    if (result.success) {
      setDeleteModalOpen(false);
      setSelectedAnnotation(null);
    } else {
      alert('Erreur lors de la suppression');
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* Section Statistiques */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Mes statistiques</h2>
        <p className="text-gray-600 mb-6">Votre progression personnelle.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StatsCard
            title="ANNOTATIONS"
            value={stats?.statistics.total_annotations || 0}
            icon={FiBookmark}
            color="blue"
          />
          <StatsCard
            title="DURÉE TOTALE"
            value={`${stats?.statistics.total_time_hours || 0} h ${Math.floor((stats?.statistics.total_time_hours % 1) * 60) || 0} min`}
            icon={FiClock}
            color="green"
          />
        </div>
      </section>

      {/* Section Classement */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Classement</h2>
        <LeaderboardTable
          leaderboard={leaderboard}
          currentUserId={user?.id}
        />
      </section>

      {/* Section Mes Annotations */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Mes annotations</h2>
        <MyAnnotationsTable
          annotations={stats?.annotations || []}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>

      {/* Modals */}
      <EditAnnotationModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        annotation={selectedAnnotation}
        onSave={handleSaveEdit}
      />

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        loading={actionLoading}
      />
    </DashboardLayout>
  );
};

export default Dashboard;