// 📁 routes/transactions.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// 🔹 GET all transactions
router.get('/', (req, res) => {
  const sql = 'SELECT transaction_id, asset_id, transaction_type, quantity, price, transaction_date FROM transactions';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// 🔹 GET single transaction by ID
router.get('/:id', (req, res) => {
  const transactionId = req.params.id;
  const sql = 'SELECT transaction_id, asset_id, transaction_type, quantity, price, transaction_date FROM transactions WHERE transaction_id = ?';
  db.query(sql, [transactionId], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.length === 0) return res.status(404).json({ message: 'Transaction not found' });
    res.json(result[0]);
  });
});

// 🔹 POST a new transaction
router.post('/', (req, res) => {
  const { asset_id, transaction_type, quantity, price, transaction_date } = req.body;

  if (!asset_id || !transaction_type || !quantity || !price || !transaction_date) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const sql = `
    INSERT INTO transactions (asset_id, transaction_type, quantity, price, transaction_date)
    VALUES (?, ?, ?, ?, ?)
  `;
  db.query(sql, [asset_id, transaction_type, quantity, price, transaction_date], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({
      transaction_id: result.insertId,
      asset_id,
      transaction_type,
      quantity,
      price,
      transaction_date
    });
  });
});

// 🔹 PUT (update) a transaction by ID
router.put('/:id', (req, res) => {
  const transactionId = req.params.id;
  const { asset_id, transaction_type, quantity, price, transaction_date } = req.body;

  if (!asset_id || !transaction_type || !quantity || !price || !transaction_date) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const sql = `
    UPDATE transactions
    SET asset_id = ?, transaction_type = ?, quantity = ?, price = ?, transaction_date = ?
    WHERE transaction_id = ?
  `;
  db.query(sql, [asset_id, transaction_type, quantity, price, transaction_date, transactionId], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    res.json({ success: true, message: 'Transaction updated successfully' });
  });
});

// 🔹 DELETE a transaction by ID
router.delete('/:id', (req, res) => {
  const transactionId = req.params.id;
  db.query('DELETE FROM transactions WHERE transaction_id = ?', [transactionId], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    res.json({ success: true, message: 'Transaction deleted successfully' });
  });
});

module.exports = router;
