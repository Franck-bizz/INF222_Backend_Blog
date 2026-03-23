# API Backend de Gestion de Blog - INF222

Ce projet est une API REST simple construite avec **Node.js** et **Express** pour la gestion d'articles de blog.

## Fonctionnalités
- **GET** `/api/articles` : Liste tous les articles.
- **GET** `/api/articles/:id` : Récupère un article par son ID.
- **POST** `/api/articles` : Ajoute un nouvel article.
- **PUT** `/api/articles/:id` : Modifie un article existant.
- **DELETE** `/api/articles/:id` : Supprime un article.
- **GET** `/api/articles/search?query=...` : Recherche dans les titres ou contenus.

## Installation et Lancement
1. Cloner le dépôt.
2. Installer les dépendances :
   ```bash
   npm install