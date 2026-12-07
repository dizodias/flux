import { describe, expect, it } from 'vitest';
import { formatCurrency, formatDate } from './format';

// Intl output uses non-breaking spaces; normalize them so expectations stay readable.
const plain = (s: string) => s.replace(/\u00a0|\u202f/g, ' ');

describe('formatCurrency', () => {
  it('uses the locale that matches each supported currency', () => {
    expect(plain(formatCurrency(1234.5, 'BRL'))).toBe('R$ 1.234,50');
    expect(plain(formatCurrency(1234.5, 'USD'))).toBe('$1,234.50');
    expect(plain(formatCurrency(1234.5, 'EUR'))).toBe('1.234,50 €');
    expect(plain(formatCurrency(1234.5, 'GBP'))).toBe('£1,234.50');
  });

  it('defaults to BRL', () => {
    expect(plain(formatCurrency(10))).toBe('R$ 10,00');
  });

  it('formats negative values (expenses)', () => {
    expect(plain(formatCurrency(-99.9, 'USD'))).toBe('-$99.90');
  });
});

describe('formatDate', () => {
  it('formats dates as dd/mm/yyyy', () => {
    expect(formatDate(new Date(2026, 0, 5))).toBe('05/01/2026');
  });
});
