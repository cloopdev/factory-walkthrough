export function greet(name?: string | null): string {
  const trimmed = (name ?? '').trim();
  return `Hello, ${trimmed || 'friend'}!`;
}
