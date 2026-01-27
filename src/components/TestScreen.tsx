'use client';

import React, { useState } from 'react';
import { Question } from '@/types';

interface TestScreenProps {
  questions: Question[];
  onComplete: (answers: number[]) => void;
}

export const TestScreen: React.FC<TestScreenProps> = ({
  questions,
  onComplete,
}) => {
  const [testIndex, setTestIndex] = useState(0);
  const [testAnswers, setTestAnswers] = useState<number[]>([]);

  const question = questions[testIndex];
  const progress = ((testIndex + 1) / questions.length) * 100;

  const handleSelectOption = (index: number) => {
    const newAnswers = [...testAnswers];
    newAnswers[testIndex] = index;
    setTestAnswers(newAnswers);
  };

  const handleNext = () => {
    if (testIndex >= questions.length - 1) {
      onComplete(testAnswers);
    } else {
      setTestIndex(testIndex + 1);
    }
  };

  const handlePrev = () => {
    if (testIndex > 0) {
      setTestIndex(testIndex - 1);
    }
  };

  return (
    <div className="test-content">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <div className="question-counter">
        Q{testIndex + 1}/{questions.length}
      </div>

      <div className="question-card">
        <h2>{question.question}</h2>
        <div className="options">
          {question.options.map((option, index) => (
            <button
              key={index}
              className={`option ${
                testAnswers[testIndex] === index ? 'selected' : ''
              }`}
              onClick={() => handleSelectOption(index)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="navigation">
        <button
          className="btn-nav"
          onClick={handlePrev}
          disabled={testIndex === 0}
        >
          ← PREV
        </button>
        <button className="btn-nav btn-next" onClick={handleNext}>
          {testIndex >= questions.length - 1 ? 'FINISH →' : 'NEXT →'}
        </button>
      </div>
    </div>
  );
};
