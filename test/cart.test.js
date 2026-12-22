import { describe, expect, it } from 'vitest';
import { cartTotal, formatPrice, itemCount } from '../src/cart.js';

const lines = [
  { sku: 'apple', priceCents: 120, quantity: 3 },
  { sku: 'bread', priceCents: 350, quantity: 1 },
];

describe('cartTotal', () => {
  it('adds price times quantity for every line', () => {
    expect(cartTotal(lines)).toBe(710);
  });

  it('handles a single line', () => {
    expect(cartTotal([{ sku: 'milk', priceCents: 99, quantity: 2 }])).toBe(198);
  });
});

describe('itemCount', () => {
  it('counts quantities, not lines', () => {
    expect(itemCount(lines)).toBe(4);
  });
});

describe('formatPrice', () => {
  it('shows two decimals', () => {
    expect(formatPrice(710)).toBe('7.10');
  });
});
