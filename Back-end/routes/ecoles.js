const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM ecoles');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM ecoles WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Non trouvé' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    const { libelle, adresse, telephone, email } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO ecoles (libelle, adresse, telephone, email) VALUES (?, ?, ?, ?)',
            [libelle, adresse, telephone, email]
        );
        res.json({ id: result.insertId, libelle, adresse, telephone, email });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    const { libelle, adresse, telephone, email } = req.body;
    try {
        await pool.query('UPDATE ecoles SET libelle = ?, adresse = ?, telephone = ?, email = ? WHERE id = ?',
            [libelle, adresse, telephone, email, req.params.id]);
        res.json({ message: 'Mis à jour' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM ecoles WHERE id = ?', [req.params.id]);
        res.json({ message: 'Supprimé' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
