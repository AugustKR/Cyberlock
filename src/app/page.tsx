'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CategoryButton } from '@/components/CategoryButton';
import { Leaderboard } from '@/components/Leaderboard';
import { useStudy } from '@/context/StudyContext';

export default function Home() {
  const router = useRouter();
  const {
    categories,
    selectedCategories,
    categoryProgress,
    leaderboard,
    toggleCategory,
    setQuestions,
    loadCategoriesData,
  } = useStudy();

  useEffect(() => {
    loadCategoriesData();
  }, []);

  const handleContinue = async () => {
    if (selectedCategories.length === 0) return;

    const response = await fetch('/api/questions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ categories: selectedCategories }),
    });

    const qs = await response.json();
    setQuestions(qs);

    router.push('/mode');
  };

  const calculateProgress = () => {
    const total = Object.keys(categoryProgress).length;
    const completed = Object.values(categoryProgress).filter(
      (p) => p.quiz && p.cards && p.test
    ).length;
    return total > 0 ? (completed / total) * 100 : 0;
  };

  return (
    <div className="container">
      <div className="screen active">
        <div className="welcome-content pixel-border">
          <h1>PIXEL QUIZ</h1>
          <p>SELECT YOUR TOPICS</p>

            <Leaderboard scores={leaderboard} />

            <div className="progress-bar-categories">
              <div
                className="progress-fill-categories"
                style={{ width: `${calculateProgress()}%` }}
              />
            </div>

            <div className="category-progress-text">
              {
                Object.values(categoryProgress).filter(
                  (p) => p.quiz && p.cards && p.test
                ).length
              }{' '}
              / {Object.keys(categoryProgress).length} CATEGORIES COMPLETED
            </div>

            <div className="categories">
              {categories.map((cat) => (
                <CategoryButton
                  key={cat}
                  category={cat}
                  isSelected={selectedCategories.includes(cat)}
                  isCompleted={
                    categoryProgress[cat]?.quiz &&
                    categoryProgress[cat]?.cards &&
                    categoryProgress[cat]?.test
                  }
                  testScore={categoryProgress[cat]?.testScore}
                  testMaxScore={categoryProgress[cat]?.testMaxScore}
                  onClick={() => toggleCategory(cat)}
                />
              ))}
            </div>
          </div>

          <div className="category-actions">
            <button className="btn-action" onClick={() => toggleCategory('')}>
              CLEAR
            </button>

          <button
            className="btn-action btn-primary"
            onClick={handleContinue}
            disabled={selectedCategories.length === 0}
          >
            CONTINUE →
          </button>
        </div>
      </div>
    </div>
  );
}
