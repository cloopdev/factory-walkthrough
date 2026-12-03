import { expect, test } from 'bun:test';
import { greet } from './greet';

test('greet', () => {
  expect(greet('World')).toBe('Hello, World!');
});

test('trims leading/trailing whitespace', () => {
  expect(greet('  Ada  ')).toBe('Hello, Ada!');
  expect(greet('\tAda\n')).toBe('Hello, Ada!');
  expect(greet('\n\t  Ada  \t\n')).toBe('Hello, Ada!');
});

test('preserves internal spaces', () => {
  expect(greet('  Mary Jane  ')).toBe('Hello, Mary Jane!');
});

test('preserves case', () => {
  expect(greet('  ADA  ')).toBe('Hello, ADA!');
  expect(greet('  aDa  ')).toBe('Hello, aDa!');
});

test('falls back for whitespace-only input', () => {
  expect(greet('   ')).toBe('Hello, friend!');
  expect(greet('\t\n')).toBe('Hello, friend!');
});

test('falls back for empty string', () => {
  expect(greet('')).toBe('Hello, friend!');
});

test('falls back for null/undefined', () => {
  expect(greet(null)).toBe('Hello, friend!');
  expect(greet(undefined)).toBe('Hello, friend!');
});
