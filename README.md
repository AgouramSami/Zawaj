# Petites Annonces Zawaj

> Plateforme web d'aide au mariage pour la communauté musulmane salafie, basée sur un système d'annonces modérées et de mise en relation via intermédiaires.

**Bismillah.**

## Code applicatif (monorepo)

| Chemin | Rôle |
|--------|------|
| `apps/web` | Next.js 15, Auth.js v5, Tailwind 4 |
| `packages/db` | Schéma Prisma, migrations, client |
| `packages/config` | `tsconfig` partagé |
| `docs/` | Cahier des charges, architecture, DA, légal, chiffrage |

Prérequis : **Node 22+**, **pnpm** (ou `npx pnpm@9.15.1`).

```bash
cp .env.example .env
# Renseigner DATABASE_URL, AUTH_SECRET puis :
pnpm install
pnpm --filter @zawaj/db prisma migrate dev
pnpm dev
pnpm verify
```

En CI, les secrets sont fournis par les variables d'environnement (voir `.github/workflows/ci.yml`).

**Note** : l'administration est exposée sous **`/admin/...`** (ex. `/admin/faq`) pour ne pas confondre avec les pages publiques du même nom.

## Sommaire des livrables (conception)

| # | Document | Auteur (rôle) | Pour qui |
|---|----------|---------------|----------|
| 01 | [Cahier des charges fonctionnel](./docs/01-cahier-des-charges.md) | Tech Lead / Product | Toute l'équipe, gérante |
| 02 | [Architecture technique](./docs/02-architecture-technique.md) | Tech Lead | Développeurs |
| 03 | [Cybersécurité & RGPD](./docs/03-cybersecurite-rgpd.md) | Expert sécurité / DPO | Développeurs, gérante |
| 04 | [Direction artistique](./docs/04-direction-artistique.md) | Directeur artistique | Designers, devs front |
| 05 | [UX / UI](./docs/05-ux-ui.md) | UX/UI Designer | Designers, devs front |
| 06 | [Brand content & ton éditorial](./docs/06-brand-content.md) | Brand content / copywriter | Gérante, rédacteurs |
| 07 | [Chiffrage / devis](./docs/07-chiffrage-devis-client.md) | · | Commercial |
| · | [`CLAUDE.md`](./CLAUDE.md) | · | IA assistant·e codeur·euse |

## Comment lire ce dossier

- **Tu es la gérante (porteuse du projet)** → commence par `docs/01-cahier-des-charges.md` puis `docs/06-brand-content.md`.
- **Tu es développeur·euse** → `docs/01` → `docs/02` → `docs/03` → `CLAUDE.md`.
- **Tu es designer** → `docs/01` → `docs/04` → `docs/05` → `docs/06`.
- **Tu es une IA chargée d'écrire du code** → lis `CLAUDE.md` en premier, c'est le contrat.

## Principes directeurs (à ne jamais perdre de vue)

1. **Le respect du cadre religieux est non-négociable.** Aucune fonctionnalité ne doit créer la possibilité d'une communication directe homme/femme sur la plateforme.
2. **La gérante est l'autorité.** Toute publication ou modification de profil passe par sa validation.
3. **La sobriété prime sur l'effet.** Un site élégant, lisible, calme, pas un site « moderne pour le plaisir d'être moderne ».
4. **La donnée des membres est sensible.** Religion, ethnicité, situation matrimoniale : on traite ça comme un dossier médical.
5. **Mobile-first.** La cible utilise majoritairement WhatsApp aujourd'hui, donc le smartphone.

## Stack retenue (résumé)

- **Front** : Next.js 15 (App Router) + TypeScript + Tailwind CSS 4
- **Back** : Server Actions / API Routes + Prisma ORM
- **Base de données** : PostgreSQL (Supabase ou Neon)
- **Authentification** : Auth.js v5 + Argon2id
- **Email transactionnel** : Resend (à brancher)
- **Hébergement** : Vercel + Supabase managed

Détails complets dans `docs/02-architecture-technique.md`.

## Glossaire

| Terme | Sens dans ce projet |
|-------|---------------------|
| **Zawaj** | Mariage (arabe). Nom du site. |
| **Hijrah** | Émigration d'un pays non-musulman vers un pays musulman. |
| **Minhaj salafi** | Méthodologie religieuse spécifique suivie par la communauté cible. |
| **Intermédiaire** | Personne de confiance (frère/sœur biologique, etc.) qui sert de relais entre une candidate et un candidat. **Indispensable au protocole**. |
| **Mise en relation** | Action de demander à entrer en contact avec l'intermédiaire d'un profil. |
| **Gérante** | Administratrice de la plateforme, qui valide tout. |
| **Membre** | Utilisateur·rice inscrit·e ayant un profil publié. |

---

*BarakAllâhu fîkum.*
