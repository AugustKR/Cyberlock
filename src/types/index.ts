export interface Question {
  _id: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  correctExplanation?: string;
  wrongExplanations?: string[];
  explanation?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface CategoryProgress {
  quiz: boolean;
  cards: boolean;
  test: boolean;
  testScore: number;
  testMaxScore: number;
}

export interface ForumMessage {
  author: string;
  text: string;
  time: string;
}

export interface Player {
  name: string;
  score: number;
  answers: Record<number, { answer: number; timestamp: number }>;
}

export interface Room {
  host: string;
  state: 'waiting' | 'playing' | 'results' | 'finished';
  currentQuestion: number;
  questions: Question[];
  players: Record<string, Player>;
  createdAt: number;
}
