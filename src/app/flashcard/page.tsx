"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { FlashcardScreen } from '@/components/FlashcardScreen';
import { useStudy } from '@/context/StudyContext';
import Navbar from '@/components/NavBar';

export default function FlashcardPage() {
  const router = useRouter();
  const { questions } = useStudy();

  return (
    <>
    <Navbar />
    <div className="screen active">
      <div>
        <FlashcardScreen
          questions={questions}
          onComplete={() => router.push('/')}
          onBack={() => router.push('/')}
        />
      </div>
    </div>
    </>
  );
}
