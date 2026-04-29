# 03. Cybersécurité & RGPD

> Vue expert sécurité applicative + délégué à la protection des données.
> Sur ce projet, la sécurité **est** le produit. Une fuite de profils détruirait la confiance instantanément.

---

## 1. Classification des données

| Catégorie | Exemples | Sensibilité | Article RGPD |
|-----------|----------|-------------|--------------|
| Identité | Numéro de membre, prénom (optionnel) | Modérée | Art. 6 |
| Authentification | Email, hash mot de passe, secret TOTP | **Élevée** | Art. 6 + 32 |
| **Religion** | Minhaj salafi, savants suivis, vêtements de sortie | **Sensible** | **Art. 9** |
| **Origine ethnique** | Ethnies, origines déclarées | **Sensible** | **Art. 9** |
| Vie privée matrimoniale | Statut, enfants, désir d'enfants | Élevée | Art. 6 |
| Contact intermédiaire | Téléphone, lien familial | **Très sensible** | Art. 6 |
| Localisation | Lieu où j'ai grandi, lieu de résidence | Élevée | Art. 6 |
| Comportement | Visites de profils, demandes envoyées | Modérée | Art. 6 |
| Logs techniques | IP hashée, user-agent | Faible | Art. 6 |

**Conclusion :** ce projet traite des données dites « particulières » au sens de l'article 9 RGPD (religion, origine). Cela impose une base légale renforcée (consentement explicite éclairé) et une étude d'impact (AIPD/DPIA) **obligatoire**.

## 2. Bases légales et finalités

| Traitement | Base légale | Durée de conservation |
|------------|-------------|------------------------|
| Création de compte et publication de profil | Consentement explicite (Art. 9.2.a) | Jusqu'à désinscription + 30 j |
| Mise en relation entre membres | Exécution du service demandé (Art. 6.1.b) | Liée à la durée d'adhésion |
| Notifications email | Consentement | Désactivable, suppression à la désinscription |
| Logs d'audit | Intérêt légitime (sécurité) | 12 mois |
| Statistiques anonymisées | Intérêt légitime | Indéfinie (anonymisation effective) |
| Sauvegardes | Obligation contractuelle | 30 jours rotatifs |

## 3. AIPD / DPIA

Une AIPD doit être réalisée avant la mise en production. Sections minimales :

1. Description du traitement (finalité, données, flux).
2. Évaluation de la nécessité et de la proportionnalité.
3. Évaluation des risques pour les personnes (atteinte à la vie privée, discrimination, harcèlement).
4. Mesures techniques et organisationnelles (cf. § 6 et 7 ci-dessous).
5. Plan de revue annuelle.

Modèle disponible sur le site de la CNIL, à remplir par la gérante avec assistance juridique.

## 4. Modèle de menaces (STRIDE adapté)

### 4.1 Spoofing (usurpation)

| Menace | Risque | Mitigation |
|--------|--------|------------|
| Création de faux profil pour collecter des contacts | Élevé | Modération humaine + email vérifié + Turnstile |
| Usurpation d'un membre existant | Modéré | Argon2id + 2FA optionnel + détection des connexions inhabituelles |
| Phishing de la gérante | Critique | 2FA obligatoire admin + sensibilisation + URL admin sur sous-domaine séparé |

### 4.2 Tampering (altération)

| Menace | Risque | Mitigation |
|--------|--------|------------|
| Manipulation des paramètres de filtres pour voir des profils du même genre | Élevé | RLS PostgreSQL, la BDD refuse même si l'API était permissive |
| Modification de profil non autorisée | Modéré | Toute modif passe en `PENDING_EDIT`, signature des Server Actions, vérification ownership |
| Injection SQL | Critique | Prisma (paramétré), aucune requête raw sans sanitization |

### 4.3 Repudiation (déni)

| Menace | Risque | Mitigation |
|--------|--------|------------|
| Un membre nie avoir fait une demande de contact | Modéré | `AuditLog` immuable côté admin, horodatage signé |
| Un admin nie avoir refusé un profil | Modéré | Idem, action loguée avec hash IP et timestamp |

### 4.4 Information disclosure (divulgation)

