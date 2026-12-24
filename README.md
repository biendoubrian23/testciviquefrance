# 🇫🇷 Test Civique France

Plateforme d'apprentissage et de préparation à l'examen civique français.

## 🚀 Démarrage rapide

```bash
# Installation des dépendances
npm install

# Lancer en développement
npm run dev

# Build production
npm run build
```

## 📚 Documentation

Toute la documentation est disponible dans le dossier **[`docs/`](docs/)** :

- **[Guide de démarrage](docs/GUIDE_DEMARRAGE.md)** - Configuration complète du projet
- **[Audit de sécurité](docs/AUDIT_SITE_CIVIQUE.md)** - Analyse de sécurité et optimisations
- **[Sécurité Webhook Stripe](docs/SECURITE_WEBHOOK_STRIPE.md)** - Protection des webhooks
- **[Système d'examens](docs/SYSTEME_EXAMENS.md)** - Fonctionnement des 5 examens
- **[Configuration Stripe](docs/GUIDE_CONFIGURATION_STRIPE.md)** - Paiements et abonnements

👉 **[Voir l'index complet de la documentation](docs/README_DOCS.md)**

## 🛠️ Stack technique

- **Framework** : Next.js 16 (App Router, TypeScript), React 19
- **Base de données** : Supabase (PostgreSQL)
- **Paiement** : Stripe
- **Styling** : Tailwind CSS
- **Déploiement** : Cloudflare Workers, avec OpenNext

## 🔑 Variables d'environnement

Copier `.env.example` vers `.env.local` et remplir les valeurs :

```bash
cp .env.example .env.local
```

Variables nécessaires :
- Supabase (URL, clés anon et service)
- Stripe (clés publique, secrète, webhook secret)
- URL de l'application

## 📂 Structure du projet

```
testciviquefrance/
├── app/                # Pages Next.js (App Router)
├── components/         # Composants React
├── lib/               # Utilitaires, data, services
├── supabase/          # Scripts SQL et migrations
├── docs/              # 📚 Documentation complète
├── public/            # Assets statiques
└── scripts/           # Scripts d'optimisation
```

## 🚀 Déploiement

Chaque push sur `main` met en ligne deux Workers Cloudflare par GitHub Actions :

- le site (`wrangler.jsonc`, Worker `testcivique`) : `.github/workflows/cloudflare.yml` ;
- l'admin (`admin-dashboard/wrangler.jsonc`, Worker `testcivique-admin`), quand il change : `.github/workflows/cloudflare-admin.yml`.

Les `NEXT_PUBLIC_*` sont lues au build (secrets GitHub), toutes les autres clés sont des secrets du Worker (`wrangler secret put NOM`).
Ce que Cloudflare ne fait pas seul (en-têtes, images, sitemap des actualités, cron IndexNow) est dans `cloudflare/`.
Construire depuis le PC : `npm run cf:build -- --env <chemin d'un .env hors du dossier>`, puis `npm run cf:deploy`.

## 📝 Licence

© 2025 Test Civique France. Tous droits réservés.
