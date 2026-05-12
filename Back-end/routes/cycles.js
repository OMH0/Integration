const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM cycles');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    const { libelle, duree_annees } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO cycles (libelle, duree_annees) VALUES (?, ?)',
            [libelle, duree_annees || 3]
        );
        res.json({ id: result.insertId, libelle, duree_annees });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    const { libelle, duree_annees } = req.body;
    try {
        await pool.query('UPDATE cycles SET libelle = ?, duree_annees = ? WHERE id = ?', [libelle, duree_annees, req.params.id]);
        res.json({ message: 'Mis à jour' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM cycles WHERE id = ?', [req.params.id]);
        res.json({ message: 'Supprimé' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
