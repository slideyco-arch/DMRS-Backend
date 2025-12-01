const express = require('express');
const knex = require('./knex');      // <-- make sure knex.js exists
const app = express();

app.use(express.json());

// GET all incidents
app.get('/api/incidents', async (req, res) => {
  try {
    const incidents = await knex('incidents');
    res.json(incidents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create a new incident
app.post('/api/incidents', async (req, res) => {
  try {
    const { title, description, reported_by } = req.body;

    if (!title || !reported_by) {
      return res.status(400).json({ error: 'title and reported_by are required' });
    }

    const [incident] = await knex('incidents')
      .insert({ title, description, reported_by })
      .returning('id');

    // incident.id is the actual number
    res.json({ id: incident.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// START SERVER
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
