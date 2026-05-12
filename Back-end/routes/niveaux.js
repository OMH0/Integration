const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM niveaux');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    const { libelle, ordre, cycles_id } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO niveaux (libelle, ordre, cycles_id) VALUES (?, ?, ?)',
            [libelle, ordre, cycles_id]
        );
        res.json({ id: result.insertId, libelle, ordre, cycles_id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    const { libelle, ordre, cycles_id } = req.body;
    try {
        await pool.query('UPDATE niveaux SET libelle = ?, ordre = ?, cycles_id = ? WHERE id = ?',
            [libelle, ordre, cycles_id, req.params.id]);
        res.json({ message: 'Mis à jour' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM niveaux WHERE id = ?', [req.params.id]);
        res.json({ message: 'Supprimé' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
