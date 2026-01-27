"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { ForumScreen } from '@/components/ForumScreen';
import { useStudy } from '@/context/StudyContext';

export default function ForumPage() {
  const router = useRouter();
  const { selectedCategories } = useStudy();

  const category = selectedCategories.length === 1 ? selectedCategories[0] : '';

  return (
    <div className="screen active">
      <div>
        <ForumScreen
          category={category}
          onBack={() => router.push('/')}
        />
      </div>
    </div>
  );
}
