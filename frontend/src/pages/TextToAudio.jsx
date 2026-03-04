// // frontend/src/pages/TextToAudio.jsx
// import React, { useState, useEffect } from 'react';
// import DashboardLayout from '../components/layout/DashboardLayout';
// import AudioRecorder from '../components/annotation/AudioRecorder';
// import AudioUploader from '../components/annotation/AudioUploader';
// import Button from '../components/common/Button';
// import { annotationAPI } from '../services/api';
// import Timer from '../components/annotation/Timer';

// const TextToAudio = () => {
//   const [mode, setMode] = useState('task'); // 'task' ou 'custom'
//   const [taskText, setTaskText] = useState(null);
//   const [customText, setCustomText] = useState('');
//   const [audioBlob, setAudioBlob] = useState(null);
//   const [audioUrl, setAudioUrl] = useState(null);
//   const [audioSource, setAudioSource] = useState('record'); // 'record' ou 'upload'
//   const [recordingTime, setRecordingTime] = useState(0);
//   const [loading, setLoading] = useState(false);

//   // Récupérer une tâche depuis la BDD
//   const fetchTask = async () => {
//     setLoading(true);
//     try {
//       const response = await annotationAPI.getTextTask();
//       setTaskText(response.data.text_sample);
//       setMode('task');
//     } catch (error) {
//       alert('Erreur lors du chargement de la tâche');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTask();
//   }, []);

//   const handleRecordingComplete = (blob, url) => {
//     setAudioBlob(blob);
//     setAudioUrl(url);
//     setAudioSource('record');
//   };

//   const handleFileSelect = (file, url) => {
//     setAudioBlob(file);
//     setAudioUrl(url);
//     setAudioSource('upload');
//   };

//   const handleSubmit = async () => {
//     if (!audioBlob) {
//       alert('Veuillez enregistrer ou uploader un fichier audio.');
//       return;
//     }

//     const formData = new FormData();

//     if (mode === 'task') {
//       formData.append('text_sample_id', taskText.id);
//     } else {
//       if (!customText.trim()) {
//         alert('Veuillez saisir un texte.');
//         return;
//       }
//       formData.append('custom_text', customText);
//     }

//     formData.append('audio_file', audioBlob, 'annotation.webm');
//     formData.append('time_spent', recordingTime || 60);

//     setLoading(true);
//     try {
//       await annotationAPI.createTextToAudio(formData);
//       alert('Annotation enregistrée avec succès !');

//       // Réinitialiser
//       setAudioBlob(null);
//       setAudioUrl(null);
//       setRecordingTime(0);

//       if (mode === 'task') {
//         fetchTask();
//       } else {
//         setCustomText('');
//       }
//     } catch (error) {
//       alert('Erreur lors de l\'enregistrement');
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <DashboardLayout>
//       <div className="max-w-4xl">
//         <h1 className="text-3xl font-bold text-gray-900 mb-2">Texte vers audio</h1>
//         <p className="text-gray-600 mb-8">
//           Lisez le texte en arabe et enregistrez votre traduction en tamazight
//         </p>

//         {/* Section 1 : Texte à annoter */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
//           <h3 className="text-lg font-semibold text-accent mb-4">Texte à annoter</h3>

//           {mode === 'task' && taskText ? (
//             <div>
//               <div className="bg-gray-50 rounded-lg p-6 mb-4" dir="rtl">
//                 <p className="text-xl text-gray-900 leading-relaxed text-right">
//                   {taskText.content}
//                 </p>
//               </div>
//               <Button variant="secondary" onClick={() => setMode('custom')}>
//                 Ignorer
//               </Button>
//             </div>
//           ) : (
//             <div>
//               <p className="text-sm text-gray-600 mb-3">Texte en arabe classique :</p>
//               <textarea
//                 value={customText}
//                 onChange={(e) => setCustomText(e.target.value)}
//                 placeholder="اكتب النص هنا..."
//                 className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
//                 dir="rtl"
//               />
//               {taskText && (
//                 <Button
//                   variant="secondary"
//                   onClick={() => setMode('task')}
//                   className="mt-3"
//                 >
//                   Revenir à la tâche
//                 </Button>
//               )}
//             </div>
//           )}
//         </div>

