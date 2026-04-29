# Chiffrage & devis indicatif — Plateforme petites annonces (V1)

> Document à adapter au contrat réel (TJM, périmètre exact, mentions légales du devis).  
> Hypothèses : **~200 membres au lancement**, stack telle que décrite dans `02-architecture-technique.md`, **développement en solo avec assistance IA (ex. Claude Code)** ; **design UI** éventuellement en prestation séparée ou phase allégée.  
> **Première cliente** ; société / structure basée au **Sénégal** — tenir compte de la **facturation internationale**, du **change** et du **régime fiscal** (voir §3.1).

---

## 1. Périmètre fonctionnel V1 (rappel)

- Next.js 15 (App Router), Supabase (PostgreSQL + RLS), Auth.js, emails Resend, Cloudflare (DNS + Turnstile), observabilité Sentry / logs.
- Parcours : inscription (H/F), modération admin, espace membre, recherche / fiches profil, demandes de mise en relation, notifications + emails transactionnels, FAQ / contact / règlement versionné, compte admin (2FA).
- **Hors V1** explicite dans l’archi : pas de photos utilisateur, pas de temps réel WebSocket (polling en V1).

---

## 2. Effort estimé (jours ouvrés — développeur fullstack)

Les durées ci‑dessous supposent une **bonne maîtrise** de la stack et l’usage d’outils IA pour le boilerplate, les tests et la documentation, **sans compter** un travail design « sur mesure » (maquettes Figma complètes, direction artistique lourde).

| Lot | Description | Jours min | Jours cible | Jours max |
|-----|-------------|-----------|-------------|-----------|
| A | Cadrage, reprise specs, préparation ateliers client, arbitrages | 3 | 4 | 5 |
| B | Bootstrap repo, CI/CD, envs (dev / staging / prod), Supabase, Prisma, conventions | 3 | 4 | 6 |
| C | Auth & sécurité de base (sessions, 2FA admin, politique MDP, verrouillage) | 5 | 7 | 9 |
| D | Schéma BDD complet, migrations, politiques RLS alignées RM‑01 | 6 | 8 | 11 |
| E | Inscription multi‑étapes (H/F), anti‑contournement texte, soumission | 10 | 12 | 16 |
| F | Back‑office modération (files, approuver / refuser / correction), diff éditions profil | 10 | 13 | 17 |
| G | Espace membre : tableau de bord, mon profil, recherche + filtres, fiche profil, visites | 12 | 15 | 20 |
| H | Workflow demandes de mise en relation (tous statuts métier) | 7 | 9 | 12 |
| I | Notifications in‑app + intégration emails (templates React Email, throttling) | 5 | 6 | 8 |
| J | Pages publiques (FAQ, contact, règlement), contenu éditable admin | 3 | 4 | 6 |
| K | Durcissement, RGPD (exports / suppression si prévu), audit rapide, correctifs | 6 | 8 | 10 |
| L | Tests (Vitest + Playwright scénarios critiques), recette conjointe, préparation prod | 8 | 10 | 14 |
| M | Accompagnement lancement (beta, hotfix 2–4 sem.) | 3 | 5 | 8 |
| | **Sous-total développement** | **81** | **105** | **142** |

**Option design UI** (si non réalisé par vos soins avec un kit type shadcn) :

| Option | Description | Fourchette |
|--------|-------------|------------|
| D1 | Charte légère + composants existants (peu de maquettes) | +2 à +4 j |
| D2 | Maquettes Figma ciblées (pages clés) + composants | +5 à +10 j |
| D3 | Design system + DA poussée (prestataire design) | Forfait typ. **2 500 € – 6 000 €** (ou équivalent **FCFA** au change du jour) |

---

## 3. Montants indicatifs (prestation développement)

**TJM retenu pour cette mission** : **100 € HT / jour** (première cliente, tarif volontairement accessible).

Formule : **montant HT ≈ jours × 100 €**.

