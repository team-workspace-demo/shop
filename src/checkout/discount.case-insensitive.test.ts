import { expect, it } from 'vitest';
import { findDiscount } from './discount';

it('finds discount codes regardless of input case', () => {
  const today = '2026-01-01';

  expect(findDiscount('summer20', today)).toEqual(findDiscount('SUMMER20', today));
  expect(findDiscount('Summer20', today)).toEqual(findDiscount('SUMMER20', today));
});
