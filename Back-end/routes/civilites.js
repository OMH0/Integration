const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM civilites');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    const { libelle, abreviation } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO civilites (libelle, abreviation) VALUES (?, ?)',
            [libelle, abreviation]
        );
        res.json({ id: result.insertId, libelle, abreviation });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    const { libelle, abreviation } = req.body;
    try {
        await pool.query('UPDATE civilites SET libelle = ?, abreviation = ? WHERE id = ?', [libelle, abreviation, req.params.id]);
        res.json({ message: 'Mis à jour' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM civilites WHERE id = ?', [req.params.id]);
        res.json({ message: 'Supprimé' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
