'use client';

import { useMemo } from 'react';

export function CooldownCard({ remainingMs }: { remainingMs: number }) {
  const label = useMemo(() => {
    const totalSeconds = Math.floor(remainingMs / 1000);
    const days = Math.floor(totalSeconds / 86_400);
    const hours = Math.floor((totalSeconds % 86_400) / 3_600);
    return `${days}d ${hours}h`;
  }, [remainingMs]);

  return (
    <div className="glass" style={{ padding: '1rem' }}>
      <h3>Weekly Major Project Cooldown</h3>
      <p style={{ color: 'var(--muted)' }}>{remainingMs ? `Next submission in ${label}` : 'Submission available now'}</p>
    </div>
  );
}
