'use client';

import React, { useState } from 'react';

interface TestResultsScreenProps {
  score: number;
  maxScore: number;
  results: Array<{
    questionIndex: number;
    question: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
    explanation?: string;
  }>;
  onSubmitScore: (name: string) => void;
  onBack: () => void;
}

export const TestResultsScreen: React.FC<TestResultsScreenProps> = ({
  score,
  maxScore,
  results,
  onSubmitScore,
  onBack,
}) => {
  const [username, setUsername] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (username.trim()) {
      onSubmitScore(username);
      setSubmitted(true);
    }
  };

  return (
    <div className="test-results-content">
      <h2>TEST RESULTS</h2>
      <div className="results-score">
        SCORE: {score} / {maxScore} POINTS
      </div>

      {!submitted && (
        <div className="username-input-section">
          <p className="username-prompt">ENTER YOUR NAME FOR LEADERBOARD:</p>
          <input
            type="text"
            maxLength={20}
            placeholder="YOUR NAME"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button
            className="btn-action btn-primary"
            onClick={handleSubmit}
            disabled={!username.trim()}
          >
            SUBMIT SCORE
          </button>
        </div>
      )}

      {submitted && <p className="score-submitted">✓ Score submitted!</p>}

      <div className="results-summary">
        {results.map((result, index) => (
          <div
            key={index}
            className={`summary-item ${result.isCorrect ? 'correct' : 'wrong'}`}
          >
            <strong>
              Q{result.questionIndex + 1}: {result.question}
            </strong>
            <br />
            YOUR ANSWER: {result.userAnswer}
            <br />
            CORRECT: {result.correctAnswer}
            <br />
            EXPLANATION: {result.explanation || 'N/A'}
          </div>
        ))}
      </div>

      <button className="btn-back" onClick={onBack}>
        ← BACK TO CATEGORIES
      </button>
    </div>
  );
};
