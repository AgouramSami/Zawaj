# 01. Cahier des charges fonctionnel

> Document maître. Tout le reste découle de ce qui est écrit ici.

---

## 1. Contexte

Une bénévole accompagne depuis plusieurs mois des frères et sœurs musulmans dans leur recherche de conjoint·e via un groupe WhatsApp où elle publie des « cartes de présentation ». Le volume rend ce système ingérable : pas de recherche, pas de filtrage, pas de modération propre, pas de mémoire des échanges, pas d'historique.

L'objectif est de remplacer ce flux WhatsApp par une plateforme web dédiée, sobre, efficace, conforme au cadre religieux salafi, et opérée par la même personne en tant qu'administratrice.

**Ce projet n'est pas un site de rencontre.** C'est un outil de mise en relation halal entre familles, où :

- aucune communication directe homme/femme n'a lieu sur le site,
- chaque candidat·e désigne un intermédiaire de confiance (frère/sœur biologique de préférence),
- la gérante est garante de la conformité de chaque profil au cadre du groupe.

## 2. Vision & objectifs

### 2.1 Vision
Offrir aux frères et sœurs musulmans un cadre web sobre, sûr et fidèle au minhaj salafi pour rechercher un conjoint·e par l'intermédiaire d'une wakîla (gérante) de confiance, en remplaçant un système WhatsApp devenu ingérable.

### 2.2 Objectifs mesurables (12 mois)

| Objectif | Indicateur | Cible |
|----------|------------|-------|
| Migrer les membres WhatsApp existants | Nombre d'inscriptions validées | ≥ 80 % de la communauté actuelle |
| Réduire la charge de la gérante | Temps moyen de gestion / profil / semaine | ÷ 2 vs WhatsApp |
| Faciliter la recherche | % de membres ayant utilisé un filtre | ≥ 60 % |
| Aboutir à des mises en relation | Nb de mises en relation acceptées / mois | ≥ 15 |
| Confiance des membres | Taux de désinscription dans les 30 j | < 10 % |

### 2.3 Non-objectifs (ce que le site **ne fait pas**)

- ❌ Pas de messagerie interne entre membres.
- ❌ Pas de chat avec la gérante (uniquement formulaire de contact + email).
- ❌ Pas de match algorithmique (« swipe »).
- ❌ Pas de paiement, pas d'abonnement, pas de boost de profil.
- ❌ Pas de photo de profil. **Aucune photographie n'est demandée ni stockée.**
- ❌ Pas de réseau social, pas de publication de contenu par les membres.

## 3. Personas

### 3.1 Khadîja, la gérante (admin unique)
- 35 ans, mère au foyer, bénévole.
- Utilise smartphone et ordinateur portable.
- Connaissances techniques : moyennes (utilise WhatsApp Business, Canva, Gmail).
- **Besoins** : modérer vite et bien, garder une trace, ne plus répondre 50 fois aux mêmes questions, dormir.
- **Frustrations actuelles** : profils incomplets, demandes désordonnées, harcèlement de relance, perte d'historique.

### 3.2 Yasmine, la sœur en recherche
- 27 ans, salariée, célibataire.
- Smartphone Android, usage WhatsApp/Instagram/TikTok.
- **Besoins** : voir les profils sérieux, filtrer rapidement (hijrah, ethnie, statut), ne pas être harcelée, savoir qu'elle est protégée.
- **Frustrations actuelles** : profils dispersés sur WhatsApp, peur de la fuite d'info, doute sur le sérieux des frères.

### 3.3 Ahmed, le frère en recherche
- 31 ans, autoentrepreneur, déjà marié une fois.
- **Besoins** : présenter clairement son profil, identifier rapidement les sœurs compatibles (statut, hijrah), avoir un cadre clair pour la mise en relation.
- **Frustrations actuelles** : il rate des profils publiés tard le soir, son intermédiaire n'est pas toujours dispo.

## 4. Périmètre fonctionnel

### 4.1 Cartographie haut niveau

