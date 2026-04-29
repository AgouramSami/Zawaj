# 04. Direction artistique

> Vue Directeur Artistique. La promesse visuelle du projet, sans toucher au code.

---

## 1. Brief créatif en une phrase

> *« Une plateforme aussi posée qu'un majlis de famille, aussi claire qu'une page blanche, aussi sérieuse qu'un acte qui engage à vie, sans être triste. »*

## 2. Concept directeur : *Sobriété lumineuse*

Trois mots qui doivent gouverner toute décision visuelle :

1. **Posé** : rien ne bouge sans raison, l'œil n'est jamais agressé, on ne « scrolle » pas, on lit.
2. **Lumineux** : la lumière naturelle d'un matin, pas le néon d'une appli de rencontre.
3. **Honoré** : chaque profil est traité avec la même dignité qu'une demande en mariage écrite à la main.

### À éviter formellement

- ❌ Cœurs, fleurs, calligraphies arabes décoratives surchargées.
- ❌ Photographies de couples (illustration ou stock).
- ❌ Dégradés violet/rose/orange « apps de dating ».
- ❌ Néons, glassmorphism, blob backgrounds, icônes 3D animées.
- ❌ Émojis dans l'interface (jamais).
- ❌ Effets de pop-up agressifs, badges « nouveau ! », gamification.

## 3. Inspirations (mood board verbal)

À montrer à la gérante :

- L'éditorial calme de **Are.na** : grilles aérées, pas de couleur dominante, typographie qui parle.
- La sobriété de **Notion** mais avec plus de personnalité.
- La typographie d'un livre relié : *Folio Society* style.
- L'usage du blanc cassé d'**Aesop** sans son côté luxe ostentatoire.
- L'organisation d'**Ana Roš** ou des sites de petites maisons d'édition (Allia, Verticales).
- Le respect des contenus religieux dans la mise en page d'éditions soignées du Coran (sans la décoration → juste la *mise en respect du texte*).

**Et surtout pas** : Tinder, Bumble, Match, Meetic, ou n'importe quelle app de rencontre. Le design doit signifier dès la première seconde *« ce site n'est pas comme les autres »*.

## 4. Système de couleurs

### 4.1 Palette principale

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   Encre        Sable       Crème       Olive        Brique      │
│   #1B1A17     #E9E2D4     #F8F4EB     #6B7551     #B5532A      │
│   ████        ░░░░         ····         ▓▓▓▓         ▒▒▒▒        │
│                                                                 │
│   texte       fond         fond         accent      avert.      │
│   principal   secondaire   primaire     calme       /erreur     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

