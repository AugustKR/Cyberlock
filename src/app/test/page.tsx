"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { TestScreen } from '@/components/TestScreen';
import { useStudy } from '@/context/StudyContext';

export default function TestPage() {
  const router = useRouter();
  const { questions } = useStudy();

  return (
    <div className="screen active">
      <div>
        <TestScreen
          questions={questions}
          onComplete={() => router.push('/')}
        />
      </div>
    </div>
  );
}
