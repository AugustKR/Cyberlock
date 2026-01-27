'use client';

import React from 'react';

interface LeaderboardProps {
  scores: Array<{ name: string; score: number }>;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ scores }) => {
  const sortedScores = [...scores].sort((a, b) => b.score - a.score);

  return (
    <div className="leaderboard-section">
      <h3>🏆 LEADERBOARD 🏆</h3>
      <div className="leaderboard-list">
        {sortedScores.length === 0 ? (
          <div className="leaderboard-item">No scores yet.</div>
        ) : (
          sortedScores.map((entry, index) => (
            <div
              key={index}
              className={`leaderboard-item ${index < 3 ? 'top-3' : ''}`}
            >
              <span className="leaderboard-rank">#{index + 1}</span>
              <span className="leaderboard-name">{entry.name}</span>
              <span className="leaderboard-score">{entry.score}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