| Token | Hex | Rôle |
|-------|-----|------|
| `--ink` | `#1B1A17` | Texte principal, presque-noir chaud (jamais `#000`) |
| `--ink-soft` | `#3D3A33` | Texte secondaire |
| `--cream` | `#F8F4EB` | Fond primaire (toute la plateforme) |
| `--sand` | `#E9E2D4` | Fond secondaire (cartes profils, sections) |
| `--olive` | `#6B7551` | Accent principal, boutons, liens actifs |
| `--olive-dark` | `#4F5A3D` | Hover de l'accent |
| `--olive-veil` | `#6B75510D` | Surbrillance (5 % d'olive sur cream) |
| `--brick` | `#B5532A` | Erreurs, refus, alertes, **utilisé avec parcimonie** |
| `--mist` | `#D9D2C2` | Bordures, séparateurs |

### 4.2 Règles d'usage couleur

- 70 % `cream`, 20 % `sand`, 8 % `ink` (typographie), 2 % `olive` (accents). Le reste du spectre n'apparaît qu'en cas d'erreur.
- **Pas de gradient.** Aucun. Une couleur pleine, ou rien.
- Les boutons primaires sont en `olive` plein, texte `cream`. Les secondaires en bordure `ink` 1 px, texte `ink`.
- L'olive est un vert *ottoman lavé*, à mille lieues du vert criard. Si à un moment quelqu'un dit « ça fait pharmacie », c'est qu'on s'est trompé de teinte.

### 4.3 Mode sombre

À traiter en V2. Si développé, **inverser dans la chaleur, pas dans le bleu** :

| Token | Hex (dark) |
|-------|------------|
| `--ink` (devient fond) | `#1B1A17` |
| `--cream` (devient texte) | `#EFE9DA` |
| `--sand` | `#2A2722` |
| `--olive` | `#9CAB7E` (plus clair pour le contraste) |

## 5. Typographie

### 5.1 Couples typographiques retenus

**Choix principal :**
- **Display** : `Fraunces` (variable, axe `opsz` et `SOFT`), caractère, modernité, sérieux. Utilisée pour titres, baseline, numéros de membre stylisés.
- **Body** : `Inter Tight` ou `Söhne`, lisibilité parfaite à toutes tailles, neutralité élégante.

> *Note: si on veut éviter Inter (cf. consigne « pas de fonts génériques »), on remplace par `Söhne` (commercial), ou `Aktiv Grotesk`, ou en libre `Geist Sans`.*

**Alternative envisagée :** `GT Sectra` (display) + `Söhne` (body), encore plus éditorial, plus cher en licence.

### 5.2 Échelle typographique

```
Taille    Poids    Usage
─────────────────────────────────────────
72/80     400      Hero baseline (desktop)
56/64     400      Hero baseline (tablette)
40/48     400      Hero baseline (mobile)
32/40     400      H1 page
24/32     500      H2 section
18/28     500      H3 sous-section
16/26     400      Corps de texte (par défaut)
14/22     400      Métadonnées, légendes
12/20     500      Caps tags / labels (uppercase, letter-spacing 0.08em)
```

### 5.3 Règles typographiques

- Italique uniquement sur les termes religieux translittérés (*hijrah*, *minhaj*, *zawaj*) et les citations.
- Pas de tout-majuscules sur des mots français longs (sauf labels courts < 12 caractères).
- Justification : alignée à gauche, jamais justifiée (les paragraphes courts en français mal justifiés produisent des lézardes).
- Veuves et orphelines à éviter sur les pages éditoriales (FAQ, règlement) : `text-wrap: pretty;`.
- Numéros de membre toujours en *tabular figures* (`font-variant-numeric: tabular-nums`).

## 6. Logo

### 6.1 Direction conceptuelle

**Logotype, pas pictogramme.** Le nom est tellement spécifique qu'un symbole serait redondant. Le logo est purement typographique.

Trois pistes à explorer :

#### Piste A, *Le fil*
`Petites Annonces Zawaj` en `Fraunces` italic, sur deux lignes :
```
Petites Annonces
       Zawaj
```
Une fine ligne horizontale (1 pt) sous *Petites Annonces*, comme une marque de carnet. Sobre, papier-craft, intemporel.

#### Piste B, *Le n° de membre*
Le mot `Zawaj` mis en valeur, précédé d'un petit `n°` souligné. Référence directe au système de numéros de membre, signature du projet.
```
n° Zawaj
   Petites annonces
```

#### Piste C, *Bilingue discret*
`Petites Annonces زواج`, le mot zawaj est écrit en arabe sans calligraphie ornementale, dans une police arabe contemporaine sobre (`Tasmim`, `RTL Mono`). Risqué : nécessite une exécution typographique parfaite.

**Recommandation** : explorer A et C en priorité. Tester avec la communauté.

### 6.2 Espace de protection
Aucun élément graphique ou texte à moins de la hauteur de la lettre *z* (hauteur d'x du mot Zawaj) autour du logo.

### 6.3 Tailles minimales
- Web : 120 px de large minimum.
- Favicon : monogramme `Z` dérivé du logo.

## 7. Iconographie

### 7.1 Style
- Icônes **lineart** uniquement, 1.5 px stroke, terminaisons rondes.
- Aucune icône remplie, aucune icône colorée.
- Bibliothèque retenue : **Lucide** (subset) ou icônes custom dessinées au pixel près.

### 7.2 Icônes à proscrire
- Cœur ❤️
- Bague de mariage 💍
- Famille de petits personnages
- Cupidon
- Étoiles décoratives
- Croissant + étoile (cliché orientalisant)

### 7.3 Quelques icônes nécessaires
- Recherche, filtre, profil (silhouette neutre, surtout pas genrée), enveloppe, cloche (notification), case à cocher, croix, check, flèche.

## 8. Photographie & illustration

### 8.1 Photographie
**Aucune photographie de personne.** C'est une règle.

Photos atmosphériques **autorisées avec parcimonie** sur les pages publiques (accueil, contact) : matières (papier, lin, bois clair), lumière naturelle, paysages neutres (montagne, désert d'aube, mer calme, *jamais* un coucher de soleil cliché). Pas de visage humain, même en arrière-plan flouté.

### 8.2 Illustration
Préférée à la photo. Style :
- Trait fin, monochrome `ink`.
- Sujets : objets symboliques (encrier, livre fermé, lettre cachetée, datte, calligraphe stylisé), motifs géométriques inspirés de la marqueterie islamique mais **revisités et simplifiés** (jamais photocopiés).
- Évite les figures humaines.

Référence stylistique : illustrations de *The New York Review of Books* dans leur version la plus sobre.

## 9. Système d'espacement

Échelle 4-pt (multiples de 4) :

```
0    4    8    12   16   24   32   48   64   96   128
xs   xs+  s    s+   m    m+   l    l+   xl   xl+  2xl
```

### Règles

- Marges entre sections : minimum `64`.
- Padding interne d'une carte profil : `24` desktop, `16` mobile.
- Espacement vertical entre paragraphes de texte : `16`.
- Pas d'éléments collés à un bord (toujours au moins `16` de respiration).

## 10. Composants visuels clés

### 10.1 La « carte profil » (élément central de l'identité)

Un rectangle vertical légèrement plus haut que large (ratio 4:5).

```
┌─────────────────────────────────┐
│                                 │
│  N° 0247                        │ ← numéro en Fraunces, taille moyenne
│  ────                           │
│                                 │
│  Maghrébine, 26-30 ans          │ ← métadonnées clés en body 16
│  Jamais mariée, sans enfant     │
│  Région parisienne              │
│                                 │
│  Hijrah :  À moyen terme        │ ← une seule donnée mise en label
│                                 │
│                                 │
│                  Lire le profil ›│ ← lien sobre, alignement bas-droit
└─────────────────────────────────┘
```

- Fond `sand`, bordure `mist` 1 px, radius `8 px` (jamais 16, jamais 0).
- Hover : translation y de -2 px et ombre douce (8 % d'opacité).
- Pas de skeleton clinquant, simple fade-in `200 ms`.

### 10.2 Le bouton

- **Primaire** : fond `olive`, texte `cream`, padding `12 24`, radius `6 px`, label en `Inter Tight 500`.
- **Secondaire** : fond transparent, bordure `ink` 1 px, texte `ink`.
- **Tertiaire** : underline simple, pas de fond.
- **Destructif** : bordure `brick`, texte `brick`. Confirmation systématique.

Au hover, jamais d'effet *bounce* ou *scale*. Une simple transition `background-color 200ms ease-out` suffit.

### 10.3 Le formulaire

- Inputs : pas de bordure 4 côtés. Une **bordure inférieure** seule, `ink-soft` 1 px, qui passe en `olive` en focus.
- Label en haut, helper en bas en `14`. Erreur en `brick`, jamais en rouge sang.
- Champs longs : auto-resize textarea.

### 10.4 La notification

Ce n'est pas un *toast* qui pop. C'est une ligne discrète qui s'ajoute en haut de la page sous le menu, en `sand` avec un point `olive` à gauche. Elle reste tant que l'utilisateur ne l'a pas dismissée. Pas de son, pas de mouvement.

## 11. Animation & motion

### Principes

- **Less is honored.** Toute animation doit servir la compréhension, jamais la séduction.
- Durée standard : `200 ms`. `300 ms` pour les apparitions de page. **Jamais plus de `400 ms`.**
- Easing : `ease-out` ou `cubic-bezier(0.2, 0.0, 0.2, 1)`. Jamais de bounce.
- Respect de `prefers-reduced-motion: reduce` → désactivation totale.

### Cas autorisés
- Apparition d'une carte profil (fade-in léger).
- Transition de page (fade simple, pas de slide latéral).
- Focus sur un input (changement de couleur de bordure).
- Hover sur un bouton (changement de fond instantané).

### Cas interdits
- Parallaxe.
- Compteurs animés.
- Scroll hijacking.
- Confettis lors d'une mise en relation acceptée. **Surtout pas.**

## 12. Tone visuel par page

| Page | Densité | Émotion visée |
|------|---------|---------------|
| Accueil | Très aérée | Confiance, calme |
| Inscription | Centrée, focus unique | Sérieux, étape par étape |
| Liste profils | Grille structurée | Organisation, respect |
| Détail profil | Lecture longue | Présence, lecture posée |
| Demande de mise en relation | Modal sobre | Engagement |
| Espace admin | Dense, fonctionnel | Efficacité, pas de fioriture |
| FAQ / Règlement | Éditorial | Transparence |

## 13. Charte d'usage du nom et du symbole

- Le nom complet « Petites Annonces Zawaj » s'écrit toujours avec capitales initiales.
- En usage abrégé : « Zawaj » (jamais « PAZ », jamais en majuscules).
- Le mot zawaj en italique uniquement quand il est employé comme mot arabe expliqué (« le zawaj, c'est-à-dire le mariage »). Sinon en romain comme nom de marque.

## 14. Livrables design attendus

- [ ] Logo principal + variantes (claire, sombre, monogramme), formats SVG + PNG.
- [ ] Palette en `tailwind.config.ts` + variables CSS.
- [ ] Bibliothèque de composants Figma (atomic) calée sur les composants shadcn/ui.
- [ ] 12 maquettes haute-fidélité (cf. § 5 du document `05-ux-ui.md`).
- [ ] Maquette de l'espace admin.
- [ ] Templates email (4 templates principaux).
- [ ] Favicon, manifest PWA, image OG.
- [ ] Guide d'usage du logo (1 page).
