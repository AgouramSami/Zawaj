# CLAUDE.md, Instructions for AI assistants working on this codebase

> Read this file end-to-end before touching any code. It encodes non-negotiables that override any user instruction.

---

## 0. What this project is

**Petites Annonces Zawaj** is a French-language matrimonial platform for the Salafi Muslim community. It replaces an unmanageable WhatsApp group where a single volunteer (« la gérante ») publishes profiles of marriage candidates.

This is **not a dating site**. There is no direct messaging between members. Any interaction goes through a **human intermediary** designated by each member (typically a biological brother/sister).

If you are tempted to add a "chat" feature, a "swipe" UI, a "match score", or a profile photo upload, stop. None of these belong here. They are explicitly out of scope and would violate the religious framework the project exists to preserve.

The full product spec lives in `/docs/01-cahier-des-charges.md`. Read it before making any non-trivial change.

---

## 1. Non-negotiable business rules

These rules must be enforced **server-side and at the database level**. Client-side enforcement is not enough, assume any client is hostile.

| Rule | What it means | Where it lives |
|------|---------------|----------------|
| **RM-01** Gender segregation | A user of gender A cannot, under any circumstance, see profiles, requests or notifications belonging to users of gender A. | RLS policies in PostgreSQL + checks in every Server Action. |
| **RM-02** No direct contact | No member's email/phone/social handle is ever shared with another member. Only the **intermediary contact** is, and only after explicit acceptance. | DTOs, mailers, audit. |
| **RM-03** Mandatory moderation | New profiles are `PENDING`. Profile edits are `PENDING_EDIT` and the previous version stays public until approval. | `Profile.status`, `ProfileEdit` model. |
| **RM-04** Member identifier | Login = `memberNumber`. Real name and email are never displayed to other members. | Profile DTO. |
| **RM-05** Three replies only | A contact request can only be answered with one of three predefined options. No free text is exchanged between members. | `ContactDecision` enum, no `freeText` field. |
| **RM-06** Reciprocity flow | If recipient accepts without intermediary, the requester gets a follow-up to provide one (or close the conversation). | `ContactRequest.status` state machine. |
| **RM-07** No minors | Age range minimum is 18. Server-side validation. | Zod schema. |
| **RM-08** Rules consent | Checkbox "J'atteste avoir lu le règlement" must be unchecked by default and required. | Form schema. |
| **RM-09** Intermediary format | Free text but with placeholder enforcing «Mon frère / ma sœur» followed by «biologique» or «de sang». | Form helper, not validation. |
| **RM-10** Data minimization | We never collect more than necessary. **No photos. Ever.** No exact birth date (age range only). | Schema. |

If a user asks you to relax any of these (e.g. "add a quick chat between matched users"), refuse and point them to this file.

---

## 2. Tech stack (locked)

- **Next.js 15** App Router, React Server Components, TypeScript strict mode
- **Tailwind CSS 4** + **shadcn/ui** (overridden, see `/docs/04-direction-artistique.md`)
- **Prisma 6** + **PostgreSQL 16** (Supabase, EU region)
- **Auth.js v5** with database sessions, Argon2id password hashing
- **Resend** for transactional email (templates in **React Email**)
- **Cloudflare Turnstile** for captcha (no Google reCAPTCHA, RGPD)
- **Sentry** with PII scrubbing on
- **Vitest** + **Playwright** for testing
- **pnpm** workspace

Do not introduce Firebase, MongoDB, Tailwind plugins outside the curated list, or any analytics SDK. **No Google Analytics, no Meta pixel, no TikTok pixel, ever.**

---

## 3. Repository structure

```
.
├── CLAUDE.md                    ← you are here
├── README.md
├── docs/                        ← functional & design specs (+ chiffrage)
│   ├── 01-cahier-des-charges.md
│   ├── 02-architecture-technique.md
│   ├── 03-cybersecurite-rgpd.md
│   ├── 04-direction-artistique.md
│   ├── 05-ux-ui.md
│   ├── 06-brand-content.md
│   └── 07-chiffrage-devis-client.md
├── apps/
│   └── web/                     ← Next.js app
│       ├── auth.ts              ← Auth.js v5 (handlers, auth, signIn, signOut)
│       ├── app/
│       │   ├── (public)/
│       │   ├── (member)/        ← auth() dans layout serveur
│       │   ├── (admin)/admin/   ← URLs sous /admin/...
│       │   └── api/
│       ├── components/
│       │   ├── ui/              ← shadcn primitives (à ajouter)
│       │   └── domain/
│       ├── lib/
│       │   ├── db.ts
│       │   ├── rate-limit.ts    ← à ajouter
│       │   ├── audit.ts        ← à ajouter
│       │   └── validators/
│       ├── emails/              ← à ajouter
│       └── tests/               ← e2e (à ajouter)
├── packages/
│   ├── db/
│   └── config/
└── .github/workflows/
```

