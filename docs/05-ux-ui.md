# 05. UX / UI

> Vue UX/UI Designer. La direction artistique dit *quoi*. Ce document dit *comment l'utilisateur·rice rencontre ce quoi*.

---

## 1. Principes UX

### 1.1 Les six règles d'or de ce projet

1. **Une étape à la fois.** Aucun écran ne pose plus d'une question complexe à la fois. Le formulaire d'inscription est découpé en 4 étapes courtes, pas un mur de 25 champs.
2. **Pas de contournement possible.** Quand le système attend une validation admin, l'utilisateur·rice le sait, comprend pourquoi, et n'a aucun moyen de gratter.
3. **L'absence de couleur est un message.** Si une zone est en couleur d'accent, c'est qu'elle attend quelque chose de précis.
4. **Pas de surprise.** Ce projet n'est pas un endroit où on découvre une nouvelle interaction tous les 3 écrans. La répétition est rassurante.
5. **Respect implicite du rythme.** Les délais de modération sont communiqués honnêtement (« sous 48 h »), pas masqués sous une animation gaie.
6. **Mobile d'abord, et sérieusement.** La cible passe de WhatsApp au site. Si ce n'est pas confortable au pouce, on a échoué.

### 1.2 Accessibilité, niveau visé : WCAG 2.1 AA

- Contrastes minimum 4.5:1 sur tout texte standard, 3:1 sur grand texte.
- Tab order logique sur chaque page.
- États de focus **visibles et soignés** (anneau `olive` 2 px, pas le bleu navigateur par défaut).
- Tous les contrôles de formulaire ont un `<label>`.
- Toutes les images décoratives sont en `aria-hidden="true"`.
- Aucune information uniquement véhiculée par la couleur (les erreurs ont un texte + une icône).
- Tailles de touch target ≥ 44 px (Apple HIG / Android MD).
- Support clavier complet, support lecteur d'écran.
- Réglage de taille de texte respecté (pas de `font-size` figé en `px` sur le body, on utilise `rem`).

## 2. Architecture de l'information (sitemap)

```
Petites Annonces Zawaj
│
├── Public
│   ├── /                            Accueil
│   ├── /inscription/femme           Inscription sœur
│   ├── /inscription/homme           Inscription frère
│   ├── /connexion                   Login
│   ├── /faq                         FAQ
│   ├── /reglement                   Règlement (versionné)
│   ├── /contact                     Formulaire contact
│   ├── /mentions-legales
│   ├── /confidentialite
│   └── /cgu
│
├── Espace membre (auth)
│   ├── /tableau-de-bord             Vue d'ensemble
│   ├── /mon-profil                  Lecture
│   ├── /mon-profil/modifier         Édition (déclenche modération)
│   ├── /chercher                    Liste profils + filtres
│   ├── /profils/{n°}                Détail profil
│   ├── /demandes/recues             Demandes reçues
│   ├── /demandes/envoyees           Demandes envoyées
│   ├── /notifications               Toutes les notifs
│   └── /parametres                  Mot de passe, 2FA, désinscription
│
└── Espace administratrice (auth + admin + 2FA)
    ├── /admin                       Tableau de bord
    ├── /admin/inscriptions          File modération inscriptions
    ├── /admin/modifications         File modération modifications
    ├── /admin/annuaire              Tous les profils publiés
    ├── /admin/messages              Inbox formulaire contact
    ├── /admin/faq                   Édition FAQ
    ├── /admin/reglement             Édition règlement
    └── /admin/statistiques          KPIs
```

## 3. Personas et leurs parcours dominants

### 3.1 Yasmine arrive sur le site (parcours de découverte)

```
Accueil ──> "C'est quoi ce site ?" ──> Lit la phrase de présentation
   │
   ├──> Lit FAQ (menu burger) ──> Comprend le fonctionnement
   │
   └──> Clique "Inscription femme"
            │
            ▼
     Étape 1/4 : Compte (email)
            │
            ▼
     Étape 2/4 : Ce que je recherche
            │
            ▼
     Étape 3/4 : Informations sur moi
            │
            ▼
     Étape 4/4 : Règlement + intermédiaire + soumission
            │
            ▼
     Page "Demande envoyée" + email
            │
            ▼
     [attente 48h]
            │
            ▼
     Email "Profil approuvé, choisis ton mot de passe"
            │
            ▼
     Connexion ──> Tableau de bord
```

