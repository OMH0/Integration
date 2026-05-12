const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET tous les étudiants
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT e.*, c.libelle as civilite, p.libelle as pays
            FROM etudiants e
            LEFT JOIN civilites c ON e.civilites_id = c.id
            LEFT JOIN pays p ON e.pays_id = p.id
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET un étudiant par ID
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT e.*, c.libelle as civilite, p.libelle as pays
            FROM etudiants e
            LEFT JOIN civilites c ON e.civilites_id = c.id
            LEFT JOIN pays p ON e.pays_id = p.id
            WHERE e.id = ?
        `, [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Non trouvé' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST créer un étudiant
router.post('/', async (req, res) => {
    const { nom, prenoms, pays_id, civilites_id, date_naissance, email, telephone } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO etudiants (nom, prenoms, pays_id, civilites_id, date_naissance, email, telephone) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [nom, prenoms, pays_id, civilites_id, date_naissance, email, telephone]
        );
        res.json({ id: result.insertId, nom, prenoms, pays_id, civilites_id, date_naissance, email, telephone });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT mettre à jour un étudiant
router.put('/:id', async (req, res) => {
    const { nom, prenoms, pays_id, civilites_id, date_naissance, email, telephone } = req.body;
    try {
        await pool.query(
            'UPDATE etudiants SET nom = ?, prenoms = ?, pays_id = ?, civilites_id = ?, date_naissance = ?, email = ?, telephone = ? WHERE id = ?',
            [nom, prenoms, pays_id, civilites_id, date_naissance, email, telephone, req.params.id]
        );
        res.json({ message: 'Mis à jour avec succès' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE un étudiant
router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM etudiants WHERE id = ?', [req.params.id]);
        res.json({ message: 'Supprimé avec succès' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