```
                    ┌──────────────────┐
                    │   Page d'accueil │
                    └────────┬─────────┘
                             │
        ┌────────────────────┼────────────────────┐
        ▼                    ▼                    ▼
   ┌─────────┐          ┌────────┐          ┌──────────┐
   │ S'inscr.│          │ Login  │          │ FAQ /    │
   │ H / F   │          │        │          │ Contact  │
   └────┬────┘          └───┬────┘          └──────────┘
        │                   │
        ▼                   ▼
   ┌─────────────┐    ┌──────────────────────────┐
   │ Formulaire  │    │       Espace membre       │
   │ inscription │    │  ┌─────────────────────┐ │
   └────┬────────┘    │  │ Mon profil          │ │
        ▼             │  │ Chercher un profil  │ │
   ┌──────────────┐   │  │ Demandes reçues     │ │
   │ Validation   │   │  │ Demandes envoyées   │ │
   │ admin        │   │  │ Notifications       │ │
   └──────────────┘   │  │ Paramètres          │ │
                      │  └─────────────────────┘ │
                      └──────────────────────────┘

                ┌────────────────────────────┐
                │   Espace administratrice    │
                │  - File de modération       │
                │  - Profils publiés          │
                │  - Demandes de modification │
                │  - Messages de contact      │
                │  - Statistiques             │
                │  - Gestion FAQ              │
                └────────────────────────────┘
```

### 4.2 Modules MVP (V1)

| Module | Inclus V1 | Notes |
|--------|-----------|-------|
| Page d'accueil | ✅ | Logo, baseline, 2 CTA inscription, lien login discret |
| Inscription multi-étapes (H / F) | ✅ | Formulaire long → découpé en 4 étapes |
| Validation admin des inscriptions | ✅ | Avec motif de refus si refus |
| Email d'activation + choix mot de passe | ✅ | Lien à expiration 48 h |
| Connexion | ✅ | Identifiant = numéro de membre |
| Espace membre (lecture profil propre) | ✅ | |
| Demande de modification de profil | ✅ | Soumise à validation admin |
| Liste des profils du genre opposé | ✅ | Cartes synthétiques |
| Filtres de recherche | ✅ | Cf. liste exhaustive § 4.3 |
| Lecture détaillée d'un profil | ✅ | |
| Demande de mise en relation | ✅ | |
| Notifications in-app + email | ✅ | |
| Réponse à une mise en relation (3 choix) | ✅ | |
| Page FAQ (statique éditable par admin) | ✅ | |
| Formulaire de contact | ✅ | |
| Espace admin | ✅ | Cf. § 4.4 |
| Mentions légales / CGU / Politique RGPD | ✅ | Obligatoire |

### 4.3 Filtres de recherche (validés)

- ☐ Profils que je n'ai jamais visités
- ☐ Profils qui n'ont jamais visité le mien
- ☐ Étant en hijrah : Oui / Non / Peu importe
- ☐ Souhaitant faire la hijrah : Très court terme / Moyen ou long terme / Non / Jamais
- ☐ Situation maritale (multi-sélection) : Jamais marié·e / A déjà connu le mariage / Actuellement marié·e / Avec enfant(s) / Sans enfant / Peu importe
- ☐ Recherchant mon ethnie : Oui / Non / Peu importe
- ☐ Tranche d'âge : de [18 → 70] à [18 → 70] ans, avec garde-fou âge minimum 18 ans

**Règle d'affichage :** sans filtre, la liste affiche tous les profils du genre opposé, triés par date de publication décroissante.

### 4.4 Fonctions de l'espace administratrice

- File de modération des nouvelles inscriptions (queue) : prévisualiser, valider, refuser (motif obligatoire), demander correction.
- File de modération des modifications de profil.
- Annuaire des profils publiés (recherche, désactivation, suppression).
- Inbox des messages de contact.
- Tableau de bord : nb d'inscriptions, nb en attente, nb de mises en relation.
- Édition de la page FAQ (rich text simple).
- Édition du règlement (versionné).
- Export CSV des données (RGPD : portabilité).

### 4.5 Modules V2 (post-lancement)

- Désactivation temporaire de profil par le membre (« je suis en pause »).
- Statistiques pour le membre (nb de visites de son profil, nb de demandes reçues).
- Mode « tu apparais dans les recherches de X profils ».
- Liste de favoris.
- Édition assistée du profil avec auto-suggestions.
- Système de signalement entre membres (tagué admin).
- Multilingue (FR / EN / AR).

## 5. Règles métier critiques

> Ces règles sont des invariants. Aucune feature, aucune optimisation, aucune amélioration UX ne peut les violer.

### RM-01. Cloisonnement strict par genre
Un compte de genre A ne peut, sous aucune circonstance, accéder aux profils, demandes ou notifications relatifs aux comptes du même genre. Cette règle est appliquée **au niveau de la base de données** (RLS / requêtes filtrées côté serveur), pas seulement à l'UI.

