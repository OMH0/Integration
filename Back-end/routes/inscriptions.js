const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET toutes les inscriptions
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT i.*, e.nom, e.prenoms, p.libelle as parcours, 
                   a.libelle as annee_academique, d.libelle as decision
            FROM inscriptions i
            JOIN etudiants e ON i.etudiants_id = e.id
            JOIN parcours p ON i.parcours_id = p.id
            JOIN annee_academique a ON i.annee_academique_id = a.id
            JOIN decisions d ON i.decisions_id = d.id
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST créer une inscription
router.post('/', async (req, res) => {
    const { etudiants_id, parcours_id, annee_academique_id, decisions_id, date_inscription, montant_paye, statut_paiement } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO inscriptions (etudiants_id, parcours_id, annee_academique_id, decisions_id, date_inscription, montant_paye, statut_paiement) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [etudiants_id, parcours_id, annee_academique_id, decisions_id, date_inscription, montant_paye || 0, statut_paiement || 'impaye']
        );
        res.json({ id: result.insertId, etudiants_id, parcours_id, annee_academique_id, decisions_id, date_inscription, montant_paye, statut_paiement });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT mettre à jour une inscription
router.put('/:id', async (req, res) => {
    const { decisions_id, montant_paye, statut_paiement } = req.body;
    try {
        await pool.query(
            'UPDATE inscriptions SET decisions_id = ?, montant_paye = ?, statut_paiement = ? WHERE id = ?',
            [decisions_id, montant_paye, statut_paiement, req.params.id]
        );
        res.json({ message: 'Mis à jour avec succès' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE une inscription
router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM inscriptions WHERE id = ?', [req.params.id]);
        res.json({ message: 'Supprimé avec succès' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
