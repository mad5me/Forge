import { NextRequest, NextResponse } from 'next/server';
import { getRequestIdentity } from '@/lib/auth/session';
import { submitStructuredFeedback } from '@/lib/services/feedback.service';

export async function POST(req: NextRequest) {
  const { userId } = getRequestIdentity();
  const body = await req.json();
  const result = await submitStructuredFeedback(userId, body);
  return NextResponse.json(result, { status: 201 });
}
