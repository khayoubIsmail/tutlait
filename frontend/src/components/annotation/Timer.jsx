// frontend/src/components/annotation/Timer.jsx
import React from 'react';

const Timer = ({ seconds }) => {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <span className="font-mono text-sm text-gray-600">
      {String(minutes).padStart(2, '0')}:{String(secs).padStart(2, '0')}
    </span>
  );
};

export default Timer;