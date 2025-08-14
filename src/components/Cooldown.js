// components/Cooldown.js
import React, { useState, useEffect } from 'react';
import './Cooldown.css';

function Cooldown({ box, remainingTime, onBackToSelection }) {
  const [time, setTime] = useState(remainingTime);

  useEffect(() => {
    if (time <= 0) {
      onBackToSelection();
      return;
    }

    const interval = setInterval(() => {
      setTime(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          onBackToSelection();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [time, onBackToSelection]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="cooldown-container">
      <h2>{box} is cooling down</h2>
      <div className="cooldown-timer">
        <div className="timer-circle">
          <span className="timer-text">{formatTime(time)}</span>
        </div>
      </div>
      <p>Please wait until the cooldown timer expires.</p>
      <button onClick={onBackToSelection}>Back to Box Selection</button>
    </div>
  );
}

export default Cooldown;