### 3.2 Ahmed cherche un profil (parcours de recherche)

```
Connexion ──> Tableau de bord
                │
                ▼
        Clique "Chercher un profil"
                │
                ▼
        Liste de cartes profils du genre opposé
                │
                ├──> Applique filtres (hijrah, ethnie, âge)
                │       │
                │       ▼
                │   Liste filtrée
                │
                └──> Clique sur une carte
                        │
                        ▼
                Page profil détaillé
                        │
                        ├──> Lit
                        │
                        ├──> Retour à la liste (pas intéressé)
                        │
                        └──> "Je souhaite une mise en relation"
                                │
                                ▼
                        Confirmation modale
                                │
                                ▼
                        Demande envoyée + état "En attente"
```

### 3.3 Yasmine reçoit une demande (parcours de réponse)

```
Email "Vous avez une demande de mise en relation"
        │
        ▼
Clique sur le lien dans l'email
        │
        ▼
Page "Demandes reçues", la nouvelle est en haut, tag "à traiter"
        │
        ▼
Clique sur la demande
        │
        ▼
Voit le profil du demandeur (lecture intégrale)
        │
        ▼
Choisit l'une des 3 réponses :
  ┌────────────────────────────────────┐
  │ ① J'accepte. Voici le contact de…   │
  │   [textarea pour intermédiaire]     │
  │                                    │
  │ ② J'accepte, mais je n'ai pas      │
  │   d'intermédiaire.                  │
  │                                    │
  │ ③ Je ne suis pas intéressée 'afwan. │
  └────────────────────────────────────┘
        │
        ▼
Confirmation + état mis à jour
```

### 3.4 Khadîja modère (parcours admin)

```
Login admin (avec 2FA)
        │
        ▼
Tableau de bord admin
  - 4 inscriptions en attente
  - 2 modifications en attente
  - 1 message de contact non lu
        │
        ▼
Clique "Inscriptions en attente"
        │
        ▼
File des candidatures (FIFO)
        │
        ▼
Sélectionne la première
        │
        ▼
Voit le profil tel qu'il sera publié + un panneau latéral
   - Boutons : ✅ Approuver | ✏️ Demander correction | ❌ Refuser
   - Champ motif (obligatoire si refus)
   - Macros : "Champ X manquant", "Mauvais format intermédiaire", etc.
        │
        ▼
Action ──> Email auto envoyé ──> Profil suivant dans la file
```

## 4. Sitemap mobile (menu burger)

```
☰
├── Accueil
├── Inscription
│   ├── Femme
│   └── Homme
├── Se connecter
├── FAQ
├── Règlement
└── Contact
```

Une fois loggué :

```
☰
├── Tableau de bord
├── Mon profil
├── Chercher un profil
├── Demandes
│   ├── Reçues   [3]
│   └── Envoyées [1]
├── Notifications [5]
├── Paramètres
└── Se déconnecter
```

## 5. Wireframes commentés

> Wireframes en mode *low-fi descriptif*. Le designer produira les hauts-fidélité dans Figma à partir de ces gabarits.

### 5.1 Page d'accueil (mobile)

```
┌──────────────────────────────────┐ ← 375 px
│  ☰                              │ ← menu burger en haut à gauche
│                                  │
│                                  │
│         Petites Annonces         │ ← logo en Fraunces 36/44
│              Zawaj               │
│                                  │
│         ──────                   │
│                                  │
│                                  │
│   Aide à la recherche d'un       │ ← baseline 16/24, 2 lignes max
│   conjoint conforme au minhaj    │   centrée
│   salafi, par l'intermédiaire    │
│   d'une wakîla de confiance.     │
│                                  │
│                                  │
│   ┌──────────────────────────┐   │
│   │   Inscription femme       │   │ ← bouton primaire (olive)
│   └──────────────────────────┘   │
│                                  │
│   ┌──────────────────────────┐   │
│   │   Inscription homme       │   │ ← bouton primaire (olive)
│   └──────────────────────────┘   │
│                                  │
│                                  │
│        Déjà inscrit·e ?          │ ← lien tertiaire discret
│         Se connecter             │
│                                  │
│                                  │
│                                  │
│  ──────────────────────────────  │
│  FAQ · Règlement · Contact      │ ← footer mince
└──────────────────────────────────┘
```