//         {/* Section 2 : Enregistrement */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
//           <h3 className="text-lg font-semibold text-accent mb-4">
//             Saisir un nouveau texte et enregistrer l'audio
//           </h3>

//           <p className="text-sm text-gray-600 mb-4">Texte en arabe classique :</p>

//           {/* Onglets Record / Upload */}
//           <div className="flex gap-2 mb-4 border-b border-gray-200">
//             <button
//               onClick={() => setAudioSource('record')}
//               className={`px-4 py-2 font-medium transition ${
//                 audioSource === 'record'
//                   ? 'text-accent border-b-2 border-accent'
//                   : 'text-gray-500'
//               }`}
//             >
//               Enregistrer
//             </button>
//             <button
//               onClick={() => setAudioSource('upload')}
//               className={`px-4 py-2 font-medium transition ${
//                 audioSource === 'upload'
//                   ? 'text-accent border-b-2 border-accent'
//                   : 'text-gray-500'
//               }`}
//             >
//               Uploader
//             </button>
//           </div>

//           {/* Temps d'enregistrement */}
//           <div className="mb-4">
//             <p className="text-sm text-gray-600">
//               Temps d'enregistrement : <Timer seconds={recordingTime} />
//             </p>
//           </div>

//           {/* Contenu */}
//           {audioSource === 'record' ? (
//             <AudioRecorder onRecordingComplete={handleRecordingComplete} />
//           ) : (
//             <AudioUploader onFileSelect={handleFileSelect} />
//           )}

//           {/* Aperçu audio */}
//           {audioUrl && (
//             <div className="mt-4">
//               <audio src={audioUrl} controls className="w-full" />
//             </div>
//           )}
//         </div>

//         {/* Bouton de soumission */}
//         <Button onClick={handleSubmit} loading={loading} fullWidth>
//           Enregistrer l'annotation
//         </Button>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default TextToAudio;



// frontend/src/pages/TextToAudio.jsx
import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import AudioRecorder from '../components/annotation/AudioRecorder';
import AudioUploader from '../components/annotation/AudioUploader';
import Button from '../components/common/Button';
import { annotationAPI } from '../services/api';
import Timer from '../components/annotation/Timer';
import toast from 'react-hot-toast';

