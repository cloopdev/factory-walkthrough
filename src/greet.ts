export function greet(name: string | null | undefined): string {
  const trimmed = (name ?? '').trim();
  if (trimmed === '') {
    return 'Hello, friend!';
  }
  return `Hello, ${trimmed}!`;
}
