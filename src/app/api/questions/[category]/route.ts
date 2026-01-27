import { NextRequest, NextResponse } from 'next/server';
import { getQuestionsCollection } from '@/lib/mongodb';

export async function GET(
  request: NextRequest,
  { params }: { params: { category: string } }
) {
  try {
    const { category } = params;
    const collection = await getQuestionsCollection();
    const questions = await collection.find({ category }).toArray();
    return NextResponse.json(questions);
  } catch (error) {
    console.error('Error fetching questions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch questions' },
      { status: 500 }
    );
  }
}
