import { NextResponse } from 'next/server';
import { getQuestionsCollection } from '@/lib/mongodb';

export async function GET() {
  try {
    const collection = await getQuestionsCollection();
    const categories = await collection.distinct('category');
    return NextResponse.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}
