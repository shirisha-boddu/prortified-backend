// 📁 routes/performance.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// 🔹 GET all performance snapshots
router.get('/', (req, res) => {
  db.query('SELECT * FROM performance_snapshots ORDER BY ss_date DESC', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// 🔹 GET single snapshot by ID
router.get('/:id', (req, res) => {
  const snapshotId = req.params.id;
  db.query('SELECT * FROM performance_snapshots WHERE ss_id = ?', [snapshotId], (err, result) => {
    if (err) return res.status(500).send(err);
    if (result.length === 0) return res.status(404).json({ message: 'Snapshot not found' });
    res.json(result[0]);
  });
});

// 🔹 POST a new snapshot
router.post('/', (req, res) => {
  const { ss_date, total_value, cash_balance } = req.body;
  const sql = `
    INSERT INTO performance_snapshots (ss_date, total_value, cash_balance)
    VALUES (?, ?, ?)
  `;
  db.query(sql, [ss_date, total_value, cash_balance], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ ss_id: result.insertId, ...req.body });
  });
});

// 🔹 PUT (update) a snapshot by ID
router.put('/:id', (req, res) => {
  const snapshotId = req.params.id;
  const { ss_date, total_value, cash_balance } = req.body;
  const sql = `
    UPDATE performance_snapshots
    SET ss_date = ?, total_value = ?, cash_balance = ?
    WHERE ss_id = ?
  `;
  db.query(sql, [ss_date, total_value, cash_balance, snapshotId], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ success: true, message: 'Snapshot updated successfully' });
  });
});

// 🔹 DELETE a snapshot by ID
router.delete('/:id', (req, res) => {
  const snapshotId = req.params.id;
  db.query('DELETE FROM performance_snapshots WHERE ss_id = ?', [snapshotId], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ success: true, message: 'Snapshot deleted successfully' });
  });
});

module.exports = router;
