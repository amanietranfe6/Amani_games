
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration
app.use(cors());
app.use(express.json({ limit: "2mb" }));

// Informations de la plateforme
const platform = {
  name: "AMANI GAMES",
  version: "1.0.0",
  description: "Plateforme de jeux et applications Android"
};

// Catalogue de démonstration
const games = [
  {
    id: 1,
    name: "Action Battle",
    category: "Action",
    type: "game",
    description: "Jeu d'action et d'aventure.",
    version: "1.0",
    size: "À renseigner",
    android: "À renseigner",
    downloadUrl: null
  },
  {
    id: 2,
    name: "Speed Racing",
    category: "Course",
    type: "game",
    description: "Jeu de course automobile.",
    version: "1.0",
    size: "À renseigner",
    android: "À renseigner",
    downloadUrl: null
  },
  {
    id: 3,
    name: "Photo Editor",
    category: "Photographie",
    type: "app",
    description: "Application de retouche photo.",
    version: "1.0",
    size: "À renseigner",
    android: "À renseigner",
    downloadUrl: null
  }
];

// Vérifier que le serveur fonctionne
app.get("/", (req, res) => {
  res.json({
    message: "Bienvenue sur le serveur AMANI GAMES !",
    status: "online"
  });
});

// Vérification de santé du serveur
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Le serveur AMANI GAMES fonctionne correctement."
  });
});

// Informations de la plateforme
app.get("/api", (req, res) => {
  res.json(platform);
});

// Afficher tous les jeux et applications
app.get("/api/apps", (req, res) => {
  res.json({
    success: true,
    total: games.length,
    apps: games
  });
});

// Rechercher un jeu ou une application
app.get("/api/apps/:id", (req, res) => {
  const item = games.find(
    game => game.id === Number(req.params.id)
  );

  if (!item) {
    return res.status(404).json({
      success: false,
      message: "Application introuvable."
    });
  }

  res.json({
    success: true,
    app: item
  });
});

// Route inconnue
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Cette adresse n'existe pas sur AMANI GAMES."
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`AMANI GAMES fonctionne sur le port ${PORT}`);
});
