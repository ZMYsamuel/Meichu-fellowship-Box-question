// components/Result.js
import React from 'react';
import './Result.css';
import { hintData } from '../data/hints';

function Result({ box, score, requiredScore, onBackToSelection }) {
  const passed = score >= requiredScore;
  const hints = hintData[box];

  return (
    <div className="result-container">
      <h2>Quiz Results</h2>
      <div className={`score-display ${passed ? 'pass' : 'fail'}`}>
        <p>Your score: <span className="score">{score}/{5}</span></p>
        <p className="result-message">
          {passed ? 'Congratulations! You passed the quiz.' : 'Sorry, you did not pass the quiz.'}
        </p>
      </div>

      {passed && hints && (
        <div className="hint-container">
          <h3>Hint Revealed:</h3>
          <div className="hint-box">
            {/* <p className="hint-text">{hints.hint}</p> */}
            <p className="hint-reversed">{hints.reversed}</p>
          </div>
        </div>
      )}

      {!passed && (
        <div className="cooldown-message">
          <p>This box will be in cooldown for 5 minutes.</p>
          <p>Please wait until the cooldown expires.</p>
        </div>
      )}

      <button onClick={onBackToSelection}>Back to Box Selection</button>
    </div>
  );
}

export default Result;