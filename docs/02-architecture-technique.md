# 02. Architecture technique

> Vue Tech Lead. Tout ce qui ne relève pas du choix de techno est un détail d'implémentation.

---

## 1. Principes d'architecture

1. **Boring tech is good tech.** On choisit du Next.js + PostgreSQL + Prisma, éprouvé, documenté, recrutable.
2. **Server-first.** Toute règle métier critique (cloisonnement, modération, timing) est appliquée côté serveur. Le client peut être désactivé / modifié, on ne lui fait pas confiance.
3. **Une seule source de vérité.** Le schéma Prisma est le contrat. Pas de duplication entre BDD et types front.
4. **Migrations versionnées.** `prisma migrate` en CI, jamais d'altération manuelle de schéma.
5. **Idempotence.** Toute action critique (envoi mail, validation) peut être rejouée sans effet de bord.
6. **Observabilité dès J1.** Logs structurés + Sentry + métriques business.

## 2. Stack retenue

### 2.1 Choix principaux

| Couche | Choix | Justification |
|--------|-------|---------------|
| Framework | **Next.js 15 (App Router)** | SSR/RSC pour la perf, déploiement Vercel one-click, écosystème mature. |
| Langage | **TypeScript strict** | Réduction des bugs, refactor safe sur un projet à règles métier denses. |
| Styling | **Tailwind CSS 4** + **shadcn/ui** | Vélocité, cohérence, sortie HTML propre, contrôle fin. |
| ORM | **Prisma 6** | Migrations propres, type-safety, RLS via Supabase compatible. |
| BDD | **PostgreSQL 16** (Supabase ou Neon) | Robuste, RLS, full-text search natif, JSONB pour les champs ouverts. |
| Auth | **Auth.js v5** (NextAuth) | Pluggable, support TOTP 2FA, sessions JWT ou DB. |
| Email | **Resend** | DX excellente, prix raisonnable, DKIM/SPF/DMARC simples. |
| Stockage | Aucun fichier utilisateur en V1 (pas de photo) | · |
| Captcha | **Cloudflare Turnstile** | RGPD-friendly, sans cookies tiers, gratuit. |
| Monitoring erreurs | **Sentry** | Standard, plan gratuit suffisant. |
| Logs | **Axiom** ou logs Vercel | Structurés JSON, recherche rapide. |
| Tests | **Vitest** + **Playwright** | Unit + E2E, bonne intégration Next.js. |
| Hébergement | **Vercel** (front + API) + **Supabase** (BDD + storage) | Free tier exploitable, scaling facile, EU regions disponibles. |

### 2.2 Alternatives considérées et écartées

- **Firebase** : verrouille sur Google, NoSQL inadapté à ce schéma fortement relationnel, RGPD plus complexe.
- **WordPress + plugins** : aucun plugin sérieux ne couvre les règles métier (cloisonnement par genre + double validation), et la dette technique serait lourde.
- **Solutions no-code (Bubble, Adalo)** : hébergement hors UE, peu de contrôle sur les règles de sécurité, coût qui explose au volume.
- **Ruby on Rails** : très bon choix fonctionnellement, mais l'équipe pressentie (probablement freelance / petite) sera plus à l'aise sur la stack JS.

