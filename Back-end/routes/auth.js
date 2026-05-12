const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const ADMIN_EMAIL = 'admin@gmail.com';
const ADMIN_PASSWORD = 'admin123';

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    
    if (!email || !password) {
        return res.status(400).json({ message: 'Email et mot de passe requis' });
    }
    
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        const token = jwt.sign(
            { id: 1, email: ADMIN_EMAIL, role: 'admin' },
            process.env.JWT_SECRET || 'gestion-ecole-secret-key',
            { expiresIn: '24h' }
        );
        return res.json({
            token,
            user: { id: 1, nom: 'Administrateur', email: ADMIN_EMAIL, role: 'admin' }
        });
    }
    
    res.status(401).json({ message: 'Identifiants invalides' });
});

module.exports = router;