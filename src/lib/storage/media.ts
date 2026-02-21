const allowedMime = ['image/png', 'image/jpeg', 'video/mp4', 'audio/mpeg', 'application/zip'];

export function validateMedia(mimeType: string, sizeBytes: number) {
  if (!allowedMime.includes(mimeType)) {
    throw new Error('Unsupported media type');
  }

  const maxBytes = 200 * 1024 * 1024;
  if (sizeBytes > maxBytes) {
    throw new Error('Media file exceeds limit');
  }

  return true;
}
