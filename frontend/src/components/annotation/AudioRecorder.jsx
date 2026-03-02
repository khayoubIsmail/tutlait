// frontend/src/components/annotation/AudioRecorder.jsx
import React from 'react';
import { FiMic, FiSquare } from 'react-icons/fi';
import useAudioRecorder from '../../hooks/useAudioRecorder';
import Timer from './Timer';
import Button from '../common/Button';

const AudioRecorder = ({ onRecordingComplete }) => {
  const {
    isRecording,
    recordingTime,
    audioBlob,
    audioUrl,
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