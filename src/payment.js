const config = require('./config');

async function processPayment(amount, cardToken) {
  if (!amount || amount <= 0) {
    throw new Error('Invalid payment amount');
  }

  // BUG: no timeout — can hang forever if gateway is slow
  const response = await fetch('https://payment-gateway.example.com/charge', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount, token: cardToken }),
  });

  if (!response.ok) {
    throw new Error('Payment gateway error: ' + response.status);
  }

  return response.json();
}

async function refund(transactionId, amount) {
  const response = await fetch('https://payment-gateway.example.com/refund', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ transactionId, amount }),
  });
  return response.json();
}

module.exports = { processPayment, refund };
