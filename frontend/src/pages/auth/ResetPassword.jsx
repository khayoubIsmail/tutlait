// frontend/src/pages/auth/ResetPassword.jsx
import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';
import AuthLayout from '../../components/layout/AuthLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    password: '',
    confirm_password: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm_password) {
      toast.error('Les mots de passe ne correspondent pas');
      return;
    }

    if (formData.password.length < 8) {
      toast.error('Le mot de passe doit contenir au moins 8 caractères');
      return;
    }

    setLoading(true);
    try {
      await axios.post(
        `http://127.0.0.1:8000/api/auth/reset-password/${token}/`,
        formData
      );

      toast.success('✅ Mot de passe réinitialisé avec succès !');
      
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Erreur lors de la réinitialisation';
      toast.error(`❌ ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Nouveau mot de passe"
      subtitle="Choisissez un nouveau mot de passe sécurisé"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Nouveau mot de passe"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Au moins 8 caractères"
          required
        />

        <Input
          label="Confirmer le mot de passe"
          type="password"
          name="confirm_password"
          value={formData.confirm_password}
          onChange={handleChange}
          placeholder="Confirmer le mot de passe"
          required
        />

        <Button type="submit" loading={loading} fullWidth>
          Réinitialiser le mot de passe
        </Button>

        <p className="text-center text-gray-600">
          <Link
            to="/login"
            className="text-accent hover:text-accent-hover font-medium transition-colors"
          >
            ← Retour à la connexion
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default ResetPassword;