Notes :
- Pas de hero image. Le vide *est* le design.
- Les deux CTA `Inscription femme` et `Inscription homme` ont **strictement la même apparence** : pas de hiérarchie, pas de couleur différente.
- Le scroll vertical n'apporte rien : tout tient sur un écran sur mobile, en center alignment.

### 5.2 Page d'accueil (desktop)

Structure identique, simplement contenue dans une largeur max de `560 px`, centrée sur fond `cream`. Le reste de la page reste vide. Le calme est le message.

### 5.3 Inscription, étape 1/4 : Compte

```
┌──────────────────────────────────┐
│  ☰              Inscription      │
│                                  │
│  ●○○○                            │ ← progression 4 étapes
│                                  │
│  Étape 1 / 4                     │ ← caps 12 letter-spacing 0.08
│  Tes informations de compte      │ ← H2
│                                  │
│  Adresse email                   │ ← label
│  ┌──────────────────────────┐    │
│  │                           │    │ ← bordure inférieure seule
│  └──────────────────────────┘    │
│  Tu recevras un mail à cette     │ ← helper
│  adresse pour activer ton compte.│
│                                  │
│  Es-tu sur le minhaj salafi ?    │ ← label
│  ○ Oui, walhamdulillah           │
│  ○ Je m'en rapproche             │
│  ○ Non                           │
│                                  │
│  ┌──────────────────────────┐   │
│  │       Continuer ›         │   │
│  └──────────────────────────┘   │
└──────────────────────────────────┘
```

### 5.4 Inscription, étape 2/4 : Ce que je recherche

Section thématique avec sous-titre `H3` puis champs :

- Ethnies/origines recherchées (multi-select tags)
- Tranche d'âge (deux sliders, garde-fous 18 → 70)
- Statut familial recherché (multi-select avec cases)
- Avec / sans enfants (radios)
- Lieu de résidence préféré (texte libre)
- Hijrah recherchée (radios + texte)
- Physique recherché (radios)

### 5.5 Inscription, étape 3/4 : Informations sur moi

Pareil pour la partie *Informations sur moi*. Champs longs (savants, étudiants, pourquoi je veux me marier) en `<textarea>` `auto-resize`.

### 5.6 Inscription, étape 4/4 : Règlement + soumission

```
┌──────────────────────────────────┐
│  ●●●●                            │
│                                  │
│  Étape 4 / 4                     │
│  Règlement et finalisation       │
│                                  │
│  ┌──────────────────────────┐    │
│  │ [Texte du règlement,     │    │ ← scroll interne
│  │  scrollable, ~400 mots]   │    │
│  │                           │    │
│  │                           │    │
│  └──────────────────────────┘    │
│                                  │
│  Mon ou mes intermédiaires :     │
│  ┌──────────────────────────┐    │
│  │ Ex : "Mon frère biolo-    │    │ ← placeholder explicite
│  │  gique Mehdi, 06 12 34..." │    │
│  └──────────────────────────┘    │
│  Cette personne servira de       │ ← helper
│  contact pour les demandes.      │
│                                  │
│  Ce que je voudrais ajouter :    │
│  ┌──────────────────────────┐    │
│  │                           │    │
│  └──────────────────────────┘    │
│                                  │
│  ☐ J'atteste avoir lu et accepté │ ← case OBLIGATOIRE non pré-cochée
│    le règlement.                 │
│                                  │
│  ☐ J'accepte que mes données     │ ← consentement RGPD séparé
│    soient traitées dans le       │
│    cadre du service. (en savoir+)│
│                                  │
│  ┌──────────────────────────┐   │
│  │       Soumettre           │   │ ← grisé tant que cases non cochées
│  └──────────────────────────┘   │
└──────────────────────────────────┘
```

### 5.7 Page « demande envoyée »

