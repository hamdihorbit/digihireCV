// 1. Importations
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
require('dotenv').config();

// Initialisation du serveur
const server = express();

// 2. Middleware
server.use(cors({
    origin: 'http://localhost:3000', // Autorise uniquement le frontend React
}));
server.use(bodyParser.json());
server.use(express.json()); // Activer JSON dans les requêtes

// 3. Connexion à MongoDB
mongoose.connect(process.env.DB, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.error('Erreur de connexion à MongoDB:', err));

// 4. Définir des routes
server.get('/', (req, res) => {
    res.send('Serveur opérationnel !');
});

// Importer les routes personnalisées
require('./routes')(server);

// 5. Lancement du serveur
const PORT = 5000;
server.listen(PORT, () => {
    console.log(`Serveur démarré : http://localhost:${PORT}`);
});
