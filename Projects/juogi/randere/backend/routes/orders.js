const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const ORDERS_FILE = path.join(__dirname, '../data/orders.json');

// Ensure orders file exists
if (!fs.existsSync(ORDERS_FILE)) {
  fs.writeFileSync(ORDERS_FILE, JSON.stringify([], null, 2));
}

// POST /api/orders — create inquiry/order
router.post('/', (req, res) => {
  const { name, email, phone, items, message, type } = req.body;

  if (!name || !email || !items || items.length === 0) {
    return res.status(400).json({ error: 'Name, email, and items are required' });
  }

  const order = {
    id: `ORD-${Date.now()}`,
    type: type || 'inquiry', // 'inquiry' | 'order'
    status: 'pending',
    customer: { name, email, phone: phone || null },
    items,
    message: message || '',
    total: items.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    created_at: new Date().toISOString()
  };

  // Save to orders file
  const orders = JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf8'));
  orders.push(order);
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));

  // Log to console (in production, send email here)
  console.log(`\n📦 New ${order.type.toUpperCase()} received: ${order.id}`);
  console.log(`   Customer: ${name} (${email})`);
  console.log(`   Items: ${items.length} | Total: KSh ${order.total.toLocaleString()}\n`);

  res.status(201).json({
    success: true,
    order_id: order.id,
    message: 'Your inquiry has been received. We will contact you within 24 hours.'
  });
});

// GET /api/orders — admin (basic, no auth for demo)
router.get('/', (req, res) => {
  const orders = JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf8'));
  res.json({ count: orders.length, orders });
});

module.exports = router;
