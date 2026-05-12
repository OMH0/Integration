const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET tous les années académiques
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM annee_academique');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET une année académique par ID
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM annee_academique WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Non trouvé' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST créer une année académique
router.post('/', async (req, res) => {
    const { libelle, date_debut, date_fin, est_active } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO annee_academique (libelle, date_debut, date_fin, est_active) VALUES (?, ?, ?, ?)',
            [libelle, date_debut, date_fin, est_active || 0]
        );
        res.json({ id: result.insertId, libelle, date_debut, date_fin, est_active });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT mettre à jour une année académique
router.put('/:id', async (req, res) => {
    const { libelle, date_debut, date_fin, est_active } = req.body;
    try {
        await pool.query(
            'UPDATE annee_academique SET libelle = ?, date_debut = ?, date_fin = ?, est_active = ? WHERE id = ?',
            [libelle, date_debut, date_fin, est_active, req.params.id]
        );
        res.json({ message: 'Mis à jour avec succès' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE une année académique
router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM annee_academique WHERE id = ?', [req.params.id]);
        res.json({ message: 'Supprimé avec succès' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
