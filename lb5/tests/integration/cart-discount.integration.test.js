import { describe, test, expect } from 'vitest';
import { CartService } from '../../src/cart-service.js';

describe('CartService + calculateDiscount', () => {
  test('applies 10% discount to the cart total', () => {
    const cart = new CartService();
    cart.addItem(100);
    cart.addItem(200);

    expect(cart.getFinalTotal(10)).toBe(270);
  });

  test('passes the invalid discount error to the caller', () => {
    const cart = new CartService();
    cart.addItem(100);

    expect(() => cart.getFinalTotal(110)).toThrow('Discount must be between 0 and 100');
  });
});
