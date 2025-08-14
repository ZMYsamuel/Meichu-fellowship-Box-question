// components/Quiz.js
import React, { useState } from 'react';
import './Quiz.css';

function Quiz({ question, boxNumber, questionNumber, totalQuestions, onAnswer }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [answered, setAnswered] = useState(false);

  const handleOptionSelect = (option) => {
    if (!answered) {
      setSelectedOption(option);
    }
  };

  const handleSubmit = () => {
    if (!answered && selectedOption) {
      setAnswered(true); // 顯示解析
    } else if (answered) {
      // 按下 Next Question 時才切換題目
      onAnswer(selectedOption);
      setSelectedOption(null);
      setAnswered(false);
    }
  };

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h2>Box {boxNumber}</h2>
        <h2>Question {questionNumber} of {totalQuestions}</h2>
      </div>

      <div className="question">
        <p>{question.question}</p>
      </div>

      <div className="options">
        {['A', 'B', 'C', 'D'].map(option => (
          <div
            key={option}
            className={`option ${selectedOption === option ? 'selected' : ''} 
                      ${answered && option === question.answer ? 'correct' : ''}
                      ${answered && selectedOption === option && option !== question.answer ? 'incorrect' : ''}`}
            onClick={() => handleOptionSelect(option)}
          >
            <span className="option-letter">{option}</span>
            <span className="option-text">{question[option.toLowerCase()]}</span>
          </div>
        ))}
      </div>

      {answered && (
        <div className="explanation">
          <h3>Explanation:</h3>
          <p>{question.explanation}</p>
        </div>
      )}

      <div className="quiz-actions">
        <button
          onClick={handleSubmit}
          // disabled={!selectedOption || answered}
          disabled={!selectedOption}
        >
          {answered ? 'Next Question' : 'Submit Answer'}
        </button>
      </div>
    </div>
  );
}

export default Quiz;