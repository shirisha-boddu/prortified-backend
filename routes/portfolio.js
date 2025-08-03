// 📁 routes/portfolio.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all portfolio items
router.get('/', (req, res) => {
  db.query('SELECT * FROM portfolio_items', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});
// GET one specific portfolio items
router.get('/:id', (req, res) => {
    const assetId = req.params.id;
    db.query('SELECT * FROM assets WHERE asset_id = ?', [assetId], (err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    });
});
  

// POST new portfolio item
router.post('/', (req, res) => {
  const { asset_id, quantity, avg_buy_price, purchase_date } = req.body;
  const sql = 'INSERT INTO portfolio_items (asset_id, quantity, avg_buy_price, purchase_date) VALUES (?, ?, ?, ?)';
  db.query(sql, [asset_id, quantity, avg_buy_price, purchase_date], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ item_id: result.insertId, ...req.body });
  });
});

// PUT update portfolio item
router.put('/:item_id', (req, res) => {
  const { item_id } = req.params;
  const { asset_id, quantity, avg_buy_price, purchase_date } = req.body;

  const sql = `
    UPDATE portfolio_items 
    SET asset_id = ?, quantity = ?, avg_buy_price = ?, purchase_date = ?
    WHERE item_id = ?
  `;

  db.query(sql, [asset_id, quantity, avg_buy_price, purchase_date, item_id], (err, result) => {
    if (err) {
      console.error('Error updating portfolio item:', err);
      return res.status(500).send({ error: 'Failed to update portfolio item' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).send({ error: 'Portfolio item not found' });
    }

    res.json({ message: 'Portfolio item updated successfully', item_id });
  });
});

// DELETE a portfolio item
router.delete('/:item_id', (req, res) => {
  const { item_id } = req.params;
  db.query('DELETE FROM portfolio_items WHERE item_id = ?', [item_id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ success: true, deletedId: item_id });
  });
});

module.exports = router;
