const Cart = require('./cart');
const { processPayment } = require('./payment');
const { formatCurrency } = require('./utils');

// TODO: add promo code support
// TODO: handle out-of-stock items
// TODO: send confirmation email

async function checkout(userId, cartItems, cardToken) {
  const cart = new Cart(userId);

  for (const { productId, quantity, price } of cartItems) {
    cart.addItem(productId, quantity, price);
  }

  if (cart.isEmpty()) {
    throw new Error('Cart is empty');
  }

  const total = cart.getTotal();
  console.log(`Processing payment of ${formatCurrency(total)} for user ${userId}`);

  const result = await processPayment(total, cardToken);
  return {
    orderId: result.transactionId,
    total,
    items: cart.items,
  };
}

module.exports = { checkout };