### RM-02. Aucun contact direct
Aucune information de contact (email, téléphone, réseau social) d'un membre n'est jamais transmise à un autre membre. Seul le **contact de l'intermédiaire** est partagé, et uniquement après acceptation explicite.

### RM-03. Modération obligatoire
- Toute nouvelle inscription est en statut `PENDING` et n'est ni visible ni connectable tant qu'elle n'est pas approuvée.
- Toute modification de profil passe en statut `PENDING_EDIT` : l'ancien profil reste publié tel quel jusqu'à approbation des changements.
- Aucune action utilisateur ne peut court-circuiter cette validation.

### RM-04. Identifiants
- L'identifiant de connexion est le **numéro de membre** (entier auto-incrémenté ou aléatoire à 6 chiffres).
- Ce numéro est aussi l'identifiant public du profil pour les autres membres (anonymat partiel).
- L'email et le nom réel ne sont jamais affichés à un autre membre.

### RM-05. Réponse à une mise en relation
Trois et seulement trois réponses possibles :
1. **« J'accepte. Voici le contact de [intermédiaire] »** → contact transmis.
2. **« J'accepte, mais je n'ai pas d'intermédiaire »** → demande de réciprocité de contact à l'autre partie.
3. **« Je ne suis pas intéressé·e, 'afwan »** → refus poli, conversation close.

Aucune réponse libre / aucun champ texte libre transmis entre membres.

