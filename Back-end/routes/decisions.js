const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM decisions');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    const { libelle, description } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO decisions (libelle, description) VALUES (?, ?)',
            [libelle, description]
        );
        res.json({ id: result.insertId, libelle, description });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    const { libelle, description } = req.body;
    try {
        await pool.query('UPDATE decisions SET libelle = ?, description = ? WHERE id = ?', [libelle, description, req.params.id]);
        res.json({ message: 'Mis à jour' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM decisions WHERE id = ?', [req.params.id]);
        res.json({ message: 'Supprimé' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
