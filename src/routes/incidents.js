const express = require('express');
const router = express.Router();
const Incidents = require('../models/incidents');

// GET all incidents
router.get('/', async (req, res) => {
  try {
    const incidents = await Incidents.getAll();
    res.json(incidents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create new incident
router.post('/', async (req, res) => {
  try {
    const { title, description, reported_by } = req.body;

    const newIncident = await Incidents.create({
      title,
      description,
      reported_by
    });

    res.status(201).json(newIncident);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
