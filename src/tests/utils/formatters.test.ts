import { formatCurrency, formatDate } from '@/utils/formatters';

test('formatCurrency returns string', () => {
  const value = formatCurrency(10);
  expect(typeof value).toBe('string');
});

test('formatDate returns formatted string', () => {
  const value = formatDate('2025-01-01');
  expect(typeof value).toBe('string');
});
