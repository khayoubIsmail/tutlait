// frontend/src/pages/auth/Login.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import useAuthStore from '../../store/authStore';

const Login = () => {
  const navigate = useNavigate();
  const { login, isLoading, error: authError, clearError } = useAuthStore();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Effacer les erreurs
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    clearError();
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email invalide';
    }

    if (!formData.password) {
      newErrors.password = 'Le mot de passe est requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const result = await login(formData.email, formData.password);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setErrors({ general: result.error });
    }
  };

  return (
    <AuthLayout
      title="Se connecter"
      subtitle="Accédez à votre compte pour continuer l'annotation"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Erreur générale */}
        {(errors.general || authError) && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {errors.general || authError}
          </div>
        )}

        {/* Email */}
        <Input
          label="Adresse email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="vous@exemple.com"
          required
          error={errors.email}
        />

        {/* Mot de passe */}
        <Input
          label="Mot de passe"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Votre mot de passe"
          required
          error={errors.password}
        />

        {/* Bouton de soumission */}
        <Button type="submit" loading={isLoading}>
          Se connecter
        </Button>

        {/* Bouton de recuperation de mot de passe */}
        <div className="text-center">
          <Link
            to="/forgot-password"
            className="text-sm text-accent hover:text-accent-hover transition-colors"
          >
            Mot de passe oublié ?
          </Link>
        </div>

        {/* Lien vers inscription */}
        <p className="text-center text-gray-600">
          Vous n'avez pas de compte ?{' '}
          <Link
            to="/register"
            className="text-accent hover:text-accent-hover font-medium transition-colors"
          >
            Créer un compte
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;