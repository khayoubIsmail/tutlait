// frontend/src/components/common/TermsModal.jsx
import React from 'react';
import { FiX } from 'react-icons/fi';
import Button from './Button';

const TermsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Consentement à la collecte et à l'utilisation des données
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
          >
            <FiX className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 flex-1">
          <div className="prose dark:prose-invert max-w-none">
            
            {/* Introduction */}
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              En vous inscrivant sur cette plateforme, vous acceptez de collecter, utiliser et 
              partager des enregistrements vocaux pour contribuer à un jeu de données Tamazight marocain 
              open source pour la reconnaissance automatique de la parole (ASR) et soutenir la 
              recherche académique.
            </p>

            {/* Objectif */}
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6 mb-3">
              Objectif de la collecte des données
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              L'équipe collecte des enregistrements vocaux pour construire et améliorer un système 
              de reconnaissance de la parole (ASR) et de traduction automatique, au service de la 
              recherche académique.
            </p>

            {/* Données collectées */}
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6 mb-3">
              Données collectées
            </h3>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2 mb-4">
              <li>
                Enregistrements audio de la voix naturelle du participant, y compris la lecture 
                de textes ou de phrases.
              </li>
              <li>
                Données géographiques , tranche d'âge, région, accent, et 
                autres informations similaires.
              </li>
              <li>
                Autorisation de traiter les enregistrements (nettoyage, découpage, amélioration) 
                pour préparer le jeu de données.
              </li>
            </ul>

            {/* Droits accordés */}
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6 mb-3">
              Droits accordés
            </h3>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2 mb-4">
              <li>
                Droit gratuit et sans restriction d'enregistrer, traiter et utiliser la voix du participant.
              </li>
              <li>
                Partager le jeu de données avec les chercheurs et développeurs, avec attribution.
              </li>
              <li>
                Publier des extraits audio sur des plateformes professionnelles ou académiques 
                (LinkedIn, X/Twitter, YouTube, huggingface) pour promouvoir le projet.
              </li>
            </ul>

            {/* Mise à disposition */}
            {/* <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6 mb-3">
              Mise à disposition des données
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Le jeu de données sera publié sous licence Creative Commons Attribution 4.0 (CC BY 4.0), 
              permettant l'utilisation et le partage avec attribution appropriée.
            </p> */}

            {/* Confidentialité */}
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6 mb-3">
              Confidentialité
            </h3>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2 mb-4">
              <li>
                Les données personnelles du participant ne seront pas publiés 
                sans accord écrit.
              </li>
              <li>
                Les enregistrements seront référencés par un identifiant (ID) anonyme dans le jeu 
                de données.
              </li>
            </ul>

            {/* Participation */}
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6 mb-3">
              Participation et retrait
            </h3>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2 mb-4">
              <li>La participation est 100 % volontaire.</li>
              <li>
                Le participant peut se retirer ou demander la suppression de ses enregistrements 
                avant la publication publique.
              </li>
              <li>
                En cas de publication publique, la suppression peut ne plus être possible en raison 
                de la diffusion ouverte.
              </li>
            </ul>

            {/* Compensation */}
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6 mb-3">
              Compensation
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Aucune compensation financière n'est prévue; la contribution soutient la recherche 
              scientifique.
            </p>

            {/* Footer */}
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                En créant un compte, vous acceptez toutes les conditions ci-dessus.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          <Button onClick={onClose} fullWidth>
            J'accepte
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TermsModal;