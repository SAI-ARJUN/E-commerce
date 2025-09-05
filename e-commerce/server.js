const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// In-memory data
let products = [
  { id: 1, name: 'Test Product', price: 10.99 },
  { id: 2, name: 'Sample Product', price: 19.99 }
];

let users = [
  { id: 1, username: 'john', password: '12345' },
  { id: 2, username: 'jane', password: 'abcd' }
];

// Products API
app.get('/products', (req, res) => {
  res.json(products);
});

app.post('/products', (req, res) => {
  const newProduct = { id: Date.now(), ...req.body };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// Users API (login simulation)
app.get('/users', (req, res) => {
  const { username, password } = req.query;
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    res.json([user]);
  } else {
    res.json([]);
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

