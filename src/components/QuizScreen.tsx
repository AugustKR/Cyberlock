'use client';

import React, { useState } from 'react';
import { Question } from '@/types';

interface QuizScreenProps {
  questions: Question[];
  onComplete: () => void;
  onBack: () => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  questions,
  onComplete,
  onBack,
}) => {
  // hooks must be called unconditionally
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [feedback, setFeedback] = useState<{
    show: boolean;
    isCorrect: boolean;
    text: string;
  }>({ show: false, isCorrect: false, text: '' });

  if (!questions || questions.length === 0) {
    return (
      <div className="quiz-content ">
        <div className="no-questions">No questions loaded. Please select topics and continue.</div>
        <button className="btn-back" onClick={onBack}>
          ← BACK
        </button>
      </div>
    );
  }

  const question = questions[currentIndex];
  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;
  const hasAnswered = userAnswers[currentIndex] !== undefined;

  const handleAnswer = (index: number) => {
    const newAnswers = { ...userAnswers, [currentIndex]: index };
    setUserAnswers(newAnswers);

    const isCorrect = index === question.correctIndex;
    const feedbackText = isCorrect
      ? question.correctExplanation || question.explanation || 'Well done!'
      : question.wrongExplanations?.[index] ||
        question.explanation ||
        'Check the correct answer above.';

    setFeedback({
      show: true,
      isCorrect,
      text: feedbackText,
    });
  };

  const handleNext = () => {
    if (currentIndex >= questions.length - 1) {
      onComplete();
    } else {
      setCurrentIndex(currentIndex + 1);
      setFeedback({ show: false, isCorrect: false, text: '' });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setFeedback({ show: false, isCorrect: false, text: '' });
    }
  };

  return (
    <div className="quiz-content bg-white border-4 border-black p-[30px] max-[600px]:p-[15px] shadow-[inset_-2px_-2px_0_#cccccc,inset_2px_2px_0_#ffffff,8px_8px_0_rgba(0,0,0,0.5)]">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <div className="question-counter">
        Q{currentIndex + 1}/{questions.length}
      </div>

      <div className="question-card">
        <h2>{question.question}</h2>
        <div className="options">
          {question.options.map((option, index) => (
            <button
              key={index}
              className={`option ${
                hasAnswered
                  ? index === question.correctIndex
                    ? 'correct'
                    : index === userAnswers[currentIndex]
                    ? 'incorrect'
                    : ''
                  : ''
              }`}
              onClick={() => handleAnswer(index)}
              disabled={hasAnswered}
            >
              {option}
            </button>
          ))}
        </div>

        {feedback.show && (
          <div className="feedback-content">
            <div
              className={`feedback-result ${
                feedback.isCorrect ? 'correct' : 'incorrect'
              }`}
            >
              {feedback.isCorrect ? '> CORRECT!' : '> WRONG!'}
            </div>
            <div className="feedback-explanation">{feedback.text}</div>
          </div>
        )}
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
