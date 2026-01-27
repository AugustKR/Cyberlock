'use client';

import React, { useState } from 'react';
import { Question } from '@/types';

interface FlashcardScreenProps {
  questions: Question[];
  onComplete: () => void;
  onBack: () => void;
}

export const FlashcardScreen: React.FC<FlashcardScreenProps> = ({
  questions,
  onComplete,
  onBack,
}) => {
  // hooks first
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!questions || questions.length === 0) {
    return (
      <div className="flashcard-content">
        <div className="no-questions">No questions loaded. Please select topics and continue.</div>
        <button className="btn-back" onClick={onBack}>
          ← BACK
        </button>
      </div>
    );
  }

  const question = questions[currentIndex];
  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;

  const handleNext = () => {
    if (currentIndex >= questions.length - 1) {
      onComplete();
    } else {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  return (
    <div className="flashcard-content mt-20 md:w-xl w-sm">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <div className="question-counter">
        CARD {currentIndex + 1}/{questions.length}
      </div>

      <div className="flashcard-wrapper">
        <div
          className={`flashcard ${isFlipped ? 'flipped' : ''}`}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div className="flashcard-face flashcard-front">
            <h3>QUESTION</h3>
            <p>{question.question}</p>
            <p className="flip-hint">[ CLICK TO FLIP ]</p>
          </div>
          <div className="flashcard-face flashcard-back">
            <h3>ANSWER</h3>
            <p>{question.options[question.correctIndex]}</p>
            <p className="flip-hint">[ CLICK TO FLIP ]</p>
          </div>
        </div>
      </div>

      <div className="navigation">
        <button
          className="btn-nav"
          onClick={handlePrev}
          disabled={currentIndex === 0}
        >
          ← PREV
        </button>
        <button className="btn-nav btn-next" onClick={handleNext}>
          {currentIndex >= questions.length - 1 ? 'FINISH →' : 'NEXT →'}
        </button>
      </div>
      <button className="btn-back" onClick={onBack}>
        ← EXIT
      </button>
    </div>
  );
};
