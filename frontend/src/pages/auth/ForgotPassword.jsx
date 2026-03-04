// frontend/src/pages/auth/ForgotPassword.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';
import AuthLayout from '../../components/layout/AuthLayout';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error('Veuillez saisir votre email');
      return;
    }

    setLoading(true);
    try {
      await axios.post('http://127.0.0.1:8000/api/auth/forgot-password/', {
        email,
      });

      setSent(true);
      toast.success('📧 Email envoyé ! Vérifiez votre boîte de réception.');
    } catch (error) {
      toast.error('Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <AuthLayout title="Email envoyé" subtitle="">
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Email de réinitialisation envoyé
          </h3>
          <p className="text-gray-600 mb-6">
            Si un compte existe avec cet email, vous recevrez un lien de réinitialisation.
          </p>
          <Link to="/login">
            <Button>Retour à la connexion</Button>
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Mot de passe oublié"
      subtitle="Entrez votre email pour recevoir un lien de réinitialisation"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Adresse email"
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="vous@exemple.com"
          required
        />

        <Button type="submit" loading={loading} fullWidth>
          Envoyer le lien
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

export default ForgotPassword;