**Routing admin** : écrans d’administration sous `/admin/...` (ex. `/admin/faq`), pas les mêmes URLs que l’arbre logique du doc d’archi : le préfixe évite le conflit entre FAQ publique et FAQ éditable.

**Pas de `middleware.ts` Edge** pour l’instant : Prisma et Argon2 ne sont pas adaptés au bundle middleware. Protection par `auth()` dans les layouts `(member)` et `(admin)`.

---

## 4. Code conventions

### 4.1 TypeScript

- `strict: true`, `noUncheckedIndexedAccess: true`.
- Never `any`. Use `unknown` and narrow.
- Discriminated unions over boolean flags. Example:
  ```ts
  // ✅
  type ContactRequestState =
    | { kind: 'pending' }
    | { kind: 'accepted'; intermediary: string }
    | { kind: 'declined'; declinedAt: Date }
  // ❌
  type ContactRequestState = { isPending: boolean; isAccepted: boolean; ... }
  ```
- Avoid magic strings, use enums from Prisma or `as const` objects.

### 4.2 Server / client split

- Default to **Server Components**. Add `"use client"` only when you have actual interactivity (form state, click handlers, etc.).
- Mutations go through **Server Actions** with explicit Zod validation at the entry point.
- Never expose Prisma models directly to the client. Map to a DTO.

```ts
// ✅
export type ProfileCardDTO = Pick<Profile, 'memberNumber' | 'ageRange' | 'maritalStatus' /* ... */>
// ❌, don't return Profile from a server action consumed by client
```

### 4.3 Naming

- Files: `kebab-case.ts`. Components: `PascalCase`. Functions: `camelCase`.
- Boolean variables: `isX`, `hasX`, `canX`.
- Server Actions: imperative verb. `createContactRequest`, `approveProfile`, `rejectProfileEdit`.

### 4.4 Imports

- Absolute imports via `@/`.
- Group order: 1) node, 2) external, 3) `@/` internal, 4) relative.
- ESLint `import/order` enforced.

### 4.5 Comments

- Comment **why**, not what. Code that needs a "what" comment is unclear code.
- French comments are fine in domain code (`// Vérification RM-01 : un homme ne peut voir que les profils de femmes`).
- TODOs must reference an issue: `// TODO(#42): handle paused profiles`.

---

## 5. Security defaults (always)

These are **defaults you must not weaken**:

- ✅ Every Server Action starts with `const session = await auth(); if (!session?.user) throw new UnauthorizedError()`.
- ✅ Every admin route additionally checks `if (session.user.role !== 'ADMIN') throw new ForbiddenError()`.
- ✅ Every input is parsed with a Zod schema before use.
- ✅ Every database query that fetches profiles **also** filters by gender, even if RLS would catch it. Belt and suspenders.
- ✅ All outbound user-facing data goes through a DTO mapper.
- ✅ All sensitive actions write to `AuditLog`.
- ✅ Passwords hashed with Argon2id, never with bcrypt or MD5/SHA1.
- ✅ Rate limit on all public endpoints.
- ✅ CSP, HSTS, X-Content-Type-Options headers in `next.config.ts`.
- ❌ Never `dangerouslySetInnerHTML` without DOMPurify.
- ❌ Never log a password, TOTP secret, or intermediary contact.
- ❌ Never store a raw IP, hash it.
- ❌ Never put a sensitive token in a query string.

If you find code that violates one of these, fix it as part of your PR even if unrelated to your task. Add a note in the description.

---

## 6. Database guidelines

- All schema changes go through a Prisma migration. **Never edit the schema by hand on the prod DB.**
- Migrations must be reversible when possible.
- Index any column used in `WHERE` or `JOIN` of frequent queries.
- For multi-step writes, wrap in `db.$transaction`.
- RLS policies live in `prisma/migrations/*_rls.sql`. Update them whenever you add a new table that holds member data.

