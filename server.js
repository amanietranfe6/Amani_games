
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "2mb" }));

// Afficher les fichiers du site
app.use(express.static(__dirname));

const platform = {
  name: "AMANI GAMES",
  version: "1.0.0",
  description: "Plateforme de jeux et applications Android"
};

const games = [
  {
    id: 1,
    name: "Action Battle",
    category: "Action",
    type: "jeu",
    description: "Jeu d'action et d'aventure.",
    version: "1.0",
    size: "À renseigner",
    android: "À renseigner",
    downloadUrl: null
  },
  {
    id: 2,
    name: "Courses de vitesse",
    category: "Course",
    type: "jeu",
    description: "Jeu de course automobile.",
    version: "1.0",
    size: "À renseigner",
    android: "À renseigner",
    downloadUrl: null
  },
  {
    id: 3,
    name: "Éditeur de photos",
    category: "Photographie",
    type: "app",
    description: "Application de retouche photo.",
    version: "1.0",
    size: "À renseigner",
    android: "À renseigner",
    downloadUrl: null
  }
];

// Page d'accueil
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Santé du serveur
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Le serveur AMANI GAMES fonctionne correctement."
  });
});

// Informations
app.get("/api", (req, res) => {
  res.json(platform);
});

// Catalogue
app.get("/api/apps", (req, res) => {
  res.json({
    success: true,
    total: games.length,
    apps: games
  });
});

// Détail d'une application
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
    message: "Adresse introuvable sur AMANI GAMES."
  });
});

app.listen(PORT, () => {
  console.log(`AMANI GAMES fonctionne sur le port ${PORT}`);
});
