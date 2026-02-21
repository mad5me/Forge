import { headers } from 'next/headers';

export function getRequestIdentity() {
  const h = headers();
  const userId = h.get('x-user-id') ?? 'guest';
  const role = h.get('x-user-role') ?? 'guest';
  return { userId, role };
}
