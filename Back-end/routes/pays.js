const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM pays');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    const { libelle, code } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO pays (libelle, code) VALUES (?, ?)',
            [libelle, code]
        );
        res.json({ id: result.insertId, libelle, code });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    const { libelle, code } = req.body;
    try {
        await pool.query('UPDATE pays SET libelle = ?, code = ? WHERE id = ?', [libelle, code, req.params.id]);
        res.json({ message: 'Mis à jour' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM pays WHERE id = ?', [req.params.id]);
        res.json({ message: 'Supprimé' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
