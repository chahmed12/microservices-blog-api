# 🚀 Projet Blog Microservices

Une application de blog backend construite avec une architecture microservices, utilisant Node.js, Express et une API Gateway.

## 🏗️ Architecture

Le projet est divisé en plusieurs services distincts :

| Service | Port | Description |
| :--- | :--- | :--- |
| **API Gateway** | `3000` | Point d'entrée unique. Redirige les requêtes vers les microservices. |
| **User Service** | `3001` | Gère l'inscription, la connexion (JWT) et les profils. |
| **Post Service** | `3002` | Gère la création, la lecture et la suppression des articles. |
| **Comment Service** | `3003` | Gère les commentaires liés aux articles. |

## 🛠️ Technologies

* **Runtime:** Node.js
* **Framework:** Express.js
* **Base de données:** MongoDB (Mongoose)
* **Sécurité:** JWT (JSON Web Tokens), Bcryptjs
* **Proxy:** http-proxy-middleware

## ⚙️ Installation et Démarrage

### Prérequis
* Node.js installé
* MongoDB (local ou Atlas) en cours d'exécution

### 1. Installation des dépendances
Il faut installer les paquets pour **chaque** dossier (gateway et services).

```bash
# Dans chaque dossier (api-gateway, user-service, etc.) lancez :
npm install