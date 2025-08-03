const express = require('express');
const router = express.Router();
const db = require('../db'); // assuming you have db.js for MySQL connection

// GET all assets
router.get('/', (req, res) => {
    db.query('SELECT * FROM assets', (err, results) => {
        if (err) {
            console.error('Error fetching assets:', err);
            res.status(500).json({ error: 'Failed to fetch assets' });
        } else {
            res.json(results);
        }
    });
});

// POST add new asset
router.post('/', (req, res) => {
    const { ticker, name, asset_type, current_price } = req.body;
    const sql = 'INSERT INTO assets (ticker, name, asset_type, current_price) VALUES (?, ?, ?, ?)';
    db.query(sql, [ticker, name, asset_type, current_price], (err, result) => {
        if (err) {
            console.error('Error adding asset:', err);
            res.status(500).json({ error: 'Failed to add asset' });
        } else {
            res.status(201).json({ message: 'Asset added successfully', asset_id: result.insertId });
        }
    });
});

// GET a specific asset by ID
router.get('/:id', (req, res) => {
    const assetId = req.params.id;
    db.query('SELECT * FROM assets WHERE asset_id = ?', [assetId], (err, results) => {
        if (err) {
            console.error('Error fetching asset:', err);
            res.status(500).json({ error: 'Failed to fetch asset' });
        } else if (results.length === 0) {
            res.status(404).json({ error: 'Asset not found' });
        } else {
            res.json(results[0]);
        }
    });
});

// DELETE an asset by ID (optional)
router.delete('/:id', (req, res) => {
    const assetId = req.params.id;

    // Start by deleting related entries in child tables
    const deletePortfolioItems = 'DELETE FROM portfolio_items WHERE asset_id = ?';
    const deleteTransactions = 'DELETE FROM transactions WHERE asset_id = ?';
    const deleteAsset = 'DELETE FROM assets WHERE asset_id = ?';

    db.query(deletePortfolioItems, [assetId], (err1, result1) => {
        if (err1) {
            console.error('Error deleting from portfolio_items:', err1);
            return res.status(500).json({ error: 'Failed to delete related portfolio items' });
        }

        db.query(deleteTransactions, [assetId], (err2, result2) => {
            if (err2) {
                console.error('Error deleting from transactions:', err2);
                return res.status(500).json({ error: 'Failed to delete related transactions' });
            }

            db.query(deleteAsset, [assetId], (err3, result3) => {
                if (err3) {
                    console.error('Error deleting asset:', err3);
                    return res.status(500).json({ error: 'Failed to delete asset' });
                }

                res.json({ message: 'Asset and related data deleted successfully' });
            });
        });
    });
});
// assets.js



// PUT: Update an asset
router.put('/:id', (req, res) => {
    const assetId = req.params.id;
    const { ticker, name, asset_type, current_price } = req.body;

    // Basic validation
    if (!ticker || !name || !asset_type || current_price === undefined) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const query = `
        UPDATE assets 
        SET ticker = ?, name = ?, asset_type = ?, current_price = ? 
        WHERE asset_id = ?
    `;

    db.query(query, [ticker, name, asset_type, current_price, assetId], (err, result) => {
        if (err) {
            console.error('Error updating asset:', err);
            return res.status(500).json({ error: 'Failed to update asset' });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Asset not found' });
        }

        res.json({ message: 'Asset updated successfully!' });
    });
});




module.exports = router;
