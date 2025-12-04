import { NextResponse } from 'next/server';
import { getAllNews } from '@/lib/db';

export async function GET() {
  try {
    const news = getAllNews(10);
    return NextResponse.json(news);
  } catch (error) {
    console.error('Error fetching news:', error);
    return NextResponse.json(
      { error: 'Failed to fetch news' },
      { status: 500 }
    );
  }
}
