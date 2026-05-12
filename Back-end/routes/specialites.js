const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM specialites');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    const { libelle, filieres_id, description } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO specialites (libelle, filieres_id, description) VALUES (?, ?, ?)',
            [libelle, filieres_id, description]
        );
        res.json({ id: result.insertId, libelle, filieres_id, description });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    const { libelle, filieres_id, description } = req.body;
    try {
        await pool.query('UPDATE specialites SET libelle = ?, filieres_id = ?, description = ? WHERE id = ?',
            [libelle, filieres_id, description, req.params.id]);
        res.json({ message: 'Mis à jour' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM specialites WHERE id = ?', [req.params.id]);
        res.json({ message: 'Supprimé' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
