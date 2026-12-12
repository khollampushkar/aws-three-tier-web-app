require('dotenv').config();
const transactionService = require('./TransactionService');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 4000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());

// HEALTH CHECK
app.get('/health', (req, res) => {
    res.status(200).json({
        message: 'Backend is healthy'
    });
});

// ADD TRANSACTION
app.post('/transaction', (req, res) => {
    const { amount, desc } = req.body;

    if (amount === undefined || !desc) {
        return res.status(400).json({
            message: 'Amount and description are required.'
        });
    }

    transactionService.addTransaction(amount, desc, (err, result) => {
        if (err) {
            console.error('Error adding transaction:', err.message);
            return res.status(500).json({
                message: 'Could not add transaction.'
            });
        }

        res.status(201).json({
            message: 'Transaction added successfully.',
            id: result.insertId
        });
    });
});

// GET ALL TRANSACTIONS
app.get('/transaction', (req, res) => {
    transactionService.getAllTransactions((err, results) => {
        if (err) {
            console.error('Error retrieving transactions:', err.message);
            return res.status(500).json({
                message: 'Could not retrieve transactions.'
            });
        }

        const transactionList = results.map(row => ({
            id: row.id,
            amount: row.amount,
            description: row.description
        }));

        res.status(200).json({
            result: transactionList
        });
    });
});

// DELETE ALL TRANSACTIONS
app.delete('/transaction', (req, res) => {
    transactionService.deleteAllTransactions((err, result) => {
        if (err) {
            console.error('Error deleting transactions:', err.message);
            return res.status(500).json({
                message: 'Could not delete transactions.'
            });
        }

        res.status(200).json({
            message: 'All transactions deleted successfully.'
        });
    });
});

// GET ONE TRANSACTION
app.get('/transaction/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: 'Invalid transaction ID.'
        });
    }

    transactionService.findTransactionById(id, (err, results) => {
        if (err) {
            console.error('Error retrieving transaction:', err.message);
            return res.status(500).json({
                message: 'Could not retrieve transaction.'
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: 'Transaction not found.'
            });
        }

        const row = results[0];

        res.status(200).json({
            id: row.id,
            amount: row.amount,
            description: row.description
        });
    });
});

// DELETE ONE TRANSACTION
app.delete('/transaction/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: 'Invalid transaction ID.'
        });
    }

    transactionService.deleteTransactionById(id, (err, result) => {
        if (err) {
            console.error('Error deleting transaction:', err.message);
            return res.status(500).json({
                message: 'Could not delete transaction.'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Transaction not found.'
            });
        }

        res.status(200).json({
            message: `Transaction ${id} deleted successfully.`
        });
    });
});

// START SERVER
app.listen(port, () => {
    console.log(`Backend app listening on port ${port}`);
});
