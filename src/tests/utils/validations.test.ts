import {
  validateProductForm,
  validateProductId,
  validateProductName,
  validateProductDescription,
  validateProductLogo,
  validateReleaseDate,
  validateRevisionDate,
} from '@/utils/validations';

test('validateProductId fails for short and long values', () => {
  expect(validateProductId('')).toBeTruthy();
  expect(validateProductId('ab')).toBeTruthy();
  expect(validateProductId('abcdefghijk')).toBeTruthy();
  expect(validateProductId('abc')).toBeUndefined();
});

test('validateProductName enforces length', () => {
  expect(validateProductName('')).toBeTruthy();
  expect(validateProductName('abcd')).toBeTruthy();
  expect(validateProductName('abcde')).toBeUndefined();
});

test('validateProductDescription enforces length', () => {
  expect(validateProductDescription('')).toBeTruthy();
  expect(validateProductDescription('abcdefghij')).toBeUndefined();
});

test('validateProductLogo requires value', () => {
  expect(validateProductLogo('')).toBeTruthy();
  expect(validateProductLogo('logo.png')).toBeUndefined();
});

test('validateReleaseDate requires today or future', () => {
  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, '0');
  const d = String(today.getDate()).padStart(2, '0');
  const date = `${y}-${m}-${d}`;
  expect(validateReleaseDate(date)).toBeUndefined();
});

test('validateRevisionDate requires exactly one year after', () => {
  expect(validateRevisionDate('2025-01-01', '2024-01-01')).toBeUndefined();
  expect(validateRevisionDate('2025-01-02', '2024-01-01')).toBeTruthy();
});

test('validateProductForm returns errors map', () => {
  const result = validateProductForm({
    id: 'ab',
    name: 'abcd',
    description: 'short',
    logo: '',
    date_release: '2020-01-01',
    date_revision: '2020-01-01',
  });

  expect(result.isValid).toBe(false);
  expect(result.errors.id).toBeTruthy();
  expect(result.errors.name).toBeTruthy();
  expect(result.errors.description).toBeTruthy();
  expect(result.errors.logo).toBeTruthy();
  expect(result.errors.date_release).toBeTruthy();
  expect(result.errors.date_revision).toBeTruthy();
});
