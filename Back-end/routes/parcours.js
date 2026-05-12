const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM parcours');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    const { libelle, specialites_id, niveaux_id, credits_requis } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO parcours (libelle, specialites_id, niveaux_id, credits_requis) VALUES (?, ?, ?, ?)',
            [libelle, specialites_id, niveaux_id, credits_requis || 30]
        );
        res.json({ id: result.insertId, libelle, specialites_id, niveaux_id, credits_requis });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    const { libelle, specialites_id, niveaux_id, credits_requis } = req.body;
    try {
        await pool.query('UPDATE parcours SET libelle = ?, specialites_id = ?, niveaux_id = ?, credits_requis = ? WHERE id = ?',
            [libelle, specialites_id, niveaux_id, credits_requis, req.params.id]);
        res.json({ message: 'Mis à jour' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM parcours WHERE id = ?', [req.params.id]);
        res.json({ message: 'Supprimé' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
