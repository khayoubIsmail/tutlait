// // frontend/src/pages/auth/VerifyEmail.jsx
// import React, { useEffect, useState } from 'react';
// import { useParams, useNavigate, Link } from 'react-router-dom';
// import axios from 'axios';
// import Button from '../../components/common/Button';

// const VerifyEmail = () => {
//   const { token } = useParams();
//   const navigate = useNavigate();
//   const [status, setStatus] = useState('loading'); // 'loading', 'success', 'error'
//   const [message, setMessage] = useState('');

//   useEffect(() => {
//     const verifyEmail = async () => {
//       try {
//         const response = await axios.get(
//           `http://127.0.0.1:8000/api/auth/verify-email/${token}/`
//         );
        
//         // Stocker les tokens
//         if (response.data.tokens) {
//           localStorage.setItem('access_token', response.data.tokens.access);
//           localStorage.setItem('refresh_token', response.data.tokens.refresh);
//         }
        
//         setStatus('success');
//         setMessage(response.data.message);
        
//         // Rediriger vers le dashboard après 3 secondes
//         setTimeout(() => {
//           navigate('/dashboard');
//         }, 3000);
        
//       } catch (error) {
//         setStatus('error');
//         setMessage(
//           error.response?.data?.error || 'Erreur lors de la vérification de l\'email'
//         );
//       }
//     };

//     verifyEmail();
//   }, [token, navigate]);

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
//       <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
//         {status === 'loading' && (
//           <>
//             <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
//             <h2 className="text-2xl font-bold text-gray-900 mb-2">
//               Vérification en cours...
//             </h2>
//             <p className="text-gray-600">
//               Veuillez patienter pendant que nous vérifions votre email.
//             </p>
//           </>
//         )}

//         {status === 'success' && (
//           <>
//             <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//               <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//               </svg>
//             </div>
//             <h2 className="text-2xl font-bold text-gray-900 mb-2">
//               Email vérifié !
//             </h2>
//             <p className="text-gray-600 mb-6">{message}</p>
//             <p className="text-sm text-gray-500">
//               Redirection automatique vers le tableau de bord...
//             </p>
//           </>
//         )}

//         {status === 'error' && (
//           <>
//             <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
//               <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </div>
//             <h2 className="text-2xl font-bold text-gray-900 mb-2">
//               Erreur de vérification
//             </h2>
//             <p className="text-gray-600 mb-6">{message}</p>
//             <Link to="/login">
//               <Button>Retour à la connexion</Button>
//             </Link>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default VerifyEmail;



// frontend/src/pages/auth/VerifyEmail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Button from '../../components/common/Button';
import { FiCheckCircle, FiXCircle, FiLoader } from 'react-icons/fi';

const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('');
  const [errorDetails, setErrorDetails] = useState('');

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        console.log('Token reçu:', token); // Debug
        
        const response = await axios.get(
          `http://127.0.0.1:8000/api/auth/verify-email/${token}/`
        );
        
        console.log('Réponse:', response.data); // Debug
        
        // Stocker les tokens si fournis
        if (response.data.tokens) {
          localStorage.setItem('access_token', response.data.tokens.access);
          localStorage.setItem('refresh_token', response.data.tokens.refresh);
        }
        
        setStatus('success');
        setMessage(response.data.message || 'Email vérifié avec succès !');
        
        // Rediriger vers le dashboard après 3 secondes
        setTimeout(() => {
          navigate('/dashboard');
        }, 3000);
        
      } catch (error) {
        console.error('Erreur complète:', error); // Debug
        
        setStatus('error');
        
        // ✅ MESSAGES D'ERREUR SPÉCIFIQUES
        if (error.response) {
          const errorMsg = error.response.data?.error;
          
          if (errorMsg?.includes('expiré')) {
            setMessage('Le lien de vérification a expiré');
            setErrorDetails('Veuillez demander un nouveau lien de vérification.');
          } else if (errorMsg?.includes('invalide')) {
            setMessage('Lien de vérification invalide');
            setErrorDetails('Ce lien n\'existe pas ou a déjà été utilisé.');
          } else if (error.response.status === 404) {
            setMessage('Utilisateur non trouvé');
            setErrorDetails('Ce lien de vérification ne correspond à aucun compte.');
          } else {
            setMessage('Erreur de vérification');
            setErrorDetails(errorMsg || 'Une erreur est survenue lors de la vérification.');
          }
        } else if (error.request) {
          setMessage('Erreur de connexion');
          setErrorDetails('Impossible de contacter le serveur. Vérifiez votre connexion.');
        } else {
          setMessage('Erreur inconnue');
          setErrorDetails(error.message);
        }
      }
    };

    if (token) {
      verifyEmail();
    } else {
      setStatus('error');
      setMessage('Token manquant');
      setErrorDetails('Le lien de vérification est incomplet.');
    }
  }, [token, navigate]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
        {status === 'loading' && (
          <>
            <FiLoader className="w-16 h-16 text-accent mx-auto mb-4 animate-spin" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Vérification en cours...
            </h2>
            <p className="text-gray-600">
              Veuillez patienter pendant que nous vérifions votre email.
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiCheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              ✅ Email vérifié !
            </h2>
            <p className="text-gray-600 mb-6">{message}</p>
            <p className="text-sm text-gray-500">
              Redirection automatique vers le tableau de bord...
            </p>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiXCircle className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {message}
            </h2>
            <p className="text-gray-600 mb-6">{errorDetails}</p>
            
            <div className="space-y-3">
              <Link to="/login">
                <Button fullWidth>Retour à la connexion</Button>
              </Link>
              
              {/* ✅ OPTION POUR RENVOYER L'EMAIL */}
              {message.includes('expiré') && (
                <Link to="/resend-verification">
                  <Button variant="secondary" fullWidth>
                    Renvoyer l'email de vérification
                  </Button>
                </Link>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;