| Menace | Risque | Mitigation |
|--------|--------|------------|
| Scraping massif des profils par bot | **Critique** | Auth obligatoire + rate limit + watermark dynamique + détection d'anomalie |
| Fuite de la BDD | Critique | TLS partout, secrets en variables d'environnement, BDD non exposée publiquement, chiffrement at-rest, sauvegardes chiffrées |
| Vue côté serveur exposant des champs internes | Élevé | DTO stricts, jamais retourner l'objet User complet, allowlist explicite |
| Métadonnées dans les emails (gravatar, leak IP) | Modéré | Pas de pixel tracker, pas d'image distante |

### 4.5 Denial of service

| Menace | Risque | Mitigation |
|--------|--------|------------|
| Spam de demandes de mise en relation | Modéré | Rate limit par utilisateur (max 5 demandes/24h en V1) |
| Submit en boucle du formulaire d'inscription | Modéré | Turnstile + rate limit IP |
| Attaque applicative (Slowloris, etc.) | Modéré | Délégué à Vercel + Cloudflare |

### 4.6 Élévation de privilège

| Menace | Risque | Mitigation |
|--------|--------|------------|
| Un membre devient admin | Critique | Rôle assigné en BDD uniquement, pas d'API exposée. Vérif rôle systématique côté serveur. |
| Bypass de RLS via un service role mal configuré | Critique | Service role utilisé **uniquement** dans des routes admin verrouillées par middleware |

## 5. Menaces spécifiques au projet (hors STRIDE)

### 5.1 Contournement du cloisonnement homme/femme
- **Menace** : un homme tente de voir des profils de frères, ou inversement. Risque : violation de la règle religieuse fondamentale → perte de confiance immédiate.
- **Mitigation** : RLS BDD + tests E2E de vérification + revue de code obligatoire sur toute requête `Profile.findMany`.

### 5.2 Tentative de communication directe via les champs libres
- **Menace** : un·e membre insère son numéro / email / @ Instagram dans un champ texte du profil pour contourner la médiation.
- **Mitigation** : détection regex à la soumission, flag à la modération, refus systématique avec explication.

### 5.3 Doxxing / harcèlement après une mise en relation refusée
- **Menace** : un membre utilise les infos de profil d'une personne qui l'a refusé pour la harceler hors plateforme.
- **Mitigation** : pas de prénom complet dans les profils, pas de localisation précise (ville et non adresse), procédure de signalement, possibilité de désactiver son profil instantanément, blocage technique (un membre refusé ne peut plus voir le profil de la personne qui a refusé).

### 5.4 Compromission du compte gérante
- **Menace** : si l'unique admin est compromis, c'est tout le système qui tombe.
- **Mitigation** : 2FA obligatoire, alerte mail à chaque connexion admin, IP allowlist optionnelle, logs externalisés (un attaquant ne peut pas effacer ses traces).

### 5.5 Fuite par l'intermédiaire
- **Menace** : un intermédiaire mal intentionné collecte les contacts qu'il reçoit pour les revendre.
- **Mitigation** : hors périmètre technique, mais alerté dans les CGU et la FAQ. Possibilité côté admin de bannir un intermédiaire récurrent.

## 6. Mesures techniques

### 6.1 Authentification
- Argon2id, paramètres recommandés OWASP 2024 (m=64MB, t=3, p=4).
- Mots de passe : 12 caractères min, vérif HIBP, rejet des 10 000 mots de passe les plus communs.
- 2FA TOTP optionnel membre / **obligatoire admin**.
- Verrouillage : 5 tentatives ratées → 15 min, 10 → 24 h + alerte mail.
- Magic link 15 min de validité, single-use.
- Cookies de session : `httpOnly`, `secure`, `sameSite=lax`.
- Rotation du token de session à chaque connexion sensible.

### 6.2 Autorisation
- Vérification du rôle et du genre **dans chaque** Server Action et route API.
- Pas de logique d'autorisation côté client.
- Politique RLS en BDD (Supabase) doublant les vérifications applicatives.
- Tests dédiés (« can a male user fetch a female profile via raw SQL? expected: yes / via the app: yes / a male profile? expected: no »).

### 6.3 Validation des entrées
- Tous les inputs validés par **Zod** côté serveur.
- Allowlist > blocklist : on définit ce qui est autorisé, pas ce qui ne l'est pas.
- Limites strictes (longueurs de chaîne, formats).
- Détection regex des patterns interdits (téléphones, emails, urls) dans les champs profil.