| Base | Jours | Montant HT |
|------|-------|------------|
| **Minimum (lots A–M)** | 81 | **8 100 €** |
| **Cible** | 105 | **10 500 €** |
| **Maximum prudence** | 142 | **14 200 €** |

**Équivalent indicatif en FCFA** (ordre de grandeur : **1 € ≈ 655 FCFA** — à recalculer au **taux du jour** à la facturation) :

| Base | FCFA indicatif (~) |
|------|---------------------|
| 81 j | **~5,3 M FCFA** |
| 105 j | **~6,9 M FCFA** |
| 142 j | **~9,3 M FCFA** |

### 3.1 Cliente au Sénégal — points pratiques (devis / contrat)

- **Devise** : facturer en **EUR** (souvent plus simple pour les prestataires UE et pour les abonnements AWS/Vercel/Supabase en USD/EUR) *ou* en **FCFA** si les deux parties le préfèrent — le contrat doit **figer la devise** et la **règle de conversion** (ex. BCEAO le jour de la facture).
- **Paiement** : prévoir **acompte** (ex. 30 % au démarrage) + jalons (fin de phase) ; moyens usuels : virement SWIFT, **Wise**, Stripe/PayPal si activés, Mobile Money éventuellement via intermédiaire selon votre dispositif.
- **TVA / fiscalité** : selon **votre statut** (auto‑entrepreneur, société, pays de résidence) et celui de la cliente au Sénégal, la facture peut être **HT sans TVA française** ou avec mentions spécifiques — **à valider avec un expert‑comptable** avant signature (prestation B2B international).
- **Droit applicable & juridiction** : à trancher dans le contrat (droit sénégalais, droit français, arbitrage, etc.).
- **Données personnelles** : l’hébergement peut rester en **UE** (Supabase EU, Vercel) ; la cliente reste souvent **responsable de traitement** côté métier — prévoir mention dans les CGU / contrat de sous‑traitance si besoin.

**Recommandation** : garder une **fourchette en jours** (81–105–142) avec **plafond** ou **phases facturées après recette** pour sécuriser les deux parties.

**À ajouter au devis** :

- Frais de **licences / outils** (nom de domaine, Vercel, Supabase, etc.) : **au client** en carte bancaire directe ou **débours** refacturés **sans marge**, clause à préciser.
- **Maintenance** post‑lancement : voir §5 (recalculée au TJM 100 €).

---

## 4. Coûts d’exploitation mensuels (hors prestation dev)

Estimation pour **~200 comptes**, trafic modéré (site vitrine + app connectée, pics à prévoir au lancement). Ordres de grandeur en **euros / mois** (taux variables selon offres 2026).

| Poste | Rôle | Fourchette mensuelle | Commentaire |
|-------|------|----------------------|-------------|
| **Vercel** | Hébergement Next.js | **15 € – 25 €** | Souvent plan Pro pour prod sérieuse ; peut rester bas si trafic limité. |
| **Supabase** | PostgreSQL, Auth optionnel, backups | **0 € – 35 €** | Free possible en toute petite charge ; **Pro** (~25 $) fréquent dès exigence SLA / backups. |
| **Cloudflare** | DNS, Turnstile, WAF léger | **0 € – 20 €** | Turnstile gratuit ; plans payants seulement si besoins avancés. |
| **Resend** | Emails transactionnels | **0 € – 25 €** | Dépend du **nombre d’emails / mois** (inscriptions, demandes, rappels). |
| **Sentry** | Erreurs applicatives | **0 € – 25 €** | Gratuit jusqu’à quota ; au‑delà plan Team. |
| **Axiom** (ou logs Vercel) | Logs structurés | **0 € – 35 €** | Souvent acceptable sur offre gratuite faible volume ; sinon plan data. |
| **Nom de domaine** | .fr / .com | **≈ 1 € – 2 € / mois** | Refacturation annuelle / 12. |
| **Sauvegardes froides** (ex. B2 UE, si mis en place) | Copie chiffrée hebdo | **≈ 0 € – 5 €** | Très faible volume pour seulement exports SQL. |

