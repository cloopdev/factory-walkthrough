import { expect, test } from 'bun:test';
import { greet } from './greet';

test('greet', () => {
  expect(greet('World')).toBe('Hello, World!');
});

// Backward compatibility with clean names
test('greet with clean name', () => {
  expect(greet('Ada')).toBe('Hello, Ada!');
});

// Trimming behavior with spaces
test('greet with leading and trailing spaces', () => {
  expect(greet('  Ada  ')).toBe('Hello, Ada!');
});

test('greet with leading spaces only', () => {
  expect(greet('  Ada')).toBe('Hello, Ada!');
});

test('greet with trailing spaces only', () => {
  expect(greet('Ada  ')).toBe('Hello, Ada!');
});

// Trimming with other whitespace characters
test('greet with tabs', () => {
  expect(greet('\tAda\t')).toBe('Hello, Ada!');
});

test('greet with newlines', () => {
  expect(greet('\nAda\n')).toBe('Hello, Ada!');
});

test('greet with mixed whitespace', () => {
  expect(greet(' \t\nAda\n\t ')).toBe('Hello, Ada!');
});

// Empty and whitespace-only names
test('greet with empty string', () => {
  expect(greet('')).toBe('Hello, friend!');
});

test('greet with spaces only', () => {
  expect(greet('   ')).toBe('Hello, friend!');
});

test('greet with tabs only', () => {
  expect(greet('\t\t')).toBe('Hello, friend!');
});

test('greet with newlines only', () => {
  expect(greet('\n\n')).toBe('Hello, friend!');
});

test('greet with mixed whitespace only', () => {
  expect(greet(' \t\n ')).toBe('Hello, friend!');
});

// Internal spaces preserved
test('greet with multiple names and internal spaces', () => {
  expect(greet('  John  Doe  ')).toBe('Hello, John  Doe!');
});

test('greet with internal spaces preserved', () => {
  expect(greet('  Mary Jane Watson  ')).toBe('Hello, Mary Jane Watson!');
});

// Case preservation
test('greet preserves case', () => {
  expect(greet('aDa')).toBe('Hello, aDa!');
});

test('greet preserves case with whitespace', () => {
  expect(greet('  aDa  ')).toBe('Hello, aDa!');
});

// Unicode whitespace regression cases
test('greet with non-breaking space', () => {
  expect(greet('\u00a0Ada\u00a0')).toBe('Hello, Ada!');
});

test('greet with em space', () => {
  expect(greet('\u2003Ada\u2003')).toBe('Hello, Ada!');
});