### 6.4 Sortie & XSS
- React échappe par défaut, mais : aucun `dangerouslySetInnerHTML` sans sanitization (DOMPurify).
- CSP stricte :
  ```
  Content-Security-Policy:
    default-src 'self';
    script-src 'self' 'nonce-{nonce}' challenges.cloudflare.com;
    style-src 'self' 'unsafe-inline';
    img-src 'self' data:;
    connect-src 'self' *.sentry.io;
    frame-src challenges.cloudflare.com;
    frame-ancestors 'none';
  ```
- Headers : `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
- HSTS : `max-age=63072000; includeSubDomains; preload`.

### 6.5 Anti-CSRF
- Server Actions Next.js : protection intégrée via origin check.
- API Routes : vérification du header `Origin` + double-submit cookie pour les opérations critiques.

### 6.6 Rate limiting
- Stocké dans Redis (Upstash) ou Supabase via une table dédiée.

| Endpoint | Limite |
|----------|--------|
| Inscription | 3 / IP / heure |
| Login | 5 / 15 min / compte |
| Demande de mise en relation | 5 / membre / 24 h |
| Formulaire de contact | 3 / IP / heure |
| Recherche profils | 60 / minute / membre |
| Détail profil | 30 / minute / membre |

### 6.7 Watermark dynamique
Sur la page profil détaillé, on incruste discrètement (CSS `::before` répété + filigrane SVG) le numéro de membre du **visiteur**. En cas de capture d'écran qui circulerait, on remonte la fuite.

### 6.8 Anti-bot
- Cloudflare Turnstile sur inscription + login + formulaire de contact.
- Honeypot (champ caché « surname ») dans les formulaires publics.

### 6.9 Chiffrement
- En transit : TLS 1.3 obligatoire (Vercel + Supabase).
- Au repos : chiffrement disque Supabase (AES-256, géré par AWS KMS via Supabase).
- Secrets : Vercel env vars, jamais dans le code, rotation tous les 90 j (DB credentials, API keys).
- Backups : exportés et chiffrés GPG avant dépôt sur stockage froid.

### 6.10 Logs et audit
- Tous les événements sensibles loggués dans `AuditLog` :
  - login OK / KO
  - validation / refus profil
  - demande / réponse de mise en relation
  - modification de profil
  - changement de mot de passe
  - actions admin
- IP **hashée** (SHA-256 + sel) avant stockage. On peut détecter une corrélation sans pouvoir réidentifier.
- Logs externalisés dans Axiom (région UE).
- Alertes Sentry sur erreurs 5xx, login KO en pic, montée d'erreurs métier.

### 6.11 Dépendances
- `pnpm audit` en CI, blocage du build sur faille critique.
- Renovate (ou Dependabot) en automatique.
- Lockfile commit obligatoire.
- Audit annuel (SCA tool : Snyk, Socket.dev).

## 7. Mesures organisationnelles

### 7.1 Politique d'accès
- Un seul rôle admin en V1 = la gérante.
- L'éventuel développeur n'a accès à la prod que via une identité distincte, MFA, et logs.
- Aucun accès direct à la BDD prod hors urgence (procédure documentée).
- Revue trimestrielle des accès.

### 7.2 Politique de mot de passe et MFA pour la gérante
- Phrase de passe ≥ 16 caractères, gestionnaire de mots de passe.
- 2FA matériel (clé YubiKey) recommandé en complément du TOTP.
- Récupération : codes de secours imprimés et stockés hors ligne.

### 7.3 Procédure d'incident
1. **Détection** (Sentry, alerte rate limit, signalement membre).
2. **Confinement** : désactivation du compte / IP, suppression de la session, gel des actions sensibles.
3. **Évaluation** : nature, périmètre, données concernées.
4. **Notification** :
   - CNIL sous **72 h** si fuite de données personnelles (Art. 33).
   - Personnes concernées si risque élevé (Art. 34).
5. **Communication** : message gérante (gabarit pré-rédigé en annexe CGU).
6. **Post-mortem** : documenté, mesures correctives.

### 7.4 Procédure d'exercice des droits
La gérante reçoit les demandes via un email dédié `dpo@…`. Réponse sous 30 jours :

| Droit | Action |
|-------|--------|
| Accès (Art. 15) | Export JSON complet du compte (auto via espace membre) |
| Rectification (Art. 16) | Via le mécanisme normal de modification de profil |
| Effacement (Art. 17) | Suppression du compte → désinscription + purge sous 30 j |
| Limitation (Art. 18) | Désactivation temporaire (V2) ou retrait du profil |
| Portabilité (Art. 20) | Export JSON / CSV |
| Opposition (Art. 21) | Désinscription |

### 7.5 Sous-traitants RGPD

| Sous-traitant | Rôle | Localisation | Accord |
|---------------|------|--------------|--------|
| Vercel | Hébergement front | EU (Frankfurt) | DPA signé |
| Supabase | BDD + Auth | EU (Frankfurt) | DPA signé |
| Resend | Email transactionnel | EU possible | DPA signé |
| Cloudflare | DNS + Turnstile | Mondial | DPA signé, Turnstile sans cookies |
| Sentry | Monitoring erreurs | EU (Frankfurt) | DPA signé, scrubbing PII activé |
| Axiom | Logs | EU | DPA signé |

**Pas de Google Analytics. Pas de Meta pixel. Pas de TikTok. Pas de tracker publicitaire.**

## 8. Politique de confidentialité, points clés à intégrer

À rédiger par juriste, mais doit contenir au minimum :

- Identité du responsable de traitement (la gérante, en nom propre ou via une assoc loi 1901).
- Coordonnées (email DPO).
- Finalités précises de chaque collecte.
- Mention article 9 pour religion + ethnie, avec recueil du consentement explicite à l'inscription.
- Liste des sous-traitants.
- Pas de transfert hors UE.
- Durées de conservation.
- Droits des personnes et procédure d'exercice.
- Recours auprès de la CNIL.
- Date de dernière mise à jour.

## 9. CGU, points spécifiques

- Définition claire du rôle d'intermédiaire et de la responsabilité du membre dans le choix de son intermédiaire.
- Interdiction d'utiliser les contacts reçus à d'autres fins que la mise en relation matrimoniale.
- Interdiction de prendre des captures d'écran et de diffuser des profils.
- Sanctions : avertissement → suspension → bannissement définitif.
- Procédure de signalement.
- Loi applicable (France) et juridiction compétente.

## 10. Tests de sécurité

| Test | Fréquence | Outil |
|------|-----------|-------|
| Linter sécurité (eslint-plugin-security) | À chaque commit | CI |
| SAST (CodeQL ou Semgrep) | À chaque PR | GitHub Actions |
| Dépendances vulnérables | Quotidien | Renovate |
| Tests E2E des règles métier critiques | À chaque PR | Playwright |
| Pentest manuel | Avant mise en prod, puis annuel | Prestataire externe |
| Revue de logs | Hebdomadaire | Manuelle |
| Test de restauration de backup | Trimestriel | Manuel |

## 11. Bonnes pratiques transverses

- ✅ Aucune donnée sensible dans les logs (password, contact intermédiaire).
- ✅ Aucune URL avec un token sensible en GET dans Sentry/Axiom.
- ✅ Aucun email envoyé en clair contenant des champs profil (juste un lien vers l'espace membre).
- ✅ Confirmation à double facteur pour suppression de compte.
- ✅ Possibilité de révoquer une demande de mise en relation tant qu'elle n'a pas été acceptée.
- ✅ Délai de réflexion : un compte désinscrit reste réactivable pendant 7 jours, puis purge.

## 12. Annexe, checklist sécurité avant mise en prod

```
[ ] AIPD réalisée et archivée
[ ] CGU et politique de confidentialité publiées et acceptées à l'inscription
[ ] DPA signés avec tous les sous-traitants
[ ] Variables d'environnement audit (aucun secret en clair, aucun en dur)
[ ] HTTPS obligatoire, redirection automatique
[ ] Headers de sécurité tous présents (CSP, HSTS, X-Frame-Options, etc.)
[ ] Rate limiting configuré et testé
[ ] 2FA admin actif et testé
[ ] Backups quotidiens en place + 1 restauration testée
[ ] Sentry configuré, scrubbing PII activé
[ ] Pentest externe passé, findings critiques traités
[ ] Procédure d'incident écrite et imprimée
[ ] Email DPO actif et redirigé vers la gérante
[ ] Tests E2E de RM-01 (cloisonnement) verts
```
