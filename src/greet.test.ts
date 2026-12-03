import { expect, test } from 'bun:test';
import { greet } from './greet';

test('greet', () => {
  expect(greet('World')).toBe('Hello, World!');
});

test('trims surrounding whitespace', () => {
  expect(greet('  Ada  ')).toBe('Hello, Ada!');
  expect(greet('Ada')).toBe('Hello, Ada!');
  expect(greet('  Ada')).toBe('Hello, Ada!');
  expect(greet('Ada  ')).toBe('Hello, Ada!');
  expect(greet('\tAda\n')).toBe('Hello, Ada!');
});

test('falls back to friend when empty or missing', () => {
  expect(greet('')).toBe('Hello, friend!');
  expect(greet('   ')).toBe('Hello, friend!');
  expect(greet('\t\n ')).toBe('Hello, friend!');
  expect(greet(undefined)).toBe('Hello, friend!');
  expect(greet(null)).toBe('Hello, friend!');
  expect(greet()).toBe('Hello, friend!');
});

test('preserves internal spacing and case', () => {
  expect(greet('  Mary Ann  ')).toBe('Hello, Mary Ann!');
  expect(greet('Mary   Ann')).toBe('Hello, Mary   Ann!');
  expect(greet('aDa')).toBe('Hello, aDa!');
});