const TextToAudio = () => {
  const [mode, setMode] = useState('task'); // 'task' ou 'custom'
  const [taskText, setTaskText] = useState(null);
  const [customText, setCustomText] = useState('');
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [audioSource, setAudioSource] = useState('record'); // 'record' ou 'upload'
  const [recordingTime, setRecordingTime] = useState(0);
  const [loading, setLoading] = useState(false);

//   // Récupérer une tâche depuis la BDD
//   const fetchTask = async () => {
//     setLoading(true);
//     try {
//       const response = await annotationAPI.getTextTask();
//       setTaskText(response.data.text_sample);
//       setMode('task');
//     } catch (error) {
//       alert('Erreur lors du chargement de la tâche');
//     } finally {
//       setLoading(false);
//     }
//   };
  const fetchTask = async () => {
    setLoading(true);
    try {
      const response = await annotationAPI.getTextTask();
      setTaskText(response.data.text_sample);
      setMode('task');
    } catch (error) {
      toast.error('Erreur lors du chargement de la tâche');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTask();
  }, []);

  const handleRecordingComplete = (blob, url) => {
    setAudioBlob(blob);
    setAudioUrl(url);
    setAudioSource('record');
  };

  const handleFileSelect = (file, url) => {
    setAudioBlob(file);
    setAudioUrl(url);
    setAudioSource('upload');
  };

  const handleSubmit = async () => {
    if (!audioBlob) {
      alert('Veuillez enregistrer ou uploader un fichier audio.');
      return;
    }

    const formData = new FormData();

    if (mode === 'task') {
      formData.append('text_sample_id', taskText.id);
    } else {
      if (!customText.trim()) {
        alert('Veuillez saisir un texte.');
        return;
      }
      formData.append('custom_text', customText);
    }

    formData.append('audio_file', audioBlob, 'annotation.webm');
    formData.append('time_spent', recordingTime || 60);

    setLoading(true);
    // try {
    //   await annotationAPI.createTextToAudio(formData);
    //   alert('Annotation enregistrée avec succès !');

    //   // Réinitialiser
    //   setAudioBlob(null);
    //   setAudioUrl(null);
    //   setRecordingTime(0);

    //   if (mode === 'task') {
    //     fetchTask();
    //   } else {
    //     setCustomText('');
    //   }
    // } catch (error) {
    //   alert('Erreur lors de l\'enregistrement');
    //   console.error(error);
    // } finally {
    //   setLoading(false);
    // }
    try {
      await annotationAPI.createTextToAudio(formData);
      
      // ✅ TOAST DE SUCCÈS
      toast.success('✅ Annotation enregistrée avec succès !', {
        duration: 3000,
        icon: '🎉',
      });

      // Réinitialiser
      setAudioBlob(null);
      setAudioUrl(null);
      setRecordingTime(0);

      if (mode === 'task') {
        fetchTask();
      } else {
        setCustomText('');
      }
    } catch (error) {
      // ✅ TOAST D'ERREUR
      toast.error('❌ Erreur lors de l\'enregistrement', {
        duration: 4000,
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
    
  };

  return (
    <DashboardLayout>
      {/* ✅ MODIFICATION 1 : Ajout h-full flex flex-col */}
      <div className="h-full flex flex-col">
        
        {/* Header fixe */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Texte vers audio</h1>
          <p className="text-gray-600">
            Lisez le texte en arabe et enregistrez votre traduction en tamazight
          </p>
        </div>

        {/* ✅ MODIFICATION 2 : Contenu scrollable avec flex-1 */}
        <div className="flex-1 overflow-y-auto space-y-6">
          
          {/* Section 1 : Texte à annoter */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-accent mb-4">Texte à annoter</h3>

            {mode === 'task' && taskText ? (
              <div>
                <div className="bg-gray-50 rounded-lg p-6 mb-4" dir="rtl">
                  <p className="text-xl text-gray-900 leading-relaxed text-right">
                    {taskText.content}
                  </p>
                </div>
                <Button variant="secondary" onClick={() => setMode('custom')}>
                  Ignorer
                </Button>
              </div>
            ) : (
              <div>
                <p className="text-sm text-gray-600 mb-3">Texte en arabe classique :</p>
                <textarea
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="اكتب النص هنا..."
                  className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  dir="rtl"
                />
                {taskText && (
                  <Button
                    variant="secondary"
                    onClick={() => setMode('task')}
                    className="mt-3"
                  >
                    Revenir à la tâche
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* Section 2 : Enregistrement */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-accent mb-4">
              Saisir un nouveau texte et enregistrer l'audio
            </h3>

            <p className="text-sm text-gray-600 mb-4">Texte en arabe classique :</p>

            {/* Onglets Record / Upload */}
            <div className="flex gap-2 mb-4 border-b border-gray-200">
              <button
                onClick={() => setAudioSource('record')}
                className={`px-4 py-2 font-medium transition ${
                  audioSource === 'record'
                    ? 'text-accent border-b-2 border-accent'
                    : 'text-gray-500'
                }`}
              >
                Enregistrer
              </button>
              <button
                onClick={() => setAudioSource('upload')}
                className={`px-4 py-2 font-medium transition ${
                  audioSource === 'upload'
                    ? 'text-accent border-b-2 border-accent'
                    : 'text-gray-500'
                }`}
              >
                Uploader
              </button>
            </div>

            {/* Temps d'enregistrement */}
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                Temps d'enregistrement : <Timer seconds={recordingTime} />
              </p>
            </div>

            {/* Contenu */}
            {audioSource === 'record' ? (
              <AudioRecorder onRecordingComplete={handleRecordingComplete} />
            ) : (
              <AudioUploader onFileSelect={handleFileSelect} />
            )}

            {/* Aperçu audio */}
            {audioUrl && (
              <div className="mt-4">
                <audio src={audioUrl} controls className="w-full" />
              </div>
            )}
          </div>

          {/* Bouton de soumission */}
          <Button onClick={handleSubmit} loading={loading} fullWidth>
            Enregistrer l'annotation
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TextToAudio;