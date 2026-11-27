const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all records
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM records');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST a new record
router.post('/', async (req, res) => {
  const { title, category, description, status } = req.body;
  try {
    const queryText = 'INSERT INTO records(title, category, description, status) VALUES($1, $2, $3, $4) RETURNING *';
    const values = [title, category, description, status || 'Pending'];
    const result = await pool.query(queryText, values);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;