import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (body.mode === 'guest') {
    return NextResponse.json({ token: crypto.randomUUID(), role: 'guest' });
  }

  return NextResponse.json({
    strategy: body.provider ?? 'email',
    status: 'redirect-required',
    callbackUrl: '/dashboard'
  });
}
