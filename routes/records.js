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

// GET single record by ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM records WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Record not found" });
    }
    res.json(result.rows[0]);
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

// PUT update an existing record (Fixes editing)
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, category, description, status } = req.body;
  try {
    const queryText = 'UPDATE records SET title = $1, category = $2, description = $3, status = $4 WHERE id = $5 RETURNING *';
    const values = [title, category, description, status, id];
    const result = await pool.query(queryText, values);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Record not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE a record
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM records WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Record not found" });
    }
    res.json({ message: "Record deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;