```
┌──────────────────────────────────┐
│                                  │
│              ✓                   │ ← simple checkmark olive
│                                  │
│   Ta demande est bien arrivée.   │ ← H1 Fraunces
│                                  │
│   La gérante vérifiera ton       │
│   profil sous 48 h. Tu recevras  │
│   un email à [m...@example.com]  │ ← email partiellement masqué
│   pour activer ton compte.       │
│                                  │
│                                  │
│         Retour à l'accueil       │ ← lien tertiaire
│                                  │
└──────────────────────────────────┘
```

### 5.8 Tableau de bord membre

```
┌──────────────────────────────────┐
│  ☰          Bienvenue, n° 0247   │
│                                  │
│                                  │
│  Tu as 2 demandes à traiter      │ ← H2
│  ┌──────────────────────────┐   │
│  │  Voir mes demandes  ›    │   │
│  └──────────────────────────┘   │
│                                  │
│  ──────                          │
│                                  │
│  Mon profil                      │
│  Statut : publié                 │
│  Dernière mise à jour : 12/04    │
│  → Voir mon profil               │
│  → Modifier mon profil           │
│                                  │
│  ──────                          │
│                                  │
│  Chercher un profil              │
│  ┌──────────────────────────┐   │
│  │  Parcourir les profils  ›│   │
│  └──────────────────────────┘   │
│                                  │
└──────────────────────────────────┘
```

### 5.9 Page « Chercher un profil », liste

```
┌──────────────────────────────────┐
│  ☰     Chercher un profil   ⚙ filtres │
│                                  │
│  3 filtres actifs · Effacer      │ ← seulement si filtres
│                                  │
│  ┌──────────────────────────┐    │
│  │                           │    │ ← carte profil
│  │  N° 0312                  │    │
│  │  ────                     │    │
│  │  Maghrébine, 26-30 ans   │    │
│  │  Jamais mariée, sans enfant│   │
│  │  Région parisienne       │    │
│  │  Hijrah : à moyen terme  │    │
│  │                           │    │
│  │              Lire le profil ›│ │
│  └──────────────────────────┘    │
│                                  │
│  ┌──────────────────────────┐    │
│  │  N° 0298                  │    │
│  │  ...                      │    │
│  └──────────────────────────┘    │
│                                  │
│  [...continue, pagination       │
│   ou infinite scroll borné]      │
└──────────────────────────────────┘
```

Le panneau filtres apparaît en *bottom sheet* sur mobile, en *side drawer* sur desktop. **Tous** les filtres sont avec cases à cocher (jamais des dropdowns), pour faciliter la sélection multiple. Le filtre tranche d'âge utilise deux sliders avec inputs numériques liés.

### 5.10 Détail d'un profil

```
┌──────────────────────────────────┐
│  ‹ retour                        │
│                                  │
│  N° 0312                         │ ← grand, en Fraunces
│  ──────                          │
│                                  │
│  Ce que cette sœur recherche     │ ← section
│                                  │
│  Ethnies : Maghrébines           │
│  Âge : 28-34                     │
│  Statut : jamais marié,          │
│           sans enfant            │
│  Lieu : France                   │
│  Hijrah : à court terme          │
│  Physique : peu importe          │
│                                  │
│  ──────                          │
│                                  │
│  Informations sur cette sœur     │
│                                  │
│  Origines : Marocaine            │
│  Tranche d'âge : 26-30           │
│  Statut : jamais mariée          │
│  Enfants : aucun                 │
│  Grandi à : Lyon                 │
│  Réside à : Paris                │
│  Hijrah : à moyen terme,         │
│    insha'Allah au Maroc           │
│  Accepte de déménager : oui      │
│                                  │
│  Savants pris pour science :     │
│  Cheikh Sâlih Al-Fawzân,         │
│  Cheikh 'Abdul-Mouhsin Al-'Abbâd…│
│                                  │
│  Vêtements de sortie :           │
│  Khimar long noir et niqab.      │
│                                  │
│  Taille : 168 cm                 │
│  Emploi : enseignante.            │
│                                  │
│  Pourquoi le mariage :           │
│  [paragraphe long]               │
│                                  │
│  Souhaite ajouter :              │
│  [paragraphe optionnel]          │
│                                  │
│  ────────────────────────────    │
│                                  │
│  ┌──────────────────────────┐   │
│  │  Je souhaite une mise en │   │ ← bouton primaire
│  │  relation                 │   │
│  └──────────────────────────┘   │
│                                  │
│   N° 0247, visite enregistrée   │ ← watermark + log de visite
└──────────────────────────────────┘
```

