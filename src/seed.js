const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'orders.json');

const ALLOWED_STATUSES = ['new', 'processing', 'completed', 'cancelled'];

function randomAmount() {
  return Math.floor(Math.random() * 5000) + 100;
}

function randomStatus() {
  return ALLOWED_STATUSES[
    Math.floor(Math.random() * ALLOWED_STATUSES.length)
  ];
}

function randomDate() {
  const start = new Date(2024, 0, 1);
  const end = new Date();
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  ).toISOString();
}

const orders = [];

for (let i = 0; i < 50; i++) {
  orders.push({
    id: uuidv4(),
    customer: `Customer_${i + 1}`,
    amount: randomAmount(),
    status: randomStatus(),
    createdAt: randomDate()
  });
}

fs.writeFileSync(DATA_FILE, JSON.stringify(orders, null, 2));

console.log('Seeded 50 orders ✅');

