import React from 'react';
import './BoxSelection.css';

function BoxSelection({ onSelect, cooldowns, getRemainingTime }) {
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="box-selection">
      <h2>Rules</h2>
      <div className="rules" style={{ textAlign: 'center' }}>
        <p>After answering five questions to get the the password hint for that box!</p>
        <p>If you answer three or more correctly, you will receive the hint.</p>
        <p>Otherwise, the box will enter a 5-minute cooldown. </p>
      </div>

      <h2>Select a Box</h2>
      <div className="boxes-grid">
        {[1, 2, 3, 4].map(boxNum => {
          const boxKey = `Box ${boxNum}`;
          const isCooling = cooldowns[boxKey].active;
          const remainingTime = getRemainingTime(boxKey);

          const [_, forceUpdate] = React.useReducer(x => x + 1, 0);

          React.useEffect(() => {
            if (isCooling) {
              const interval = setInterval(() => {
                forceUpdate();
              }, 1000);
              return () => clearInterval(interval);
            }
          }, [isCooling]);

          return (
            <div key={boxNum} className="box-card">
              <h3>Box {boxNum}</h3>
              {isCooling ? (
                <div className="cooldown-info">
                  <p>Cooling down</p>
                  <p className="timer">Time remaining: {formatTime(getRemainingTime(boxKey))}</p>
                </div>
              ) : (
                <button onClick={() => onSelect(boxNum)}>Start Quiz</button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BoxSelection;