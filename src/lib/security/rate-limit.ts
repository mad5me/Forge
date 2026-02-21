const requestMap = new Map<string, { count: number; windowStart: number }>();

export function checkRateLimit(key: string, maxRequests = 30, windowMs = 60_000) {
  const now = Date.now();
  const current = requestMap.get(key);

  if (!current || now - current.windowStart > windowMs) {
    requestMap.set(key, { count: 1, windowStart: now });
    return true;
  }

  if (current.count >= maxRequests) {
    return false;
  }

  current.count += 1;
  requestMap.set(key, current);
  return true;
}
