export function isBlobUrl(url: string): boolean {
  return url.startsWith('blob:');
}