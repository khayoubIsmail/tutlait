// frontend/src/pages/auth/Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Button from '../../components/common/Button';
import useAuthStore from '../../store/authStore';
import { ACCENT_CHOICES, REGIONS_MAROC } from '../../utils/constants';

const Register = () => {
  const navigate = useNavigate();
  const { register, isLoading, error: authError } = useAuthStore();

  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    email: '',
    age: '',
    region: '',
    etablissement: '',
    accent: '',
    password: '',
    confirm_password: '',
    annotation_mode: 'audio_to_text',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Effacer l'erreur du champ modifié
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.prenom.trim()) newErrors.prenom = 'Le prénom est requis';
    if (!formData.nom.trim()) newErrors.nom = 'Le nom est requis';
    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email invalide';
    }
    if (!formData.age || formData.age < 16 || formData.age > 100) {
      newErrors.age = 'Âge invalide (16-100 ans)';
    }
    if (!formData.region) newErrors.region = 'La région est requise';
    // if (!formData.etablissement.trim())
    //   newErrors.etablissement = "L'établissement est requis";
    if (!formData.accent) newErrors.accent = "L'accent est requis";
    if (!formData.password) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Le mot de passe doit contenir au moins 8 caractères';
    }
    if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = 'Les mots de passe ne correspondent pas';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Convertir l'âge en nombre
    const userData = {
      ...formData,
      age: parseInt(formData.age, 10),
    };

    const result = await register(userData);

    if (result.success) {
      navigate('/dashboard');
    } else {
      // Afficher les erreurs du backend
      if (typeof result.error === 'object') {
        setErrors(result.error);
      } else {
        setErrors({ general: result.error });
      }
    }
  };

  return (
    <AuthLayout
      title="Créer un compte"
      subtitle="Rejoignez la plateforme pour participer à l'annotation de la parole"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Erreur générale */}
        {(errors.general || authError) && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {errors.general || authError}
          </div>
        )}

        {/* Grille 2 colonnes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Prénom */}
          <Input
            label="Prénom"
            type="text"
            name="prenom"
            value={formData.prenom}
            onChange={handleChange}
            placeholder="Votre prénom"
            required
            error={errors.prenom}
          />

          {/* Nom */}
          <Input
            label="Nom"
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            placeholder="Votre nom"
            required
            error={errors.nom}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

          {/* Âge */}
          <Input
            label="Âge"
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="25"
            required
            error={errors.age}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Région */}
          <Select
            label="Région"
            name="region"
            value={formData.region}
            onChange={handleChange}
            options={REGIONS_MAROC.map((r) => ({ value: r, label: r }))}
            placeholder="Sélectionner"
            required
            error={errors.region}
          />

          {/* Accent */}
          <Select
            label="Accent"
            name="accent"
            value={formData.accent}
            onChange={handleChange}
            options={ACCENT_CHOICES}
            placeholder="Sélectionner"
            required
            error={errors.accent}
          />
        </div>

        {/* Établissement */}
        <Input
          label="Établissement"
          type="text"
          name="etablissement"
          value={formData.etablissement}
          onChange={handleChange}
          placeholder="Université, école, entreprise..."
          required={false}
          error={errors.etablissement}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Mot de passe */}
          <Input
            label="Mot de passe"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Créer un mot de passe"
            required
            error={errors.password}
          />

          {/* Confirmation mot de passe */}
          <Input
            label="Confirmation du mot de passe"
            type="password"
            name="confirm_password"
            value={formData.confirm_password}
            onChange={handleChange}
            placeholder="Confirmer le mot de passe"
            required
            error={errors.confirm_password}
          />
        </div>

        {/* Bouton de soumission */}
        <Button type="submit" loading={isLoading}>
          Créer un compte
        </Button>

        {/* Lien vers connexion */}
        <p className="text-center text-gray-600">
          Vous avez déjà un compte ?{' '}
          <Link
            to="/login"
            className="text-accent hover:text-accent-hover font-medium transition-colors"
          >
            Se connecter
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;