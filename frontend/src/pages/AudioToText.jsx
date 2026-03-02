// // frontend/src/pages/AudioToText.jsx
// import React, { useState, useEffect } from 'react';
// import DashboardLayout from '../components/layout/DashboardLayout';
// import AudioPlayer from '../components/annotation/AudioPlayer';
// import AudioRecorder from '../components/annotation/AudioRecorder';
// import AudioUploader from '../components/annotation/AudioUploader';
// import Button from '../components/common/Button';
// import { annotationAPI } from '../services/api';
// import useAuthStore from '../store/authStore';

// const AudioToText = () => {
//   const { user } = useAuthStore();
//   const [mode, setMode] = useState('task'); // 'task' ou 'custom'
//   const [taskAudio, setTaskAudio] = useState(null);
//   const [customAudioBlob, setCustomAudioBlob] = useState(null);
//   const [customAudioUrl, setCustomAudioUrl] = useState(null);
//   const [annotatedText, setAnnotatedText] = useState('');
//   const [timeSpent, setTimeSpent] = useState(0);
//   const [loading, setLoading] = useState(false);

//   // Récupérer une tâche depuis la BDD
//   const fetchTask = async () => {
//     setLoading(true);
//     try {
//       const response = await annotationAPI.getAudioTask();
//       setTaskAudio(response.data.audio_sample);
//       setMode('task');
//       setAnnotatedText('');
//     } catch (error) {
//       alert('Erreur lors du chargement de la tâche');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTask();

//     // Timer pour mesurer le temps passé
//     const interval = setInterval(() => {
//       setTimeSpent((prev) => prev + 1);
//     }, 1000);

//     return () => clearInterval(interval);
//   }, []);

//   const handleRecordingComplete = (blob, url) => {
//     setCustomAudioBlob(blob);
//     setCustomAudioUrl(url);
//     setMode('custom');
//   };

//   const handleFileSelect = (file, url) => {
//     setCustomAudioBlob(file);
//     setCustomAudioUrl(url);
//     setMode('custom');
//   };

//   const handleSubmit = async () => {
//     const formData = new FormData();

//     if (mode === 'task') {
//       if (!taskAudio) {
//         alert('Aucune tâche chargée.');
//         return;
//       }
//       if (!annotatedText.trim()) {
//         alert('Veuillez saisir la transcription.');
//         return;
//       }
//       formData.append('audio_sample_id', taskAudio.id);
//       formData.append('annotated_text', annotatedText);
//     } else {
//       if (!customAudioBlob) {
//         alert('Veuillez enregistrer ou uploader un audio.');
//         return;
//       }

//       formData.append('audio_file', customAudioBlob, 'audio.webm');

//       // Si l'utilisateur a saisi une transcription, l'ajouter
//       if (annotatedText.trim()) {
//         formData.append('annotated_text', annotatedText);
//       }
//     }

//     formData.append('time_spent', timeSpent);

//     setLoading(true);
//     try {
//       await annotationAPI.createAudioToText(formData);
//       alert('Annotation enregistrée avec succès !');

//       // Réinitialiser
//       setAnnotatedText('');
//       setCustomAudioBlob(null);
//       setCustomAudioUrl(null);
//       setTimeSpent(0);

