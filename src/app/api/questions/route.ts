import { NextRequest, NextResponse } from 'next/server';
import { getQuestionsCollection } from '@/lib/mongodb';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const collection = await getQuestionsCollection();

    let query: Record<string, string> = {};
    if (category && category !== 'all') {
      query = { category };
    }

    const questions = await collection.find(query).toArray();
    return NextResponse.json(questions);
  } catch (error) {
    console.error('Error fetching questions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch questions' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { categories } = await request.json();
    console.log('Fetching questions for categories:', categories);
    const collection = await getQuestionsCollection();
    const questions = await collection.find({
      category: { $in: categories }
    }).toArray();
    console.log('Found questions:', questions.length);
    return NextResponse.json(questions);
  } catch (error) {
    console.error('Error fetching questions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch questions' },
      { status: 500 }
    );
  }
}
