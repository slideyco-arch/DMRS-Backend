// app.js
const express = require('express');
const db = require('./db');

const app = express();
app.use(express.json());

// Routes

// Get all users
app.get('/users', async (req, res) => {
  try {
    const users = await db('users').select('*');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all incidents
app.get('/incidents', async (req, res) => {
  try {
    const incidents = await db('incidents').select('*');
    res.json(incidents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add an incident
app.post('/incidents', async (req, res) => {
  try {
    const [id] = await db('incidents').insert(req.body).returning('id');
    res.json({ id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));