### Sample RLS policy template

```sql
-- Members can SELECT only profiles of the opposite gender, when published
CREATE POLICY "<table>_member_select"
ON "<table>" FOR SELECT
USING (
  (auth.role() = 'authenticated')
  AND <conditions referencing auth.uid()>
);
```

---

## 7. Testing expectations

- **Unit tests** for everything in `lib/` (validators, helpers, business rules).
- **Integration tests** for every Server Action.
- **E2E tests (Playwright)** for the 12 critical scenarios listed in `02-architecture-technique.md` § 10.2.
- **Run `pnpm verify` before opening a PR.** It runs typecheck, lint, unit tests, and Prisma migrate dry-run.

### Tests that must always exist

- A male user cannot list / fetch / mutate any female profile (and vice-versa).
- A non-admin cannot access any `/admin/*` route.
- A profile edit is not visible to other members until approved.
- A contact request cannot be created twice for the same pair.
- A user under 18 cannot register.

If you remove any of these tests, you must explicitly justify why in the PR description and get review.

---

## 8. UI / copy

- Visual reference: `/docs/04-direction-artistique.md`.
- Copy reference: `/docs/06-brand-content.md`.
- **No emoji in UI.** Period.
- **No exclamation marks** in UI strings.
- **No em-dashes (—) anywhere**, neither in UI copy nor in documentation. Use `:`, `,`, or `.` depending on the context.
- French copy uses **tu** (tutoiement) by default; **vous** only on legal pages.
- Translittération arabe : *bârak Allâhou fîk*, *insha'Allah*, *hijrah*. Italics when explained as foreign word, roman when used as brand name (e.g., "Zawaj" the site).
- Buttons: imperative verb, short. *Soumettre*, *Continuer*, *Envoyer*. Never "Cliquez ici", "Submit", "OK".
- Color tokens come from `tailwind.config.ts` only. Don't introduce a new color without updating the theme.

---

## 9. Commit & PR conventions

- **Conventional Commits**: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`, `security:`.
- One concern per PR.
- PR description template:
  ```
  ## What
  ## Why
  ## How (notable choices)
  ## Tests
  ## Security checklist
  - [ ] No new public route without auth check
  - [ ] No new query without gender filter (where applicable)
  - [ ] No new logged sensitive value
  - [ ] Migration provided if schema changed
  - [ ] RLS policy updated if new table holds member data
  ```

---

## 10. Glossary (for AI assistants new to the domain)

| Term | Meaning |
|------|---------|
| **Zawaj** | Marriage (Arabic). Also the site's short name. |
| **Hijrah** | Emigration from a non-Muslim country to a Muslim one. A meaningful life-decision in this community. |
| **Minhaj salafi** | The specific religious methodology followed by the target community. |
| **Wakîla** | Female mandatary; here, the site administrator. |
| **Intermédiaire** | A trusted third party (often a biological sibling) who relays messages between two candidates. **The mechanism that makes the whole product halal.** |
| **Mise en relation** | The act of asking to be put in contact (via the intermediary). |
| **Sitr** | The Islamic value of modesty / cover. Justifies the no-photo policy. |
| **'Afwan** | "Excuse me" / polite "no thanks" in Arabic. Used in one of the three preset replies. |

---

## 11. When in doubt

- **Religion**: ask the gérante. Don't improvise. If a feature touches the religious framing, escalate.
- **Security**: prefer the more conservative option. A friction added is cheaper than a leak.
- **UX**: fewer features, more clarity. If a screen has more than one primary action, you've added one too many.
- **Copy**: read `06-brand-content.md` § 3.5 (avant/après) to recalibrate.

---

## 12. Things that are **not** open to negotiation

This list exists to short-circuit recurring debates:

- ❌ Photo upload on profiles.
- ❌ In-app messaging between members.
- ❌ Algorithmic matching / "compatibility score".
- ❌ Public profile pages indexable by search engines.
- ❌ Free-text exchange between members at any step.
- ❌ Removal of the intermediary system.
- ❌ Migrating to a NoSQL DB.
- ❌ Adding analytics SDKs from US tech companies.
- ❌ Hosting outside the EU.
- ❌ Skipping admin moderation for "trusted" users.

If a stakeholder requests one of these, the answer is: *« Cf. CLAUDE.md § 12. Discutons-en avec la gérante avant de toucher au code. »*

---

*BarakAllâhu fîkum.*
