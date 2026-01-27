'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStudy } from '@/context/StudyContext';
import Navbar from '@/components/NavBar';

export default function ModePage() {
  const router = useRouter();
  const {
    selectedCategories,
    categoryProgress,
  } = useStudy();

  const canStartTest =
    selectedCategories.length > 0 &&
    selectedCategories.every((cat) => categoryProgress[cat]?.quiz) &&
    selectedCategories.every((cat) => categoryProgress[cat]?.cards);

  return (
    <>    <Navbar />
    <div className="container">
      <div className="screen active">
        <div className="mode-content mt-30">
          <h2>CHOOSE MODE</h2>

          <div className="selected-categories">
            SELECTED:{' '}
            {selectedCategories.map((c) => c.toUpperCase()).join(', ')}
          </div>

          <div className="mode-buttons">
            <button
              className="mode-btn quiz-mode"
              onClick={() => router.push('/quiz')}
            >
              <span className="mode-icon">❓</span>
              <span className="mode-title">QUIZ</span>
              <span className="mode-desc">Multiple Choice</span>
              {selectedCategories.every((cat) => categoryProgress[cat]?.quiz) && (
                <span className="mode-status">✓ DONE</span>
              )}
            </button>

            <button
              className="mode-btn flashcard-mode"
              onClick={() => router.push('/flashcard')}
            >
              <span className="mode-icon">🎴</span>
              <span className="mode-title">CARDS</span>
              <span className="mode-desc">Q & A</span>
              {selectedCategories.every((cat) => categoryProgress[cat]?.cards) && (
                <span className="mode-status">✓ DONE</span>
              )}
            </button>

            <button
              className="mode-btn test-mode"
              onClick={() => router.push('/test')}
              disabled={!canStartTest}
            >
              <span className="mode-icon">📝</span>
              <span className="mode-title">TEST</span>
              <span className="mode-desc">Full Assessment</span>
              {!canStartTest && (
                <span className="mode-status">🔒 LOCKED</span>
              )}
              {selectedCategories.every((cat) => categoryProgress[cat]?.test) && (
                <span className="mode-status">✓ DONE</span>
              )}
            </button>

            <button
              className="mode-btn forum-mode"
              onClick={() => {
                if (selectedCategories.length !== 1) {
                  alert('Forum only works when ONE category is selected.');
                  return;
                }
                router.push('/forum');
              }}
            >
              <span className="mode-icon">💬</span>
              <span className="mode-title">FORUM</span>
              <span className="mode-desc">Discussion</span>
            </button>

            <Link href="/multiplayer" className="mode-btn multiplayer-mode">
              <span className="mode-icon">👥</span>
              <span className="mode-title">MULTIPLAYER</span>
              <span className="mode-desc">Play with Friends</span>
            </Link>
          </div>

          <button className="btn-back" onClick={() => router.push('/')}>
            ← BACK
          </button>
        </div>
      </div>
    </div>
    </>
  );
}
