'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Question = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
  category?: string;
};

type CategoryProgress = {
  quiz: boolean;
  cards: boolean;
  test: boolean;
  testScore?: number;
  testMaxScore?: number;
};

type LeaderboardEntry = {
  name: string;
  score: number;
};

type StudyContextType = {
  categories: string[];
  selectedCategories: string[];
  questions: Question[];
  categoryProgress: Record<string, CategoryProgress>;
  leaderboard: LeaderboardEntry[];

  testAnswers: number[];

  toggleCategory: (cat: string) => void;
  setSelectedCategories: (cats: string[]) => void;
  setQuestions: (q: Question[]) => void;
  setCategoryProgress: (p: Record<string, CategoryProgress>) => void;
  setLeaderboard: (l: LeaderboardEntry[]) => void;
  setTestAnswers: (a: number[]) => void;

  loadCategoriesData: () => void;

  canStartTest: boolean;
};

const StudyContext = createContext<StudyContextType | null>(null);

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [categoryProgress, setCategoryProgress] = useState<Record<string, CategoryProgress>>({});
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [testAnswers, setTestAnswers] = useState<number[]>([]);

  const loadCategoriesData = async () => {
    const res = await fetch('/api/categories');
    const cats: string[] = await res.json();

    setCategories(cats);

    const storedProgress = JSON.parse(
      localStorage.getItem('categoryProgress') || '{}'
    );

    const initialProgress: Record<string, CategoryProgress> = {};
    cats.forEach((c) => {
      initialProgress[c] = storedProgress[c] || {
        quiz: false,
        cards: false,
        test: false,
      };
    });

    setCategoryProgress(initialProgress);

    const storedLeaderboard = JSON.parse(
      localStorage.getItem('leaderboard') || '[]'
    );
    setLeaderboard(storedLeaderboard);
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const canStartTest =
    selectedCategories.length > 0 &&
    selectedCategories.every((cat) => categoryProgress[cat]?.quiz) &&
    selectedCategories.every((cat) => categoryProgress[cat]?.cards);

  return (
    <StudyContext.Provider
      value={{
        categories,
        selectedCategories,
        questions,
        categoryProgress,
        leaderboard,
        testAnswers,

        toggleCategory,
        setSelectedCategories,
        setQuestions,
        setCategoryProgress,
        setLeaderboard,
        setTestAnswers,

        loadCategoriesData,
        canStartTest,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export const useStudy = () => {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used inside StudyProvider');
  return ctx;
};
