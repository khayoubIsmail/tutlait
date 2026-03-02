// frontend/src/components/annotation/AudioUploader.jsx
import React, { useState } from 'react';
import { FiUpload, FiX } from 'react-icons/fi';
import Button from '../common/Button';

// const AudioUploader = ({ onFileSelect }) => {
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [audioUrl, setAudioUrl] = useState(null);

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       // Vérifier que c'est un fichier audio
//       if (!file.type.startsWith('audio/')) {
//         alert('Veuillez sélectionner un fichier audio valide.');
//         return;
//       }

//       setSelectedFile(file);
//       const url = URL.createObjectURL(file);
//       setAudioUrl(url);
//     }
//   };

//   const handleRemove = () => {
//     setSelectedFile(null);
//     setAudioUrl(null);
//   };

//   const handleConfirm = () => {
//     if (selectedFile) {
//       onFileSelect(selectedFile, audioUrl);
//       setSelectedFile(null);
//       setAudioUrl(null);
//     }
//   };
const AudioUploader = ({ onFileSelect }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Vérifier que c'est un fichier audio
    if (!file.type.startsWith('audio/')) {
      alert('Veuillez sélectionner un fichier audio valide.');
      return;
    }

    // ✅ Vérifier la durée du fichier
    const audio = new Audio();
    const tempUrl = URL.createObjectURL(file);

    audio.onloadedmetadata = () => {
      if (audio.duration > 30) {
        alert("L'audio ne doit pas dépasser 30 secondes.");
        setSelectedFile(null);
        setAudioUrl(null);
        URL.revokeObjectURL(tempUrl);
        return;
      }

      // Si OK → comportement original
      setSelectedFile(file);
      setAudioUrl(tempUrl);
    };

    audio.src = tempUrl;
  };

  const handleRemove = () => {
    setSelectedFile(null);
    setAudioUrl(null);
  };

  const handleConfirm = () => {
    if (selectedFile) {
      onFileSelect(selectedFile, audioUrl);
      setSelectedFile(null);
      setAudioUrl(null);
    }
  };

  return (
    <div className="space-y-4">
      {!selectedFile ? (
        <div>
          <input
            type="file"
            id="audio-upload"
            accept="audio/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <label htmlFor="audio-upload">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-accent transition">
              <FiUpload className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p className="text-sm text-gray-600">
                Cliquez pour choisir un fichier audio
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Formats acceptés : MP3, WAV, OGG, M4A
              </p>
            </div>
          </label>
        </div>
      ) : (
        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-700">
              Fichier sélectionné : {selectedFile.name}
            </p>
            <button
              onClick={handleRemove}
              className="p-1 hover:bg-gray-200 rounded transition"
            >
              <FiX className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <audio src={audioUrl} controls className="w-full" />

          <Button onClick={handleConfirm} fullWidth>
            Utiliser ce fichier
          </Button>
        </div>
      )}
    </div>
  );
};

export default AudioUploader;