//       if (mode === 'task') {
//         fetchTask();
//       }
//     } catch (error) {
//       alert('Erreur lors de l\'enregistrement');
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSkip = () => {
//     setMode('custom');
//   };

//   return (
//     <DashboardLayout>
//       <div className="h-full flex flex-col">
//         <div className="mb-6">
//             <h1 className="text-3xl font-bold text-gray-900 mb-2">Audio vers texte</h1>
//             <p className="text-gray-600">
//                 Écoutez l'audio en tamazight et écrivez la transcription en arabe classique
//             </p>
//         </div>

//         <div className="flex-1 overflow-y-auto space-y-6">
//             {/* Section 1 : Audio à annoter */}
//             {mode === 'task' && taskAudio && (
//             <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
//                 <h3 className="text-lg font-semibold text-accent mb-4">Audio à annoter</h3>

//                 <AudioPlayer
//                     audioUrl={`http://127.0.0.1:8000${taskAudio.file_path}`}
//                     metadata={{
//                         id: taskAudio.id,
//                         accent: taskAudio.accent,
//                         duration: taskAudio.duration,
//                     }}
//                 />

//                 <div className="mt-6">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Écrivez ici la traduction en arabe classique
//                 </label>
//                 <textarea
//                     value={annotatedText}
//                     onChange={(e) => setAnnotatedText(e.target.value)}
//                     placeholder="...اكتب الترجمة هنا"
//                     className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
//                     dir="rtl"
//                 />
//                 </div>

//                 <div className="mt-4 flex gap-3">
//                 <Button onClick={handleSubmit} loading={loading}>
//                     Soumettre
//                 </Button>
//                 <Button variant="secondary" onClick={handleSkip}>
//                     Passer
//                 </Button>
//                 </div>
//             </div>
//             )}

//             {/* Section 2 : Ajouter un nouvel audio */}
//             <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
//             <h3 className="text-lg font-semibold text-accent mb-4">
//                 Ajouter un nouvel audio
//             </h3>

//             {/* Onglets Record / Upload */}
//             <div className="flex gap-2 mb-4 border-b border-gray-200">
//                 <button className="px-4 py-2 font-medium text-accent border-b-2 border-accent">
//                     Enregistrer
//                 </button>
//                 <button className="px-4 py-2 font-medium text-gray-500">
//                     Uploader
//                 </button>
//             </div>

//             <div className="mb-4">
//                 <AudioRecorder onRecordingComplete={handleRecordingComplete} />
//             </div>

//             {customAudioUrl && (
//                 <>
//                 <div className="mb-4">
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                         Écrivez la traduction de l'audio enregistré
//                     </label>
//                     <textarea
//                         value={annotatedText}
//                         onChange={(e) => setAnnotatedText(e.target.value)}
//                         placeholder="...اكتب الترجمة هنا"
//                         className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
//                         dir="rtl"
//                     />
//                 </div>

//                 <Button onClick={handleSubmit} loading={loading} fullWidth>
//                     Enregistrer l'annotation
//                 </Button>
//                 </>
//             )}
//             </div>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default AudioToText;

// frontend/src/pages/AudioToText.jsx
import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import AudioPlayer from '../components/annotation/AudioPlayer';
import AudioRecorder from '../components/annotation/AudioRecorder';
import AudioUploader from '../components/annotation/AudioUploader';
import Button from '../components/common/Button';
import { annotationAPI } from '../services/api';
import useAuthStore from '../store/authStore';

const AudioToText = () => {
  const { user } = useAuthStore();

  const [mode, setMode] = useState('task'); // 'task' ou 'custom'
  const [uploadSource, setUploadSource] = useState('record'); // ✅ AJOUTÉ

  const [taskAudio, setTaskAudio] = useState(null);
  const [customAudioBlob, setCustomAudioBlob] = useState(null);
  const [customAudioUrl, setCustomAudioUrl] = useState(null);
  const [annotatedText, setAnnotatedText] = useState('');
  const [timeSpent, setTimeSpent] = useState(0);
  const [loading, setLoading] = useState(false);

  // Récupérer une tâche depuis la BDD
  const fetchTask = async () => {
    setLoading(true);
    try {
      const response = await annotationAPI.getAudioTask();
      setTaskAudio(response.data.audio_sample);
      setMode('task');
      setAnnotatedText('');
    } catch (error) {
      alert('Erreur lors du chargement de la tâche');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTask();

    const interval = setInterval(() => {
      setTimeSpent((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleRecordingComplete = (blob, url) => {
    setCustomAudioBlob(blob);
    setCustomAudioUrl(url);
    setMode('custom');
  };

  const handleFileSelect = (file, url) => {
    setCustomAudioBlob(file);
    setCustomAudioUrl(url);
    setMode('custom');
  };

  const handleSubmit = async () => {
    const formData = new FormData();

    if (mode === 'task') {
      if (!taskAudio) {
        alert('Aucune tâche chargée.');
        return;
      }
      if (!annotatedText.trim()) {
        alert('Veuillez saisir la transcription.');
        return;
      }

      formData.append('audio_sample_id', taskAudio.id);
      formData.append('annotated_text', annotatedText);
    } else {
      if (!customAudioBlob) {
        alert('Veuillez enregistrer ou uploader un audio.');
        return;
      }

      formData.append('audio_file', customAudioBlob, 'audio.webm');

      if (annotatedText.trim()) {
        formData.append('annotated_text', annotatedText);
      }
    }

    formData.append('time_spent', timeSpent);

    setLoading(true);
    try {
      await annotationAPI.createAudioToText(formData);
      alert('Annotation enregistrée avec succès !');

      setAnnotatedText('');
      setCustomAudioBlob(null);
      setCustomAudioUrl(null);
      setTimeSpent(0);

      if (mode === 'task') {
        fetchTask();
      }
    } catch (error) {
      alert("Erreur lors de l'enregistrement");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    setMode('custom');
  };

  return (
    <DashboardLayout>
      <div className="h-full flex flex-col">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Audio vers texte
          </h1>
          <p className="text-gray-600">
            Écoutez l'audio en tamazight et écrivez la transcription en arabe classique
          </p>
        </div>

        <div className="flex-1 overflow-y-auto space-y-6">

          {/* SECTION 1 : TASK */}
          {mode === 'task' && taskAudio && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
              <h3 className="text-lg font-semibold text-accent mb-4">
                Audio à annoter
              </h3>

              <AudioPlayer
                audioUrl={`http://127.0.0.1:8000${taskAudio.file_path}`}
                metadata={{
                  id: taskAudio.id,
                  accent: taskAudio.accent,
                  duration: taskAudio.duration,
                }}
              />

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Écrivez ici la traduction en arabe classique
                </label>
                <textarea
                  value={annotatedText}
                  onChange={(e) => setAnnotatedText(e.target.value)}
                  placeholder="...اكتب الترجمة هنا"
                  className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  dir="rtl"
                />
              </div>

              <div className="mt-4 flex gap-3">
                <Button onClick={handleSubmit} loading={loading}>
                  Soumettre
                </Button>
                <Button variant="secondary" onClick={handleSkip}>
                  Passer
                </Button>
              </div>
            </div>
          )}

          {/* SECTION 2 : CUSTOM AUDIO */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
            <h3 className="text-lg font-semibold text-accent mb-4">
              Ajouter un nouvel audio
            </h3>

            {/* ✅ ONGLETS */}
            <div className="flex gap-2 mb-4 border-b border-gray-200">
              <button
                onClick={() => setUploadSource('record')}
                className={`px-4 py-2 font-medium ${
                  uploadSource === 'record'
                    ? 'text-accent border-b-2 border-accent'
                    : 'text-gray-500'
                }`}
              >
                Enregistrer
              </button>

              <button
                onClick={() => setUploadSource('upload')}
                className={`px-4 py-2 font-medium ${
                  uploadSource === 'upload'
                    ? 'text-accent border-b-2 border-accent'
                    : 'text-gray-500'
                }`}
              >
                Uploader
              </button>
            </div>

            {/* ✅ Recorder ou Uploader */}
            {uploadSource === 'record' ? (
              <AudioRecorder onRecordingComplete={handleRecordingComplete} />
            ) : (
              <AudioUploader onFileSelect={handleFileSelect} />
            )}

            {/* Zone texte si audio sélectionné */}
            {customAudioUrl && (
              <>
                <div className="mb-4 mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Écrivez la traduction de l'audio (optionnel)
                  </label>
                  <textarea
                    value={annotatedText}
                    onChange={(e) => setAnnotatedText(e.target.value)}
                    placeholder="...اكتب الترجمة هنا (اختياري)"
                    className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    dir="rtl"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Si vous ne fournissez pas de traduction, l'audio sera stocké pour annotation future.
                  </p>
                </div>

                <Button onClick={handleSubmit} loading={loading} fullWidth>
                  {annotatedText.trim()
                    ? "Enregistrer l'annotation"
                    : "Enregistrer l'audio uniquement"}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AudioToText;