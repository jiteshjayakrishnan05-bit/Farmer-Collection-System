const connection = require("../config/db");

// Get all collection records
const getAllCollections = (req, res) => {
    const sql = `
        SELECT
            c.entry_id,
            c.member_id,
            m.member_name,
            c.produce,
            c.quantity_kg,
            c.rate,
            c.amount,
            c.date,
            c.payment_status
        FROM collections c
        JOIN members m
        ON c.member_id = m.member_id
        ORDER BY c.entry_id;
    `;

    connection.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.status(200).json(results);
    });
};
// Get a single collection by entry_id
const getCollectionById = (req, res) => {
    const { id } = req.params;

    const sql = `
        SELECT
            c.entry_id,
            c.member_id,
            m.member_name,
            c.produce,
            c.quantity_kg,
            c.rate,
            c.amount,
            c.date,
            c.payment_status
        FROM collections c
        JOIN members m
        ON c.member_id = m.member_id
        WHERE c.entry_id = ?;
    `;

    connection.query(sql, [id], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Database Error"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Collection not found"
            });
        }

        res.status(200).json(results[0]);
    });
};

// Add a new collection
const addCollection = (req, res) => {

    const {
        member_id,
        produce,
        quantity_kg,
        rate,
        date,
        payment_status
    } = req.body;

    // Simple validation
    if (
        !member_id ||
        !produce ||
        !quantity_kg ||
        !rate ||
        !date ||
        !payment_status
    ) {
        return res.status(400).json({
            message: "All fields are required."
        });
    }

    // Calculate amount automatically
    const amount = quantity_kg * rate;

    const sql = `
        INSERT INTO collections
        (member_id, produce, quantity_kg, rate, amount, date, payment_status)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    connection.query(
        sql,
        [
            member_id,
            produce,
            quantity_kg,
            rate,
            amount,
            date,
            payment_status
        ],
        (err, result) => {

            if (err) {
                console.error(err);

                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.status(201).json({
                message: "Collection added successfully!",
                entry_id: result.insertId
            });

        }
    );
};

// Update an existing collection
const updateCollection = (req, res) => {

    const { id } = req.params;

    const {
        member_id,
        produce,
        quantity_kg,
        rate,
        date,
        payment_status
    } = req.body;

    // Validation
    if (
        !member_id ||
        !produce ||
        !quantity_kg ||
        !rate ||
        !date ||
        !payment_status
    ) {
        return res.status(400).json({
            message: "All fields are required."
        });
    }

    // Calculate amount automatically
    const amount = quantity_kg * rate;

    const sql = `
        UPDATE collections
        SET
            member_id = ?,
            produce = ?,
            quantity_kg = ?,
            rate = ?,
            amount = ?,
            date = ?,
            payment_status = ?
        WHERE entry_id = ?;
    `;

    connection.query(
        sql,
        [
            member_id,
            produce,
            quantity_kg,
            rate,
            amount,
            date,
            payment_status,
            id
        ],
        (err, result) => {

            if (err) {
                console.error(err);

                return res.status(500).json({
                    message: "Database Error"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Collection not found"
                });
            }

            res.status(200).json({
                message: "Collection updated successfully!"
            });

        }
    );
};

// Delete a collection
const deleteCollection = (req, res) => {

    const { id } = req.params;

    const sql = `
        DELETE FROM collections
        WHERE entry_id = ?;
    `;

    connection.query(sql, [id], (err, result) => {

        if (err) {
            console.error(err);

            return res.status(500).json({
                message: "Database Error"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Collection not found"
            });
        }

        res.status(200).json({
            message: "Collection deleted successfully!"
        });

    });

};

module.exports = {
    getAllCollections,
    getCollectionById,
    addCollection,
    updateCollection,
    deleteCollection
};