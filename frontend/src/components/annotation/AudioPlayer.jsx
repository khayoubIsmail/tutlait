// frontend/src/components/annotation/AudioPlayer.jsx
import React, { useEffect, useRef, useState } from 'react';
import WaveSurfer from 'wavesurfer.js';
import { FiPlay, FiPause, FiVolume2 } from 'react-icons/fi';

const AudioPlayer = ({ audioUrl, metadata }) => {
  const waveformRef = useRef(null);
  const wavesurferRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (waveformRef.current && audioUrl) {
      // Créer l'instance WaveSurfer
      wavesurferRef.current = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: '#9ca3af',
        progressColor: '#0ea5e9',
        cursorColor: '#1e5f74',
        barWidth: 2,
        barRadius: 3,
        responsive: true,
        height: 80,
        normalize: true,
      });

      // Charger l'audio
      wavesurferRef.current.load(audioUrl);

      // Events
      wavesurferRef.current.on('ready', () => {
        setDuration(wavesurferRef.current.getDuration());
      });

      wavesurferRef.current.on('audioprocess', () => {
        setCurrentTime(wavesurferRef.current.getCurrentTime());
      });

      wavesurferRef.current.on('finish', () => {
        setIsPlaying(false);
      });

      // Cleanup
      return () => {
        if (wavesurferRef.current) {
          wavesurferRef.current.destroy();
        }
      };
    }
  }, [audioUrl]);

  const togglePlayPause = () => {
    if (wavesurferRef.current) {
      wavesurferRef.current.playPause();
      setIsPlaying(!isPlaying);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      {/* Metadata */}
      {metadata && (
        <div className="mb-4 text-sm text-gray-600">
          <p>
            Durée : {formatTime(duration)} | Accent : {metadata.accent || 'Souss'} | 
            ID : #{metadata.id || 'A2034'}
          </p>
        </div>
      )}

      {/* Waveform */}
      <div ref={waveformRef} className="mb-4" />

      {/* Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={togglePlayPause}
          className="w-10 h-10 flex items-center justify-center bg-accent text-white rounded-full hover:bg-accent-hover transition"
        >
          {isPlaying ? <FiPause /> : <FiPlay />}
        </button>

        <div className="flex-1">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <FiVolume2 className="text-gray-400" />
      </div>
    </div>
  );
};

export default AudioPlayer;