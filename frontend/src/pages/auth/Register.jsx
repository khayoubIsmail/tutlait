// frontend/src/pages/auth/Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthLayout from '../../components/layout/AuthLayout';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Button from '../../components/common/Button';
import useAuthStore from '../../store/authStore';
import { ACCENT_CHOICES, REGIONS_MAROC } from '../../utils/constants';
import TermsModal from '../../components/common/TermsModal';

const Register = () => {
  const navigate = useNavigate();
  const { register, isLoading } = useAuthStore();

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
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);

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
    // ✅ Établissement OPTIONNEL
    if (!formData.accent) newErrors.accent = "L'accent est requis";
    if (!formData.password) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Le mot de passe doit contenir au moins 8 caractères';
    }
    if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = 'Les mots de passe ne correspondent pas';
    }
    if (!termsAccepted) {
      newErrors.terms = 'Vous devez accepter les conditions d\'utilisation';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (!validateForm()) {
      if (!termsAccepted) {
        toast.error('Veuillez accepter les conditions d\'utilisation');
      }
      return;
    }

    const userData = {
      ...formData,
      age: parseInt(formData.age, 10),
      annotation_mode: 'audio_to_text',
    };

    const result = await register(userData);

    if (result.success) {
      // ✅ MESSAGE DE SUCCÈS AVEC TOAST
      toast.success(
        `📧 Un email de vérification a été envoyé à ${formData.email}. Veuillez vérifier votre boîte de réception.`,
        {
          duration: 6000,
          style: {
            maxWidth: '500px',
          },
        }
      );
      
      // Rediriger vers la page de connexion après 2 secondes
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } else {
      // ✅ AFFICHER LES ERREURS SPÉCIFIQUES
      if (typeof result.error === 'object') {
        // Erreurs par champ
        setErrors(result.error);
        
        // Afficher un toast pour chaque erreur
        Object.entries(result.error).forEach(([field, message]) => {
          if (field === 'email' && message.includes('existe')) {
            toast.error('❌ Cet email est déjà utilisé');
          } else if (field === 'password') {
            toast.error(`❌ Mot de passe : ${message}`);
          } else {
            toast.error(`❌ ${message}`);
          }
        });
      } else {
        // Erreur générale
        setErrors({ general: result.error });
        toast.error(`❌ ${result.error}`);
      }
    }
  };

  return (
    <AuthLayout
      title="Créer un compte"
      subtitle="Rejoignez la plateforme pour participer à l'annotation de la parole"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* ✅ RETIRER LE DIV D'ERREUR GÉNÉRALE, UTILISER TOAST */}

        {/* Grille 2 colonnes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

        {/* ✅ Établissement OPTIONNEL */}
        <Input
          label="Établissement"
          type="text"
          name="etablissement"
          value={formData.etablissement}
          onChange={handleChange}
          placeholder="Université, école, entreprise... (optionnel)"
          required={false}
          error={errors.etablissement}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        {/* ✅ CASE À COCHER CONDITIONS */}
        <div className="space-y-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => {
                setTermsAccepted(e.target.checked);
                if (errors.terms) {
                  setErrors((prev) => ({ ...prev, terms: '' }));
                }
              }}
              className="mt-1 w-4 h-4 text-accent border-gray-300 rounded focus:ring-accent"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">
              J'accepte les conditions de collecte et d'utilisation des données.{' '}
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setTermsModalOpen(true);
                }}
                className="text-accent hover:text-accent-hover font-medium underline"
              >
                Lire les conditions
              </button>
            </span>
          </label>
          {errors.terms && (
            <p className="text-sm text-red-600 ml-7">{errors.terms}</p>
          )}
        </div>

        <Button type="submit" loading={isLoading}>
          Créer un compte
        </Button>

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
      <TermsModal
        isOpen={termsModalOpen}
        onClose={() => setTermsModalOpen(false)}
      />
    </AuthLayout>
  );
};

export default Register;