const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function getCooldownRemaining(lastPublishedAt?: string | null) {
  if (!lastPublishedAt) {
    return 0;
  }

  const elapsed = Date.now() - new Date(lastPublishedAt).getTime();
  return Math.max(0, WEEK_MS - elapsed);
}

export function canPublish(lastPublishedAt?: string | null) {
  return getCooldownRemaining(lastPublishedAt) === 0;
}