**Total infrastructure réaliste V1** : environ **30 € – 100 € / mois** au début ; prévoir **80 € – 150 € / mois** si vous montez sur des plans Pro sur plusieurs services ou si le volume d’emails augmente fortement.

**Équivalent FCFA (indicatif)** : ~**20 000 – 66 000 FCFA/mois** au début ; jusqu’à ~**52 000 – 98 000 FCFA/mois** (taux **~655 FCFA/€**, à actualiser).

*Carte de paiement : souvent **obligatoirement** celle de la cliente ou d’un co‑titulaire du projet (beaucoup de prestataires cloud n’acceptent pas facilement les cartes émises hors zone UE sans vérification).*

---

## 5. Maintenance & évolution (après livraison)

*Au **TJM 100 €** retenu pour cette relation.*

| Formule | Contenu typique | Mensuel HT | Indicatif FCFA (~655/€) |
|---------|-----------------|------------|-------------------------|
| **M1 — Pilotage** | Veille sécu, deps mineures, **½ j / mois** | **50 €** | **~33 000 FCFA** |
| **M2 — Standard** | M1 + petites évolutions, **1 j / mois** réservé | **100 €** | **~66 000 FCFA** |
| **M3 — À la demande** | Pas d’engagement ; tickets au **100 € / j** | Variable | — |

---

## 6. Diagramme de Gantt (planning indicatif)

Durées en **semaines ouvrées**, enchaînement **principalement séquentiel** (une personne). Certaines phases peuvent chevaucher légèrement (ex. tests en fin de lot G/H).

```mermaid
gantt
    title Planning indicatif V1 — solo + assistance IA (≈17–22 sem.)
    dateFormat  YYYY-MM-DD
    axisFormat  %d %b

    section Cadrage & fondations
    A_Cadrage_specs           :a1, 2026-06-02, 1w
    B_Setup_CI_Supabase       :a2, after a1, 1w
    C_Auth_securite           :a3, after a2, 1.5w
    D_BDD_RLS                 :a4, after a3, 2w

    section Fonctionnel coeur
    E_Inscription             :b1, after a4, 2.5w
    F_Modération_admin        :b2, after b1, 2.5w
    G_Espace_membre_recherche :b3, after b2, 3w
    H_Mises_en_relation       :b4, after b3, 2w

    section Finitions & prod
    I_Notifs_emails           :b5, after b4, 1.5w
    J_Pages_publiques         :b6, after b5, 1w
    K_Durcissement_RGPD       :b7, after b6, 1.5w
    L_Tests_recette           :b8, after b7, 2w
    M_Lancement_hotfix        :b9, after b8, 1w
```

> Pour utiliser le Gantt dans un outil (Excel, Project, Notion) : recopier les phases et durées ; les **dates** ci‑dessus sont **fictives** — remplacez par la date de début réelle du contrat.

---

## 7. Synthèse « une page » pour la cliente (Sénégal)

| Élément | Ordre de grandeur |
|---------|-------------------|
| **Développement V1** | **81 à 142 j** ; cible **105 j** |
| **Montant HT (TJM 100 €)** | **8 100 € – 14 200 €** ; cible **10 500 €** (**~6,9 M FCFA** indicatif) |
| **Design UI poussé** | **Forfait séparé** ou **+5 à +10 j** × 100 € si maquetté par vos soins |
| **Infra mensuelle (~200 membres)** | **~30 € – 100 €/mois** (≈ **20k – 66k FCFA/mois**) ; jusqu’à **~150 €/mois** en montée |
| **Maintenance** | **50 €** (½ j) ou **100 €/mois** (1 j) — voir §5 |

---

*Document d’appui devis — première cliente, Sénégal : fiscalité, devise et clauses contractuelles à valider avec un professionnel avant signature.*