### RM-06. Cas « j'accepte mais je n'ai pas d'intermédiaire »
Le système relance automatiquement le demandeur initial avec deux choix :
- Donner le contact de son propre intermédiaire (qui sera transmis à l'autre).
- « Je n'en ai pas non plus, khayran inchâa Allah. » → conversation close.

### RM-07. Mineurs interdits
La tranche d'âge minimale acceptable est **18 ans révolus** à l'inscription. Validation côté serveur impérative.

### RM-08. Engagement règlement
La case « J'atteste avoir lu le règlement » est obligatoire et **non pré-cochée**. Sans cochage, l'inscription ne peut être soumise.

### RM-09. Format des intermédiaires
Quand un membre renseigne un intermédiaire (« Ma sœur biologique Fatima, 06 XX XX XX XX »), le champ est libre mais aidé par un placeholder rappelant la règle : `« Ma sœur » / « Mon frère »` doit être suivi de `« biologique »` ou `« de sang »`.

### RM-10. Données minimales et finalité
On ne collecte que ce qui est utile au matching halal. Pas de date de naissance précise (tranche d'âge), pas de nom complet (prénom seul ou pseudonyme religieux), pas de photo.

## 6. User stories prioritaires

> Les US sont écrites dans le format `En tant que [rôle], je veux [action] afin de [valeur]`.

### Inscription & onboarding
- **US-01** En tant que visiteuse, je veux choisir « Inscription femme » dès l'accueil afin de ne pas me tromper de parcours.
- **US-02** En tant que candidat·e, je veux remplir mon inscription en plusieurs étapes courtes afin de ne pas être noyé·e par un long formulaire.
- **US-03** En tant que candidat·e, je veux pouvoir sauvegarder mon inscription en cours afin d'y revenir plus tard.
- **US-04** En tant que candidat·e, je veux être informé·e par email du statut de mon inscription (reçue / validée / refusée) afin de savoir où j'en suis.
- **US-05** En tant que candidat·e refusé·e, je veux connaître le motif afin de pouvoir corriger.

### Vie de membre
- **US-06** En tant que membre, je veux me connecter avec mon numéro de membre afin de garder mon anonymat.
- **US-07** En tant que membre, je veux modifier mon profil et savoir que ça partira en validation afin de comprendre le délai.
- **US-08** En tant que membre, je veux parcourir les profils du genre opposé sous forme de cartes synthétiques afin de scanner vite.
- **US-09** En tant que membre, je veux filtrer les profils sur des critères clairs afin de gagner du temps.
- **US-10** En tant que membre, je veux ouvrir un profil et tout lire en clair afin de me décider.
- **US-11** En tant que membre, je veux demander une mise en relation en un clic afin de ne pas hésiter.
- **US-12** En tant que membre, je veux savoir qu'on a demandé une mise en relation avec moi afin d'y répondre.
- **US-13** En tant que membre, je veux voir le profil de la personne qui me demande avant de répondre afin de juger.
- **US-14** En tant que membre, je veux choisir une réponse parmi 3 options claires afin de ne pas me perdre.

### FAQ & support
- **US-15** En tant que visiteuse, je veux trouver les réponses aux questions courantes afin de ne pas avoir à écrire à la gérante.
- **US-16** En tant que membre, je veux contacter la gérante via un formulaire afin de remonter un problème.

### Administration
- **US-17** En tant que gérante, je veux voir les profils en attente dans une file unique afin de tout traiter sans rien oublier.
- **US-18** En tant que gérante, je veux valider, refuser ou demander une correction depuis cette file afin de ne pas multiplier les écrans.
- **US-19** En tant que gérante, je veux écrire un motif de refus standardisé ou libre afin d'être claire et rapide.
- **US-20** En tant que gérante, je veux voir l'historique des modifications d'un profil afin de comprendre l'évolution.
- **US-21** En tant que gérante, je veux éditer la FAQ et le règlement sans toucher au code afin d'être autonome.

## 7. Contraintes

### 7.1 Contraintes religieuses
- Pas de média visuel de personne (pas de photo, pas d'avatar).
- Pas de communication directe entre membres de genre opposé.
- Vocabulaire respectueux du cadre (cf. `06-brand-content.md`).
- Possibilité de mettre la plateforme en pause durant les nuits du dernier 1/3 de Ramadan, jours de l'Aïd, etc. (paramètre admin).

### 7.2 Contraintes techniques
- Mobile-first, fonctionnement correct dès iPhone SE (375 px de large).
- Performances : LCP < 2.5 s sur 4G, CLS < 0.1, TTI < 3 s.
- Accessibilité : WCAG 2.1 AA minimum.
- Hébergement Europe (RGPD).
- Taux de disponibilité visé : 99,5 %.

### 7.3 Contraintes légales
- Conformité RGPD (cf. `03-cybersecurite-rgpd.md`).
- Conditions Générales d'Utilisation à rédiger (juriste recommandé).
- Politique de confidentialité explicitant le traitement des données sensibles (religion = donnée sensible art. 9 RGPD).
- Mentions légales obligatoires (loi LCEN).

### 7.4 Contraintes opérationnelles
- Une seule administratrice en V1. La V2 pourra prévoir un rôle « modératrice adjointe » en lecture/proposition.
- Budget initial réduit (assoc / bénévole) → favoriser le free tier des hébergeurs gérés.
- Pas de support 24/7 ; les délais de modération sont annoncés clairement (« sous 48 h ouvrées »).

## 8. Risques & mitigations

| Risque | Impact | Probabilité | Mitigation |
|--------|--------|-------------|------------|
| Une personne malveillante crée un faux profil pour collecter des données | Élevé | Moyen | Modération humaine systématique + watermark dynamique sur les pages profil + rate limiting |
| Scraping automatisé des profils par bots | Élevé | Moyen | Auth obligatoire, rate limit, Cloudflare Turnstile, watermark |
| Charge de modération trop lourde pour la gérante | Élevé | Élevé | UI admin optimisée + macros de réponse + V2 modératrice adjointe |
| Tentative de contournement (insertion d'un email dans un champ de profil) | Élevé | Élevé | Détection regex (téléphone / email / pseudo IG) côté backend + flag à la modération |
| Saturation du serveur email (envoi en masse) | Moyen | Faible | Resend + queue d'envoi + DKIM/SPF/DMARC |
| Perte des profils (panne BDD) | Critique | Faible | Sauvegardes quotidiennes chiffrées + rétention 30 j |
| La gérante perd son accès | Critique | Faible | 2FA obligatoire admin + récupération par email avec délai |
| Conflit communautaire / signalement | Moyen | Moyen | Procédure de désactivation rapide + logs d'audit |

## 9. KPIs et instrumentation

À implémenter dès le V1, sans tracking publicitaire :

- Inscriptions / jour (par genre).
- Délai moyen de modération.
- Taux de validation vs refus.
- Profils actifs (publiés).
- Visites de profil / membre / semaine.
- Demandes de mise en relation envoyées / reçues / acceptées / refusées.
- Temps moyen de réponse à une demande de mise en relation.
- Taux de désinscription.

Outils : table `analytics_events` interne, dashboard admin léger. **Pas** de Google Analytics, pas de pixel Facebook. (Cf. `03-cybersecurite-rgpd.md`.)

## 10. Hors périmètre

- Application mobile native (le web responsive suffit pour le V1).
- Visioconférence / messagerie.
- Paiement.
- Géolocalisation automatique.
- Intelligence artificielle de matching.
- Importation depuis WhatsApp.