## 3. Schéma d'architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                          Cloudflare                             │
│           (DNS + Turnstile captcha + WAF basique)               │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                ┌──────────────▼───────────────┐
                │         Vercel Edge          │
                │  (Next.js 15, App Router)    │
                │  - Pages publiques (RSC)     │
                │  - Server Actions            │
                │  - API Routes (/api/*)       │
                └──────┬─────────────┬─────────┘
                       │             │
              ┌────────▼──────┐  ┌───▼────────┐
              │   Supabase    │  │   Resend    │
              │  PostgreSQL   │  │   (email)   │
              │  + RLS + Auth │  │             │
              │  EU region    │  │             │
              └───────────────┘  └─────────────┘
                       │
              ┌────────▼──────┐
              │     Sentry    │
              │   + Axiom     │
              └───────────────┘
```

## 4. Modèle de données

### 4.1 Schéma Prisma (extrait commenté)

```prisma
// Genre, enum strict, jamais nullable
enum Gender {
  MALE
  FEMALE
}

// Cycle de vie d'un profil
enum ProfileStatus {
  PENDING       // inscription soumise, en attente de validation
  PUBLISHED     // visible aux membres du genre opposé
  PAUSED        // temporairement masqué (V2)
  DEACTIVATED   // désactivé par admin ou par le membre
  REJECTED      // refusé par admin
}

// Statut matrimonial, autorise plusieurs valeurs simultanées
enum MaritalStatus {
  NEVER_MARRIED
  PREVIOUSLY_MARRIED
  CURRENTLY_MARRIED  // pour polygamie côté homme
}

// Hijrah, dimension importante du minhaj salafi
enum HijrahStatus {
  ALREADY_DONE
  WANTS_VERY_SHORT_TERM
  WANTS_MID_OR_LONG_TERM
  NO
  NEVER
}

// Compte, données d'authentification
model User {
  id                   String       @id @default(cuid())
  memberNumber         Int          @unique           // identifiant public
  email                String       @unique
  emailVerifiedAt      DateTime?
  passwordHash         String?                       // null tant que non activé
  totpSecret           String?                       // 2FA optionnel pour membres, OBLIGATOIRE pour admin
  role                 Role         @default(MEMBER)
  gender               Gender                        // immuable après inscription
  createdAt            DateTime     @default(now())
  lastLoginAt          DateTime?
  failedLoginAttempts  Int          @default(0)
  lockedUntil          DateTime?

  profile              Profile?
  notifications        Notification[]
  contactRequestsSent     ContactRequest[]  @relation("Requester")
  contactRequestsReceived ContactRequest[]  @relation("Recipient")
  auditLogs            AuditLog[]

  @@index([gender])
  @@index([memberNumber])
}

enum Role {
  MEMBER
  ADMIN
}

// Profil, donnée publique aux membres du genre opposé
model Profile {
  id                       String         @id @default(cuid())
  userId                   String         @unique
  user                     User           @relation(fields: [userId], references: [id], onDelete: Cascade)
  status                   ProfileStatus  @default(PENDING)

  // Section "Ce que je recherche"
  searchEthnicities        String[]
  searchAgeMin             Int
  searchAgeMax             Int
  searchMaritalStatuses    MaritalStatus[]
  searchWantsChildren      Boolean?
  searchHasChildrenOk      Boolean?
  searchLocation           String?
  searchHijrah             String?         // texte libre "où et quand"
  searchPhysique           String?         // mince / normal / forte / peu importe

  // Section "Informations sur moi"
  ethnicities              String[]
  ageRange                 String          // ex: "26-30"
  maritalStatus            MaritalStatus
  childrenCount            Int             @default(0)
  grewUpLocation           String
  currentLocation          String
  hijrahStatus             HijrahStatus
  hijrahDetails            String?
  willingToRelocate        Boolean
  scholarsFollowed         String          @db.Text
  studentsRecommended      String?         @db.Text
  outdoorClothing          String          // habillement de sortie
  height                   Int?            // cm, uniquement pour femmes
  job                      String
  whyMarry                 String          @db.Text
  intermediaryDetails      String          @db.Text  // libre + format encadré
  additionalNotes          String?         @db.Text

  isOnSalafiMinhaj         Boolean
  agreedToRulesAt          DateTime
  rulesVersionAtSignup     String          // ex: "2026-04"

  publishedAt              DateTime?
  rejectionReason          String?

  createdAt                DateTime        @default(now())
  updatedAt                DateTime        @updatedAt

  pendingEdit              ProfileEdit?
  visits                   ProfileVisit[]  @relation("VisitedProfile")

  @@index([status])
  @@index([userId])
}

// Une modification en attente, on garde l'ancien profil en ligne
model ProfileEdit {
  id            String         @id @default(cuid())
  profileId     String         @unique
  profile       Profile        @relation(fields: [profileId], references: [id], onDelete: Cascade)
  diff          Json           // diff structuré champ par champ
  status        EditStatus     @default(PENDING_EDIT)
  submittedAt   DateTime       @default(now())
  reviewedAt    DateTime?
  reviewerNote  String?
}

enum EditStatus {
  PENDING_EDIT
  APPROVED
  REJECTED
}

// Visite, pour le filtre "jamais visité"
model ProfileVisit {
  id              String   @id @default(cuid())
  visitorUserId   String
  visitedProfileId String
  visitedAt       DateTime @default(now())

  visitedProfile  Profile  @relation("VisitedProfile", fields: [visitedProfileId], references: [id], onDelete: Cascade)

  @@unique([visitorUserId, visitedProfileId])
  @@index([visitorUserId])
  @@index([visitedProfileId])
}

// Demande de mise en relation
model ContactRequest {
  id             String                @id @default(cuid())
  requesterId    String                // celui qui demande
  recipientId    String                // celui qui reçoit
  requester      User                  @relation("Requester", fields: [requesterId], references: [id])
  recipient      User                  @relation("Recipient", fields: [recipientId], references: [id])

  status         ContactRequestStatus  @default(PENDING)
  decisionType   ContactDecision?
  intermediaryShared String?           // contact donné par le destinataire
  reciprocalIntermediary String?       // si "j'accepte mais pas d'intermédiaire" → contact donné en retour

  createdAt      DateTime              @default(now())
  decidedAt      DateTime?
  closedAt       DateTime?

  @@unique([requesterId, recipientId]) // une seule demande active par couple
  @@index([recipientId, status])
  @@index([requesterId, status])
}

enum ContactRequestStatus {
  PENDING                    // attend la réponse du destinataire
  AWAITING_REQUESTER_REPLY   // destinataire a accepté sans intermédiaire, on attend retour du demandeur
  ACCEPTED                   // contact échangé
  DECLINED                   // refusé
  CLOSED                     // les deux n'ont pas d'intermédiaire
}

enum ContactDecision {
  ACCEPT_WITH_INTERMEDIARY
  ACCEPT_WITHOUT_INTERMEDIARY
  DECLINE
}

// Notification in-app (et déclencheur d'email)
model Notification {
  id        String              @id @default(cuid())
  userId    String
  user      User                @relation(fields: [userId], references: [id], onDelete: Cascade)
  type      NotificationType
  payload   Json
  readAt    DateTime?
  createdAt DateTime            @default(now())

  @@index([userId, readAt])
}

enum NotificationType {
  REGISTRATION_APPROVED
  REGISTRATION_REJECTED
  EDIT_APPROVED
  EDIT_REJECTED
  CONTACT_REQUEST_RECEIVED
  CONTACT_REQUEST_REPLIED
  CONTACT_REQUEST_NEEDS_RECIPROCITY
  ACCOUNT_LOCKED
}

// Page FAQ éditable par admin
model FaqEntry {
  id        String   @id @default(cuid())
  question  String
  answer    String   @db.Text
  order     Int
  published Boolean  @default(true)
  updatedAt DateTime @updatedAt
}

// Règlement versionné
model RulesVersion {
  id         String   @id @default(cuid())
  version    String   @unique             // ex: "2026-04"
  content    String   @db.Text
  publishedAt DateTime @default(now())
  isCurrent  Boolean  @default(false)
}

// Inbox des messages de contact (formulaire public)
model ContactMessage {
  id        String   @id @default(cuid())
  name      String
  email     String
  subject   String
  message   String   @db.Text
  ipHash    String                                    // pour anti-spam
  createdAt DateTime @default(now())
  readAt    DateTime?
}

// Audit log, toute action sensible
model AuditLog {
  id         String   @id @default(cuid())
  userId     String?
  user       User?    @relation(fields: [userId], references: [id])
  actorRole  Role
  action     String                                   // ex: "profile.approve", "profile.reject"
  targetType String?
  targetId   String?
  metadata   Json?
  ipHash     String?
  userAgent  String?
  createdAt  DateTime @default(now())

  @@index([userId])
  @@index([action])
  @@index([createdAt])
}
```

### 4.2 Index et performances

- Index composite `(gender, status)` sur `User` pour la liste des profils.
- Index `(visitorUserId)` sur `ProfileVisit` pour le filtre « jamais visité ».
- Index `(recipientId, status)` sur `ContactRequest` pour la liste des demandes reçues.
- Vue matérialisée `published_profiles` rafraîchie à chaque validation pour la grille de recherche.
- Recherche full-text PG (`tsvector`) sur les champs textuels (V2).

### 4.3 Row-Level Security (RLS), clé de voûte

Sur Supabase, on active RLS sur **toutes** les tables. Politiques principales :

```sql
-- Un membre ne peut voir QUE les profils du genre opposé ET publiés
CREATE POLICY "members_see_opposite_gender_only"
ON profile FOR SELECT
USING (
  status = 'PUBLISHED'
  AND user_id IN (
    SELECT id FROM "user"
    WHERE gender <> (SELECT gender FROM "user" WHERE id = auth.uid())
  )
);

-- Un membre voit son propre profil
CREATE POLICY "members_see_own_profile"
ON profile FOR SELECT
USING (user_id = auth.uid());

-- Admin voit tout
CREATE POLICY "admin_sees_all"
ON profile FOR ALL
USING ((SELECT role FROM "user" WHERE id = auth.uid()) = 'ADMIN');
```

**RM-01 est ainsi garantie au niveau base.** Même si une faille front exposait l'API, la BDD refuserait la requête.

## 5. Architecture des routes (App Router)

```
app/
├── (public)/
│   ├── page.tsx                    # Accueil
│   ├── faq/page.tsx
│   ├── contact/page.tsx
│   ├── reglement/page.tsx
│   ├── inscription/
│   │   ├── homme/page.tsx
│   │   └── femme/page.tsx
│   ├── inscription/etape/[n]/page.tsx
│   ├── connexion/page.tsx
│   ├── activation/[token]/page.tsx
│   └── mot-de-passe-oublie/page.tsx
├── (member)/
│   ├── layout.tsx                  # auth-protected, gender-aware
│   ├── tableau-de-bord/page.tsx
│   ├── mon-profil/page.tsx
│   ├── mon-profil/modifier/page.tsx
│   ├── chercher/page.tsx
│   ├── profils/[memberNumber]/page.tsx
│   ├── demandes/recues/page.tsx
│   ├── demandes/envoyees/page.tsx
│   ├── notifications/page.tsx
│   └── parametres/page.tsx
├── (admin)/
│   ├── layout.tsx                  # admin-only, 2FA enforced
│   ├── moderation/inscriptions/page.tsx
│   ├── moderation/modifications/page.tsx
│   ├── annuaire/page.tsx
│   ├── messages/page.tsx
│   ├── faq/page.tsx
│   ├── reglement/page.tsx
│   └── statistiques/page.tsx
├── api/
│   ├── auth/[...nextauth]/route.ts
│   ├── webhooks/email/route.ts
│   └── cron/cleanup/route.ts
└── layout.tsx
```

Toutes les actions d'écriture passent par des **Server Actions** typées :

```typescript
// app/actions/contact-request.ts
'use server'

import { z } from 'zod'
import { auth } from '@/auth'
import { db } from '@/lib/db'

const createContactRequestSchema = z.object({
  recipientMemberNumber: z.number().int().positive(),
})

export async function createContactRequest(input: unknown) {
  const session = await auth()
  if (!session?.user) throw new Error('UNAUTHORIZED')

  const { recipientMemberNumber } = createContactRequestSchema.parse(input)

  const recipient = await db.user.findUnique({
    where: { memberNumber: recipientMemberNumber },
    include: { profile: true },
  })
  if (!recipient || !recipient.profile) throw new Error('NOT_FOUND')

  // Garde-fou métier : RM-01
  if (recipient.gender === session.user.gender) {
    throw new Error('FORBIDDEN_SAME_GENDER')
  }
  if (recipient.profile.status !== 'PUBLISHED') {
    throw new Error('NOT_AVAILABLE')
  }

  // Idempotence : pas deux fois la même demande active
  return db.contactRequest.upsert({
    where: { requesterId_recipientId: {
      requesterId: session.user.id,
      recipientId: recipient.id,
    }},
    create: {
      requesterId: session.user.id,
      recipientId: recipient.id,
      status: 'PENDING',
    },
    update: {}, // on ne touche pas si une demande existe déjà
  })
}
```

## 6. Authentification & sessions

- **Auth.js v5** en mode database session (pas JWT) → révocation immédiate possible.
- Hash : **Argon2id** via `@node-rs/argon2`.
- Politique de mot de passe : 12 caractères minimum, vérification contre HaveIBeenPwned (k-anonymity API).
- 2FA TOTP optionnel pour les membres, **obligatoire** pour le rôle admin.
- Verrouillage temporaire après 5 tentatives ratées, exponential backoff.
- Session cookie `httpOnly; secure; sameSite=lax; path=/`.
- Identifiant de connexion = `memberNumber` (entier 6 chiffres) **ou** email.

### 6.1 Cycle d'activation

```
[inscription validée par admin]
        │
        ▼
[email "Choisis ton mot de passe"] ──> token unique signé, expire 48 h
        │
        ▼
[membre choisit MdP] ──> argon2id hash en DB
        │
        ▼
[connexion]
```

## 7. Système de modération

### 7.1 File de modération
- Vue admin = liste paginée triée par date d'envoi (FIFO).
- Pour chaque entrée : prévisualisation du profil tel qu'il sera publié, boutons « Approuver », « Refuser », « Demander correction ».
- Refus = motif obligatoire (textarea) + macros pré-écrites.
- Demande de correction = email automatique au candidat avec ce qui doit être ajusté.

### 7.2 Modification de profil
- Le membre soumet `ProfileEdit` (diff JSON).
- L'ancien profil reste **publié et inchangé** tant que l'édit n'est pas approuvée.
- Vue admin : diff visuel champ par champ (vert = nouveau, rouge = ancien).

### 7.3 Anti-contournement
À la soumission (inscription ou édit), un middleware analyse les champs textuels libres pour détecter :
- numéros de téléphone (regex multi-formats EU/MA/DZ/TN/SN…),
- adresses email,
- handles `@username`,
- liens (URLs).

Si détection → flag `requiresHumanReview` haut, mise en avant dans la file admin.

## 8. Notifications & email

### 8.1 Modèle
Une `Notification` créée en DB déclenche :
1. Affichage in-app temps réel (poll toutes les 30 s en V1, websocket V2).
2. Envoi d'un email transactionnel via Resend (selon préférences utilisateur).

### 8.2 Templates email
- `registration-received.tsx`
- `registration-approved.tsx`
- `registration-rejected.tsx`
- `password-setup.tsx`
- `contact-request-received.tsx`
- `contact-request-replied.tsx`
- `contact-request-needs-reciprocity.tsx`
- `account-locked.tsx`
- `magic-link.tsx` (récupération)

Tous les templates sont en **React Email** (typés, prévisualisables).

### 8.3 Anti-spam et délivrabilité
- DKIM, SPF, DMARC configurés sur le domaine.
- Pas de tracker de pixel.
- Liens de désabonnement uniquement pour les emails non-essentiels.
- Throttling : max 3 emails / membre / 15 min.

## 9. Hébergement & DevOps

### 9.1 Environnements

| Env | Branche | URL | BDD |
|-----|---------|-----|-----|
| dev | `main` (Preview) | `*.vercel.app` | Branche Supabase dev |
| staging | `staging` | `staging.zawaj.example` | Schéma `staging` |
| prod | `production` | `zawaj.example` | Schéma `prod` (EU) |

### 9.2 CI / CD (GitHub Actions)

```yaml
# .github/workflows/ci.yml (extrait)
jobs:
  quality:
    steps:
      - run: pnpm install --frozen-lockfile
      - run: pnpm typecheck
      - run: pnpm lint
      - run: pnpm test:unit
      - run: pnpm prisma migrate deploy --schema=./prisma/schema.prisma
      - run: pnpm test:e2e
```

Déploiement Vercel automatique sur push `production`. Migrations Prisma exécutées en pré-déploiement.

### 9.3 Backups
- Supabase : sauvegarde quotidienne automatique, rétention 30 jours.
- Export hebdomadaire chiffré (GPG) sur stockage froid (Backblaze B2 EU).
- Test de restauration documenté tous les 3 mois.

## 10. Stratégie de tests

### 10.1 Pyramide
- **Unit (Vitest)** : règles métier, validateurs Zod, helpers de matching, fonctions de filtre. Cible 80 % des fichiers `lib/`.
- **Intégration** : Server Actions avec une BDD de test (Testcontainers PostgreSQL).
- **E2E (Playwright)** : 12 scénarios critiques.

### 10.2 Scénarios E2E indispensables
1. Inscription homme → soumission OK → email reçu (mock).
2. Validation admin → l'utilisateur peut choisir son mot de passe et se connecter.
3. Refus admin → motif transmis.
4. Modification profil → ancien profil reste visible jusqu'à validation.
5. Liste profils : un homme ne voit aucun profil masculin (test de RM-01).
6. Filtre tranche d'âge fonctionne, < 18 ans bloqué.
7. Demande de mise en relation → notification chez le destinataire.
8. Réponse « j'accepte avec intermédiaire » → contact transmis.
9. Réponse « j'accepte sans intermédiaire » → relance du demandeur.
10. Refus « 'afwan » → conversation close, pas de relance possible.
11. Tentative de demande sur profil même genre → 403.
12. Connexion admin sans 2FA → bloquée.

## 11. Estimations

Sous l'hypothèse d'une équipe de 2 personnes (1 fullstack senior + 1 designer / front intermédiaire) :

| Phase | Durée | Livrables |
|-------|-------|-----------|
| Discovery & UX | 2 sem. | Wireframes finalisés, design system de base |
| Setup & auth | 1,5 sem. | Auth, schema, layouts |
| Inscription + modération | 2 sem. | Formulaire multi-étapes, file admin |
| Espace membre + recherche | 2,5 sem. | Liste, filtres, page profil détail |
| Mises en relation | 2 sem. | Workflow complet |
| Email + notifications | 1 sem. | Templates, déclencheurs |
| FAQ + contact + règlement | 0,5 sem. | |
| Hardening sécu + tests E2E | 2 sem. | Audit, fix |
| Recette & lancement | 1 sem. | Beta privée, ajustements |
| **Total** | **≈ 14,5 semaines** | |

## 12. Plan de lancement

1. **Beta fermée** : 10 membres triés sur le volet (5 H, 5 F), 2 semaines.
2. **Migration WhatsApp** : import manuel par la gérante, 1 semaine.
3. **Lancement public** dans le groupe WhatsApp d'origine, communication par la gérante uniquement.
4. **Suivi** : daily standup gérante / dev pendant 4 semaines post-lancement.
