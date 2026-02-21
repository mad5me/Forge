import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getRequestIdentity } from '@/lib/auth/session';
import { createProjectDraft, publishLockedProject } from '@/lib/services/project.service';
import { checkRateLimit } from '@/lib/security/rate-limit';

const createSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  mediaUrls: z.array(z.string().url()).min(1),
  skillCategory: z.enum(['animation', 'editing', 'music', 'writing', 'design', 'programming', '3d']),
  complexityIndex: z.number().min(1).max(100)
});

export async function POST(req: NextRequest) {
  const { userId } = getRequestIdentity();
  const ratelimitKey = `${userId}:${req.nextUrl.pathname}`;

  if (!checkRateLimit(ratelimitKey)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  const body = await req.json();

  if (body.action === 'publish') {
    const result = await publishLockedProject(userId, body.projectId);
    return NextResponse.json(result, { status: result.ok ? 200 : 409 });
  }

  const input = createSchema.parse(body);
  const draft = await createProjectDraft(userId, input);
  return NextResponse.json(draft, { status: 201 });
}
