# Make — Prototype

Marketplace open source de designs à fabriquer en atelier. Prototype desktop pour projet de fin d'études.

**URL démo jury :** [https://make.aymericfremont.com](https://make.aymericfremont.com)

## Stack

- Next.js 16 + TypeScript + Tailwind CSS v4
- GT Cinetype Trial (Regular, Mono, Light) — fichiers locaux
- Données seed JSON + `localStorage` pour les réservations

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) (desktop ≥ 1280px).

## Parcours démo

1. Accueil → **Parcourir nos designs**
2. Catalogue → choisir un produit
3. Page produit → sélectionner un atelier → **Réserver une séance d'initiation**
4. Booking → confirmer date/heure
5. Compte → design enregistré + téléchargement instructions

## Déploiement sur make.aymericfremont.com

### 1. Vercel

```bash
npx vercel
```

Connecter le dépôt GitHub à Vercel pour les déploiements automatiques.

### 2. Sous-domaine DNS

Dans le gestionnaire DNS de `aymericfremont.com` :

| Type | Nom | Valeur |
|------|-----|--------|
| CNAME | `make` | `cname.vercel-dns.com` |

(Vercel peut afficher une valeur différente dans **Project → Settings → Domains** — utiliser celle indiquée.)

### 3. Vercel — domaine custom

1. Project → **Settings** → **Domains**
2. Ajouter `make.aymericfremont.com`
3. Attendre la propagation DNS (quelques minutes à 48 h)

Pas de `basePath` Next.js nécessaire : le site est servi à la racine du sous-domaine.

### Note

`aymericfremont.com/make.fr` n'est pas une URL valide (`.fr` ressemble à un domaine). Utiliser `make.aymericfremont.com` ou `aymericfremont.com/make`.
