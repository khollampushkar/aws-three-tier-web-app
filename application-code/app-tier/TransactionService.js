
const dbcreds = require('./DbConfig');
const mysql = require('mysql');

const con = mysql.createConnection({
    host: dbcreds.DB_HOST,
    user: dbcreds.DB_USER,
    password: dbcreds.DB_PWD,
    database: dbcreds.DB_DATABASE
});

con.connect((err) => {
    if (err) {
        console.error('Database connection failed:', err.message);
        return;
    }

    console.log('Connected to the database successfully.');
});

function addTransaction(amount, desc, callback) {
    const sql = 'INSERT INTO transactions (amount, description) VALUES (?, ?)';

    con.query(sql, [amount, desc], (err, result) => {
        if (err) {
            return callback(err);
        }

        console.log('Transaction added successfully.');
        callback(null, result);
    });
}

function getAllTransactions(callback) {
    const sql = 'SELECT * FROM transactions';

    con.query(sql, (err, result) => {
        if (err) {
            return callback(err);
        }

        callback(null, result);
    });
}

function findTransactionById(id, callback) {
    const sql = 'SELECT * FROM transactions WHERE id = ?';

    con.query(sql, [id], (err, result) => {
        if (err) {
            return callback(err);
        }

        callback(null, result);
    });
}

function deleteAllTransactions(callback) {
    const sql = 'DELETE FROM transactions';

    con.query(sql, (err, result) => {
        if (err) {
            return callback(err);
        }

        callback(null, result);
    });
}

function deleteTransactionById(id, callback) {
    const sql = 'DELETE FROM transactions WHERE id = ?';

    con.query(sql, [id], (err, result) => {
        if (err) {
            return callback(err);
        }

        callback(null, result);
    });
}

module.exports = {
    addTransaction,
    getAllTransactions,
    findTransactionById,
    deleteAllTransactions,
    deleteTransactionById
};
