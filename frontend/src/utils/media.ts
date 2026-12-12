export function getPublicMediaUrl(relativePath: string): string {
  const base = (import.meta.env.VITE_MEDIA_BASE_URL || '').trim().replace(/\/$/, '');
  const normalizedPath = relativePath.startsWith('/') ? relativePath : `/${relativePath}`;
  return base ? `${base}${normalizedPath}` : normalizedPath;
}
