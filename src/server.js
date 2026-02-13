const express = require('express');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(express.json());

let orders = [];

function resetOrders() {
  orders.length = 0;
}

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/orders', (req, res) => {
  const { customer, amount, status } = req.body;

  if (!customer || !amount || !status) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newOrder = {
    id: uuidv4(),
    customer,
    amount: parseFloat(amount),
    status,
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

app.get('/orders', (req, res) => {
  let {
    page = 1,
    limit = 10,
    status,
    minAmount,
    maxAmount,
    startDate,
    endDate
  } = req.query;

  page = parseInt(page);
  limit = parseInt(limit);

  if (isNaN(page) || page < 1) {
    return res.status(400).json({ error: 'Page must be >= 1' });
  }

  if (isNaN(limit) || limit < 1 || limit > 100) {
    return res.status(400).json({ error: 'Limit must be between 1 and 100' });
  }

  let filteredOrders = [...orders];

  if (status) {
    filteredOrders = filteredOrders.filter(o => o.status === status);
  }

  if (minAmount) {
    filteredOrders = filteredOrders.filter(o => o.amount >= parseFloat(minAmount));
  }

  if (maxAmount) {
    filteredOrders = filteredOrders.filter(o => o.amount <= parseFloat(maxAmount));
  }

  if (minAmount && maxAmount && parseFloat(minAmount) > parseFloat(maxAmount)) {
    return res.status(400).json({ error: 'minAmount cannot be greater than maxAmount' });
  }

  if (startDate) {
    const start = new Date(startDate);
    if (isNaN(start)) return res.status(400).json({ error: 'Invalid startDate' });
    filteredOrders = filteredOrders.filter(o => new Date(o.createdAt) >= start);
  }

  if (endDate) {
    const end = new Date(endDate);
    if (isNaN(end)) return res.status(400).json({ error: 'Invalid endDate' });
    filteredOrders = filteredOrders.filter(o => new Date(o.createdAt) <= end);
  }

  const total = filteredOrders.length;
  const totalPages = Math.ceil(total / limit);
  const offset = (page - 1) * limit;

  if (page > totalPages && totalPages !== 0) {
    return res.status(400).json({ error: 'Page out of range' });
  }

  const paginatedData = filteredOrders.slice(offset, offset + limit);

  res.json({
    metadata: {
      total,
      page,
      limit,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1
    },
    data: paginatedData
  });
});

module.exports = { app, resetOrders };

if (require.main === module) {
  app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
  });
}
