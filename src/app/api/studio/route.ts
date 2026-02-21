import { NextRequest, NextResponse } from 'next/server';
import { getRequestIdentity } from '@/lib/auth/session';
import { checkRateLimit } from '@/lib/security/rate-limit';

export async function POST(req: NextRequest) {
  const { userId } = getRequestIdentity();
  if (!checkRateLimit(`${userId}:studio`, 120, 60_000)) {
    return NextResponse.json({ error: 'Autosave rate exceeded' }, { status: 429 });
  }

  const body = await req.json();
  return NextResponse.json({
    status: 'saved',
    sessionId: body.sessionId,
    revision: crypto.randomUUID(),
    persistedAt: new Date().toISOString()
  });
}
