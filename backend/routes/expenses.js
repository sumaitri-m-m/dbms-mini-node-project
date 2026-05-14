const express = require('express');

const router = express.Router();

const db = require('../db');


// GET all expenses
router.get('/', (req, res) => {

    const sql = 'SELECT * FROM expenses';

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);
    });
});


// ADD expense
router.post('/', (req, res) => {

    const { title, amount, category, expense_date } = req.body;
    console.log('in expense insert screen');

    const sql = `
        INSERT INTO expenses
        (title, amount, category, expense_date)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [title, amount, category, expense_date],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: 'Expense added successfully'
            });
        }
    );
});


// DELETE expense
router.delete('/:id', (req, res) => {

    const sql = 'DELETE FROM expenses WHERE id = ?';

    db.query(sql, [req.params.id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: 'Expense deleted'
        });
    });
});

module.exports = router;