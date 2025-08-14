// App.js
import React, { useState, useEffect } from 'react';
import './app.css';
import BoxSelection from './components/BoxSelection';
import Quiz from './components/Quiz';
import Cooldown from './components/Cooldown';
import Result from './components/Result';
import { questionData } from './data/questions';

function App() {
  const [selectedBox, setSelectedBox] = useState(null);
  const [gameState, setGameState] = useState('selection'); // selection, quiz, cooldown, result
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [cooldowns, setCooldowns] = useState(() => {
    // Load cooldowns from localStorage
    const savedCooldowns = localStorage.getItem('cooldowns');
    if (savedCooldowns) {
      return JSON.parse(savedCooldowns);
    }
    return {
      'Box 1': { active: false, endTime: 0 },
      'Box 2': { active: false, endTime: 0 },
      'Box 3': { active: false, endTime: 0 },
      'Box 4': { active: false, endTime: 0 }
    };
  });

  // Save cooldowns to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('cooldowns', JSON.stringify(cooldowns));
  }, [cooldowns]);

  // Check cooldowns every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const updatedCooldowns = { ...cooldowns };
      let updated = false;

      Object.keys(updatedCooldowns).forEach(box => {
        if (updatedCooldowns[box].active && updatedCooldowns[box].endTime <= now) {
          updatedCooldowns[box].active = false;
          updated = true;
        }
      });

      if (updated) {
        setCooldowns(updatedCooldowns);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [cooldowns]);

  const handleBoxSelect = (boxNumber) => {
    const boxKey = `Box ${boxNumber}`;
    setSelectedBox(boxKey);

    if (cooldowns[boxKey].active) {
      setGameState('cooldown');
    } else {
      // Randomly select 5 questions from the box
      const boxQuestions = questionData[boxKey];
      const shuffled = [...boxQuestions].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, 5);

      setQuestions(selected);
      setCurrentQuestionIndex(0);
      setScore(0);
      setGameState('quiz');
    }
  };

  const handleAnswer = (selectedOption) => {
    const currentQuestion = questions[currentQuestionIndex];

    if (selectedOption === currentQuestion.answer) {
      setScore(score + 1);
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Quiz completed
      handleQuizComplete();
    }
  };

  const handleQuizComplete = () => {
    setGameState('result');

    // If score is less than 3, set cooldown
    if (score < 3) {
      const now = Date.now();
      const fiveMinutesMs = 5 * 60 * 1000;
      const newCooldowns = { ...cooldowns };
      newCooldowns[selectedBox] = {
        active: true,
        endTime: now + fiveMinutesMs
      };
      setCooldowns(newCooldowns);
    }
  };

  const handleBackToSelection = () => {
    setSelectedBox(null);
    setGameState('selection');
  };

  const getRemainingCooldownTime = (box) => {
    if (!cooldowns[box].active) return 0;

    const remaining = Math.max(0, cooldowns[box].endTime - Date.now());
    return Math.ceil(remaining / 1000);
  };

  return (
    <div className="app-container">
      <header>
        <h1>梅竹團契2025送舊密逃</h1>
        <h1>畢業生專屬寶箱題目</h1>
      </header>

      <main>
        {gameState === 'selection' && (
          <BoxSelection
            onSelect={handleBoxSelect}
            cooldowns={cooldowns}
            getRemainingTime={getRemainingCooldownTime}
          />
        )}

        {gameState === 'cooldown' && (
          <Cooldown
            box={selectedBox}
            remainingTime={getRemainingCooldownTime(selectedBox)}
            onBackToSelection={handleBackToSelection}
          />
        )}

        {gameState === 'quiz' && (
          <Quiz
            question={questions[currentQuestionIndex]}
            boxNumber={selectedBox.split(' ')[1]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
          />
        )}

        {gameState === 'result' && (
          <Result
            box={selectedBox}
            score={score}
            requiredScore={3}
            onBackToSelection={handleBackToSelection}
          />
        )}
      </main>

      <footer>
        <p>Meichu-fellowship Escape Room Quiz Challenge</p>
        <p>© 2025 All rights reserved.</p>
        <p>Developed by Ming-Yang Zheng</p>
      </footer>
    </div>
  );
}

export default App;