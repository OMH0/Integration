require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authenticateToken = require('./middleware/auth');
const app = express();

const corsOptions = {
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

// Routes d'authentification (sans protection)
app.use('/api/auth', require('./routes/auth'));

// Routes protégées par authentification
app.use('/api/annee-academique', authenticateToken, require('./routes/annee_academique'));
app.use('/api/civilites', authenticateToken, require('./routes/civilites'));
app.use('/api/cycles', authenticateToken, require('./routes/cycles'));
app.use('/api/decisions', authenticateToken, require('./routes/decisions'));
app.use('/api/ecoles', authenticateToken, require('./routes/ecoles'));
app.use('/api/filieres', authenticateToken, require('./routes/filieres'));
app.use('/api/specialites', authenticateToken, require('./routes/specialites'));
app.use('/api/niveaux', authenticateToken, require('./routes/niveaux'));
app.use('/api/parcours', authenticateToken, require('./routes/parcours'));
app.use('/api/pays', authenticateToken, require('./routes/pays'));
app.use('/api/etudiants', authenticateToken, require('./routes/etudiants'));
app.use('/api/inscriptions', authenticateToken, require('./routes/inscriptions'));

const PORT = process.env.PORT || 5001;
app.listen(PORT, (err) => {
  if (err) {
    console.error(`Impossible de démarrer le serveur sur le port ${PORT}: ${err.message}`);
    process.exitCode = 1;
    return;
  }

  console.log(`Serveur backend démarré sur http://localhost:${PORT}`);
});
