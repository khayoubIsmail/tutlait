// frontend/src/components/dashboard/EditAnnotationModal.jsx
import React, { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import Button from '../common/Button';
import Input from '../common/Input';

const EditAnnotationModal = ({ isOpen, onClose, annotation, onSave }) => {
  const [formData, setFormData] = useState({
    annotated_text: '',
    time_spent: 0,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (annotation) {
      setFormData({
        annotated_text: annotation.annotated_text || '',
        time_spent: annotation.time_spent || 0,
      });
    }
  }, [annotation]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSave(annotation.id, formData);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">Modifier l'annotation</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Texte annoté"
            name="annotated_text"
            value={formData.annotated_text}
            onChange={(e) => setFormData({ ...formData, annotated_text: e.target.value })}
            placeholder="Texte de l'annotation"
          />

          <Input
            label="Temps passé (secondes)"
            type="number"
            name="time_spent"
            value={formData.time_spent}
            onChange={(e) => setFormData({ ...formData, time_spent: parseFloat(e.target.value) })}
          />

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              fullWidth
            >
              Annuler
            </Button>
            <Button type="submit" loading={loading} fullWidth>
              Sauvegarder
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditAnnotationModal;