"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { QuizScreen } from '@/components/QuizScreen';
import { useStudy } from '@/context/StudyContext';
import Navbar from '@/components/NavBar';

export default function QuizPage() {
  const router = useRouter();
  const { questions, selectedCategories, fetchQuestionsForSelected } = useStudy();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (!questions || questions.length === 0) {
        if (!selectedCategories || selectedCategories.length === 0) {
          // No categories selected — redirect back to home
          alert('Please select topics first.');
          router.push('/');
          return;
        }

        setLoading(true);
        try {
          await fetchQuestionsForSelected();
        } catch (err) {
          console.error('Failed to load questions for quiz', err);
        } finally {
          if (mounted) setLoading(false);
        }
      }
    };

    load();
    return () => { mounted = false; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div className="screen active">
        <div className="p-6">Loading questions...</div>
      </div>
    );
  }

  return (
    <>
    <Navbar />
    <div className="screen active">
      <div>
        <QuizScreen
          questions={questions}
          onComplete={() => router.push('/mode')}
          onBack={() => router.push('/')}
        />
      </div>
    </div>
    </>
  );
}