Chaque section porte un titre en `caps tag`. Les valeurs sont en body, alignées à gauche. Pas de tableaux. Pas d'icônes. Le respect du contenu prime.

### 5.11 Modale de confirmation de mise en relation

```
┌──────────────────────────────────┐
│  ✕                                │
│                                  │
│  Confirmer la demande            │
│                                  │
│  Tu vas demander une mise en     │
│  relation avec n° 0312.          │
│                                  │
│  Elle recevra une notification   │
│  et pourra consulter ton profil  │
│  avant de répondre.              │
│                                  │
│  ┌──────────────────────────┐    │
│  │    Confirmer ma demande   │    │
│  └──────────────────────────┘    │
│                                  │
│           Annuler                │
└──────────────────────────────────┘
```

### 5.12 Page « Demandes reçues »

```
┌──────────────────────────────────┐
│  Demandes reçues                  │
│                                  │
│  À traiter (2)                   │ ← group
│  ┌──────────────────────────┐    │
│  │  N° 0512 souhaite une    │    │
│  │  mise en relation         │    │
│  │  Reçue le 28 avril        │    │
│  │  → Voir son profil       │    │
│  │  → Répondre               │    │
│  └──────────────────────────┘    │
│  ...                             │
│                                  │
│  Acceptées (3)  ▾                │ ← collapse
│  Refusées (1)   ▾                │
│  Closes (0)     ▾                │
└──────────────────────────────────┘
```

### 5.13 Page de réponse à une demande

```
┌──────────────────────────────────┐
│  Répondre à la demande de n° 0512 │
│                                  │
│  [Affichage du profil de 0512]   │ ← scroll
│                                  │
│  ──────────                      │
│                                  │
│  Ma réponse :                    │
│                                  │
│  ○ J'accepte. Voici le contact   │
│    de mon intermédiaire :         │
│    ┌────────────────────────┐    │
│    │                         │    │
│    └────────────────────────┘    │
│    Format : "Mon frère/ma sœur   │ ← helper
│    biologique [prénom],          │
│    [téléphone]"                  │
│                                  │
│  ○ J'accepte, mais je n'ai pas   │
│    d'intermédiaire pour le        │
│    moment.                        │
│                                  │
│  ○ Je ne suis pas intéressée,    │
│    'afwan.                        │
│                                  │
│  ┌──────────────────────────┐   │
│  │         Envoyer           │   │
│  └──────────────────────────┘   │
└──────────────────────────────────┘
```

### 5.14 Espace admin, file de modération

Tableau dense, fonctionnel, deux colonnes : liste à gauche, détail à droite (desktop). Sur mobile, navigation drill-down classique.

```
┌────────────────────────────────────────────────────────┐
│  Inscriptions en attente (5)                           │
├──────────────────┬─────────────────────────────────────┤
│  N° 0598  Femme  │  Profil n° 0598 (femme)             │
│  Reçu il y a 2 j │                                     │
│  ─────           │  [Affichage prévisualisé du profil  │
│                  │   tel qu'il sera publié]            │
│  N° 0597  Homme  │                                     │
│  Reçu il y a 1 j │  ⚠ Champ "intermédiaire" : possible │
│  ─────           │     numéro mal formaté.              │
│                  │                                     │
│  N° 0596  Femme  │  Macros :                           │
│  Reçu hier       │  [ Champ X incomplet           ▾ ]  │
│                  │                                     │
│  ...             │  Motif (si refus)                   │
│                  │  ┌──────────────────────────────┐   │
│                  │  │                               │   │
│                  │  └──────────────────────────────┘   │
│                  │                                     │
│                  │  ┌─────────┐ ┌──────────┐ ┌────────┐│
│                  │  │ Approuver │ Corriger │ │ Refuser││
│                  │  └─────────┘ └──────────┘ └────────┘│
└──────────────────┴─────────────────────────────────────┘
```

