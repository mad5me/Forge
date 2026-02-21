import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUniverseCycle, submitUniverseContribution } from '@/lib/services/universe.service';
import { getRequestIdentity } from '@/lib/auth/session';

export async function GET() {
  const current = await getCurrentUniverseCycle();
  return NextResponse.json(current);
}

export async function POST(req: NextRequest) {
  const { userId } = getRequestIdentity();
  const body = await req.json();
  const contribution = await submitUniverseContribution(
    userId,
    body.cycleId,
    body.timelineNodeId,
    body.contentUrl
  );
  return NextResponse.json(contribution, { status: 201 });
}
