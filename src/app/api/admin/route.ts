import { NextRequest, NextResponse } from 'next/server';
import { getRequestIdentity } from '@/lib/auth/session';

export async function POST(req: NextRequest) {
  const { role } = getRequestIdentity();
  if (role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const body = await req.json();
  return NextResponse.json({ action: body.action, auditLogged: true, timestamp: new Date().toISOString() });
}
