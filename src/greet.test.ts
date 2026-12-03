import { expect, test } from 'bun:test';
import { greet } from './greet';

test('greet', () => {
  expect(greet('World')).toBe('Hello, World!');
});

test('greet trims leading and trailing whitespace', () => {
  expect(greet('  Ada  ')).toBe('Hello, Ada!');
});

test('greet with empty name falls back to friend', () => {
  expect(greet('')).toBe('Hello, friend!');
});

test('greet with whitespace-only name falls back to friend', () => {
  expect(greet('   ')).toBe('Hello, friend!');
});

test('greet with tabs and newlines falls back to friend', () => {
  expect(greet('\t\n')).toBe('Hello, friend!');
});

test('greet preserves internal single space', () => {
  expect(greet('Ada Lovelace')).toBe('Hello, Ada Lovelace!');
});

test('greet trims edges but preserves internal spaces', () => {
  expect(greet('  Ada Lovelace  ')).toBe('Hello, Ada Lovelace!');
});

test('greet preserves case', () => {
  expect(greet('  ada  ')).toBe('Hello, ada!');
});

test('greet preserves internal multiple spaces', () => {
  expect(greet('Ada  Lovelace')).toBe('Hello, Ada  Lovelace!');
});
