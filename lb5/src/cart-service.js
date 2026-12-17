import { calculateDiscount } from './shop-utils.js';

export class CartService {
  #items = [];

  addItem(price, quantity = 1) {
    this.#items.push({ price, quantity });
  }

  getTotal() {
    return this.#items.reduce((sum, { price, quantity }) => sum + price * quantity, 0);
  }

  getFinalTotal(discountPercent) {
    return calculateDiscount(this.getTotal(), discountPercent);
  }
}
