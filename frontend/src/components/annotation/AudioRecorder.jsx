// frontend/src/components/annotation/AudioRecorder.jsx
import React from 'react';
import { FiMic, FiSquare, FiAlertCircle } from 'react-icons/fi';
import useAudioRecorder from '../../hooks/useAudioRecorder';
import Timer from './Timer';
import Button from '../common/Button';

const AudioRecorder = ({ onRecordingComplete }) => {
  const {
    isRecording,
    recordingTime,
    audioBlob,
    audioUrl,
    hasReachedLimit, // ← NOUVEAU
    startRecording,
    stopRecording,
    resetRecording,
  } = useAudioRecorder();

  const handleStop = () => {
    stopRecording();
  };

  const handleSave = () => {
    if (audioBlob) {
      onRecordingComplete(audioBlob, audioUrl);
      resetRecording();
    }
  };

  return (
    <div className="space-y-4">
      {/* ✅ NOTIFICATION SI LIMITE ATTEINTE */}
      {hasReachedLimit && !isRecording && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-start gap-3">
          <FiAlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-orange-900">
              Enregistrement limité à 30 secondes
            </p>
            <p className="text-sm text-orange-700 mt-1">
              L'enregistrement a été automatiquement arrêté. Vous pouvez utiliser cet audio ou réenregistrer.
            </p>
          </div>
        </div>
      )}

      {/* Boutons d'enregistrement */}
      <div className="flex items-center gap-3">
        {!isRecording && !audioBlob && (
          <Button
            onClick={startRecording}
            className="flex items-center gap-2"
          >
            <FiMic className="w-5 h-5" />
            Enregistrer
          </Button>
        )}

        {isRecording && (
          <>
            <Button
              onClick={handleStop}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700"
            >
              <FiSquare className="w-5 h-5" />
              Stop
            </Button>
            <div className="flex items-center gap-2 px-4 py-2 bg-red-50 rounded-lg">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-sm text-red-700">Enregistrement en cours</span>
              <Timer seconds={recordingTime} />
              {/* ✅ INDICATEUR VISUEL DU TEMPS RESTANT */}
              <span className="text-xs text-red-600 ml-2">
                ({30 - recordingTime}s restantes)
              </span>
            </div>
          </>
        )}
      </div>

      {/* Prévisualisation de l'audio enregistré */}
      {audioUrl && !isRecording && (
        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          <p className="text-sm font-medium text-gray-700">
            Enregistrement terminé — Durée : <Timer seconds={recordingTime} />
          </p>
          <audio src={audioUrl} controls className="w-full" />
          <div className="flex gap-3">
            <Button onClick={handleSave}>
              Utiliser cet enregistrement
            </Button>
            <Button variant="secondary" onClick={resetRecording}>
              Réenregistrer
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AudioRecorder;