// frontend/src/pages/Guide.jsx
import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { 
  FiMic, FiMail, FiVolume2, FiCheckCircle, FiAlertCircle, 
  FiClock, FiAward, FiInfo 
} from 'react-icons/fi';

const Guide = () => {
  const [activeTab, setActiveTab] = useState('enregistrement');

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Guide
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Tout ce que vous devez savoir pour contribuer efficacement
          </p>
        </div>

        {/* Carte principale */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          
          {/* À propos du projet */}
          <div className="p-8 border-b border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <FiInfo className="text-accent" />
              Guide d'annotation
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
              Bonjour, avec l'aide de Dieu, nous cherchons à construire la plus grande base de données vocales de tamazight marocaine de haute qualité, avec un objectif de <strong className="text-accent">100 heures d'enregistrements valides</strong> pour soutenir les systèmes de reconnaissance automatique de la parole (ASR).
            </p>
              {/* ✅ AJOUTER CETTE SECTION */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
                <p className="text-sm font-semibold text-blue-900 dark:text-blue-200 mb-2">
                    📧 Besoin d'aide ou de nous contacter ?
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                    Pour toute question, suggestion ou assistance, n'hésitez pas à nous écrire :
                </p>
                <a
                href="mailto:asrannotation@gmail.com"
                className="inline-flex items-center gap-2 text-accent hover:text-accent-hover font-medium transition-colors"
                >
                <FiMail className="w-4 h-4" />
                    asrannotation@gmail.com
                </a>
            </div>

            {/* Lien WhatsApp */}
            {/* <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <strong>Rejoindre l'initiative :</strong>
              </p>
              <a
                href="https://chat.whatsapp.com/votre-lien"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 dark:text-green-400 hover:underline inline-flex items-center gap-2 mt-2"
              >
                Rejoindre la communauté des participants (WhatsApp)
              </a>
            </div> */}

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className="text-sm text-blue-900 dark:text-blue-200">
                <strong>Contribuer directement :</strong> Contribuer directement à l'enregistrement et au marquage via la plateforme du projet
              </p>
            </div>
          </div>

          {/* Onglets */}
          <div className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex px-8">
              <button
                onClick={() => setActiveTab('enregistrement')}
                className={`px-6 py-4 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'enregistrement'
                    ? 'border-accent text-accent'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                Enregistrement
              </button>
              <button
                onClick={() => setActiveTab('validation')}
                className={`px-6 py-4 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'validation'
                    ? 'border-accent text-accent'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                Validation
              </button>
            </div>
          </div>

          {/* Contenu des onglets */}
          <div className="p-8">
            {activeTab === 'enregistrement' && (
              <div className="space-y-8">
                
                {/* Choisir un domaine */}
                <section>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <FiMic className="text-accent" />
                    Choisir un domaine d'enregistrement
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Chaque participant peut choisir le domaine qu'il préfère pendant l'enregistrement pour plus de confort et une meilleure qualité.
                  </p>
                </section>

                {/* Recommandations générales */}
                <section>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    Recommandations générales d'enregistrement
                  </h3>
                  
                  {/* Avant l'enregistrement */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                      <FiCheckCircle className="text-green-600" />
                      Avant l'enregistrement
                    </h4>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>Lire le paragraphe en entier avant de commencer pour bien comprendre.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>En cas de difficulté, faire une lecture d'entraînement sans enregistrer.</span>
                      </li>
                    </ul>
                  </div>

                  {/* Pendant l'enregistrement */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                      <FiMic className="text-accent" />
                      Pendant l'enregistrement
                    </h4>
                    <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>Lecture complète : ne supprimez ni ne changez aucun mot.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>Prenez votre temps : lecture claire sans se précipiter.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span><strong>Durée :</strong> chaque paragraphe doit être entre <strong className="text-accent">3 et 30 secondes</strong>.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>Style naturel : pause aux virgules et ton naturel.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>Mots étrangers : prononcez le français ou l'anglais avec la prononciation correcte.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>Assurez-vous d'une voix claire et évitez le bruit autant que possible.</span>
                      </li>
                    </ul>
                  </div>

                  {/* Qualité avant la quantité */}
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                    <h4 className="font-semibold text-yellow-900 dark:text-yellow-200 mb-2 flex items-center gap-2">
                      <FiAlertCircle />
                      La qualité avant la quantité
                    </h4>
                    <ul className="space-y-1 text-sm text-yellow-800 dark:text-yellow-300">
                      <li>• La priorité est la qualité des enregistrements et du marquage.</li>
                      <li>• Un enregistrement clair vaut mieux que dix enregistrements imprécis.</li>
                      <li>• Il est conseillé d'enregistrer dans un endroit calme.</li>
                    </ul>
                  </div>
                </section>

                {/* Niveaux de contribution */}
                <section>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <FiAward className="text-accent" />
                    Niveaux de contribution et reconnaissance
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Niveau 1 */}
                    <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                          <FiClock className="text-orange-600 dark:text-orange-400 w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-orange-900 dark:text-orange-200">NIVEAU 1</h4>
                          <p className="text-sm text-orange-700 dark:text-orange-400">2 HEURES</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        Après <strong>2 heures</strong> d'enregistrements <strong>acceptés</strong>, le nom du participant sera mentionné dans la section des remerciements de l’article scientifique ou du projet associé.
                      </p>
                    </div>

                    {/* Niveau 2 */}
                    <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                          <FiAward className="text-green-600 dark:text-green-400 w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-green-900 dark:text-green-200">NIVEAU 2</h4>
                          <p className="text-sm text-green-700 dark:text-green-400">PLUS DE 5 HEURES</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        Après plus de <strong>5 heures</strong> d'enregistrements <strong>acceptés</strong>, le nom du participant sera listé comme contributeur dans la publication scientifique du projet.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Message final */}
                <div className="bg-accent/10 dark:bg-accent/20 border border-accent/30 rounded-lg p-6">
                  <p className="text-gray-800 dark:text-gray-200 text-center leading-relaxed">
                    Votre contribution est la base réelle pour développer la technologie IA en Tamazight marocaine. 
                    Chaque minute enregistrée nous rapproche de la valorisation de notre langue dans le monde numérique. 
                    <strong className="block mt-2 text-accent">
                      Nous sommes à votre disposition pour toute question à tout moment. Merci et que Dieu bénisse vos efforts.
                    </strong>
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'validation' && (
              <div className="space-y-6">
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-blue-900 dark:text-blue-200 mb-3">
                    Validation des enregistrements
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    Chaque enregistrement est validé par notre équipe pour garantir la qualité de la base de données.
                  </p>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li>✅ Audio clair sans bruit de fond</li>
                    <li>✅ Prononciation correcte</li>
                    <li>✅ Durée conforme (3-30 secondes)</li>
                    <li>✅ Texte lu intégralement</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Guide;