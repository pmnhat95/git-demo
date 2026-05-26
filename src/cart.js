const { generateId } = require('./utils');

class Cart {
  constructor(userId) {
    this.id = generateId();
    this.userId = userId;
    this.items = [];
    this.createdAt = new Date();
  }

  addItem(productId, quantity, price) {
    const existing = this.items.find(i => i.productId === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ productId, quantity, price });
    }
  }

  removeItem(productId) {
    this.items = this.items.filter(i => i.productId !== productId);
  }

  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

module.exports = Cart;