## 6. Design system résumé

> Détaillé dans `04-direction-artistique.md`. Voici la table de mapping vers shadcn/ui.

| Composant shadcn/ui | Override Zawaj |
|---------------------|----------------|
| `Button` | Couleurs (olive primaire), pas de shadow, hover sobre |
| `Input` | Bordure inférieure seule |
| `Textarea` | Bordure inférieure seule, auto-resize |
| `Checkbox` | Carré 18 px, check `olive` |
| `Radio` | Cercle 18 px, point `olive` |
| `Card` | Fond `sand`, bordure `mist`, radius 8 px |
| `Dialog` | Fond `cream`, overlay `ink` 60 % |
| `Sheet` | Fond `cream`, slide depuis bas (mobile) ou droite (desktop) |
| `Tabs` | Underline sobre |
| `Toast` | **Désactivé**. On utilise des bandeaux statiques en haut de page. |
| `Tooltip` | À utiliser uniquement sur les icônes admin |
| `Badge` | Pas d'usage en V1, sauf nombre de notifs en menu |

## 7. États et feedbacks

| État | Traitement |
|------|------------|
| Chargement | Texte « Chargement... » discret, pas de spinner kitsch. Skeleton si > 500 ms. |
| Succès | Bandeau `sand` avec point `olive` en haut de page, persistant jusqu'à dismiss. |
| Erreur | Bandeau `sand` avec liseré `brick` à gauche. Texte explicite, pas de jargon. |
| Vide (empty state) | Phrase courte centrée, suggestion d'action. |
| Non autorisé | Page 403 dédiée, sans détails techniques. |
| Inexistant | Page 404 sobre, lien retour accueil. |

## 8. Micro-interactions autorisées

- Hover sur carte profil : translation `-2px` sur axe Y, ombre douce.
- Apparition de carte profil dans la liste : fade-in `200 ms`.
- Focus input : transition de bordure `200 ms`.
- Cocher une checkbox : check apparaît instantanément (pas d'animation).
- Soumission de formulaire : bouton passe en état `loading` (spinner inline + label « Envoi… »).

**Tout le reste est interdit en V1.**

## 9. Copy UX critique

Cf. `06-brand-content.md` pour le ton de voix complet. Quelques exemples de copies à respecter :

- Bouton primaire d'action : verbe à l'infinitif, court (« Soumettre », « Continuer », « Envoyer »).
- Confirmation : *« Ta demande est bien arrivée. »* (présent de l'indicatif, voix passive, sobriété).
- Erreur de validation : *« L'email semble invalide. Vérifie le format. »* (jamais de point d'exclamation, jamais d'émoji).
- Empty state liste : *« Aucun profil ne correspond à tes filtres pour le moment. »*

## 10. Variantes responsive

| Breakpoint | Largeur | Comportement |
|------------|---------|--------------|
| `xs` | 0 – 479 | Mobile, layout vertical, menu burger |
| `sm` | 480 – 767 | Mobile large, idem |
| `md` | 768 – 1023 | Tablette, possibilité de 2 colonnes pour la liste profils |
| `lg` | 1024 – 1279 | Desktop, sidebar pour menu, 2-3 colonnes |
| `xl` | 1280+ | Desktop large, max-width container 1120 px |

Le projet est **mobile-first** : on conçoit d'abord en `xs`, on enrichit ensuite.

## 11. Tests utilisateurs recommandés avant lancement

À organiser auprès de la communauté WhatsApp d'origine :

1. **Compréhension de la page d'accueil** (5 personnes, 5 min) : « Que comprends-tu de ce site ? À quoi sert-il ? »
2. **Parcours d'inscription complet** (5 personnes, 15 min) : laisser remplir, observer, noter les blocages.
3. **Recherche d'un profil avec filtre** (3 personnes, 10 min).
4. **Test de réponse à une demande de mise en relation** (3 personnes, 5 min).
5. **Test admin** avec la gérante (1 personne, 30 min) sur les 5 actions admin principales.

KPIs des tests :
- Taux de complétion d'inscription sans aide.
- Temps moyen pour trouver les filtres.
- Compréhension du système d'intermédiaire (à demander explicitement).
