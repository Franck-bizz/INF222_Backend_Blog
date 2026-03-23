const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

app.use(bodyParser.json());

// Base de données fictive (Tableau d'objets)
let articles = [
    { 
        id: 1, 
        titre: "Introduction au web", 
        contenu: "Le backend est passionnant.", 
        auteur: "Charles", 
        date: "2026-03-18", 
        categorie: "Technologie", 
        tags: ["web", "débutant"] 
    }
];

// --- ROUTES DE L'API ---

// 1. LIRE TOUS LES ARTICLES (GET)
app.get('/api/articles', (req, res) => {
    res.status(200).json(articles);
});

// 2. LIRE UN ARTICLE UNIQUE PAR ID (GET)
app.get('/api/articles/:id', (req, res) => {
    const article = articles.find(a => a.id === parseInt(req.params.id));
    if (!article) return res.status(404).send("Article non trouvé");
    res.json(article);
});

// 3. CRÉER UN ARTICLE (POST)
app.post('/api/articles', (req, res) => {
    const { titre, contenu, auteur, date, categorie, tags } = req.body;
    
    // Validation simple
    if(!titre || !auteur) return res.status(400).send("Titre et Auteur obligatoires");

    const newArticle = {
        id: articles.length + 1,
        titre, contenu, auteur, date, categorie, tags
    };
    articles.push(newArticle);
    res.status(201).json({ message: "Article créé avec succès", id: newArticle.id });
});

// 4. MODIFIER UN ARTICLE (PUT)
app.put('/api/articles/:id', (req, res) => {
    const article = articles.find(a => a.id === parseInt(req.params.id));
    if (!article) return res.status(404).send("Article introuvable");

    Object.assign(article, req.body); // Met à jour les champs envoyés
    res.json({ message: "Article mis à jour !" });
});

// 5. SUPPRIMER UN ARTICLE (DELETE)
app.delete('/api/articles/:id', (req, res) => {
    const index = articles.findIndex(a => a.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send("Impossible de supprimer : ID inexistant");

    articles.splice(index, 1);
    res.json({ message: "Article supprimé avec succès" });
});

// 6. RECHERCHER PAR TEXTE (SEARCH)
app.get('/api/articles/search', (req, res) => {
    const query = req.query.query.toLowerCase();
    const result = articles.filter(a => 
        a.titre.toLowerCase().includes(query) || a.contenu.toLowerCase().includes(query)
    );
    res.json(result);
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});