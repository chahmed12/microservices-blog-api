const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Import des routes (Assurez-vous que le fichier routes/users.js existe bien !)
const userRoutes = require('./routes/users'); 

// Charger les variables d'environnement
dotenv.config();

const app = express();

// Middleware
app.use(express.json()); // Pour lire le JSON
app.use(cors()); // Pour accepter les requêtes externes

// Middleware de Debug (Très utile : il va afficher chaque requête reçue)
app.use((req, res, next) => {
  console.log(`[User Service] Reçu : ${req.method} ${req.url}`);
  next();
});

// --- ROUTES ---
// C'est ici que la magie opère.
// Toutes les requêtes commençant par /api/users iront dans userRoutes
app.use('/api/users', userRoutes); 

// Route de santé (Health Check)
app.get('/', (req, res) => {
  res.send('User Service est opérationnel !');
});

// Connexion à MongoDB et Démarrage
const connectDB = async () => {
  try {
    // Vérification que l'URI est bien là
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI est manquant dans le fichier .env");
    }
    
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connecté: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Erreur MongoDB: ${error.message}`);
    process.exit(1);
  }
};

const PORT = process.env.PORT || 3001;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`User Service tourne sur le port ${PORT}`);
  });
});