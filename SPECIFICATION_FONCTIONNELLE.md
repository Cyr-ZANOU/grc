# Portail GRC - Specification Fonctionnelle

## 1. Presentation Generale

Le **Portail GRC** (Gouvernance, Risques et Conformite) est une plateforme web permettant aux organisations de piloter l'ensemble de leur demarche de securite de l'information. Elle couvre les trois piliers du GRC :

- **Gouvernance** : gestion des actifs informationnels, organisations, utilisateurs, roles et permissions
- **Risques** : identification des menaces, evaluation de la criticite (DICT) et des risques (Probabilite x Impact), plans de traitement
- **Conformite** : evaluation de la conformite aux referentiels reglementaires, mise en conformite avec suivi des etapes et preuves

---

## 2. Architecture Technique

| Composant | Technologie | Port |
|-----------|------------|------|
| Frontend | Next.js 14 (App Router) + Tailwind CSS | 1001 |
| Backend | NestJS + TypeORM | 1002 |
| Base de donnees | PostgreSQL 15 | 1003 (interne: 5432) |
| Base audit | MongoDB 6 | 27017 |
| Conteneurisation | Docker Compose | - |

### Structure du projet

```
app/
├── docker-compose.yml
├── backend/                    # API NestJS
│   ├── src/
│   │   ├── app.module.ts       # Module racine (45+ modules)
│   │   ├── [module-name]/      # Un dossier par module
│   │   │   ├── *.entity.ts     # Entite TypeORM
│   │   │   ├── *.dto.ts        # DTO Swagger
│   │   │   ├── *.service.ts    # Logique metier
│   │   │   ├── *.controller.ts # Endpoints REST
│   │   │   └── *.module.ts     # Declaration module
│   │   └── common/enums/       # Enumerations partagees
│   └── uploads/                # Fichiers uploades (documents)
├── frontend/                   # Interface Next.js
│   └── src/
│       ├── app/
│       │   ├── page.tsx                    # Page de connexion
│       │   └── (dashboard)/               # Pages protegees
│       │       ├── layout.tsx              # Sidebar + Header
│       │       └── [page-name]/page.tsx    # Pages fonctionnelles
│       ├── components/                     # Composants reutilisables
│       │   ├── PermissionGuard.tsx         # Controle d'acces
│       │   └── ValidationPanel.tsx         # Workflow validation
│       └── hooks/
│           └── usePermissions.ts           # Hook RBAC
├── seeders/                    # Donnees initiales
│   ├── seed.sh                 # Script d'execution
│   ├── 01-organisations.sql
│   ├── 02-actifs.sql
│   ├── 03-roles-permissions.sql
│   ├── 04-conformite.sql
│   ├── 05-criticite.sql
│   ├── 06-risques.sql
│   └── 07-admin-utilisateur.sql
└── diagramme/
    └── classe.plantuml         # Diagramme de classes UML
```

---

## 3. Modules Fonctionnels

### 3.1 Gestion des Organisations et Actifs

**Organisations** : structure hierarchique (ministere > directions > services > unites).
Chaque organisation peut avoir un parent (arborescence).

**Actifs informationnels** : les ressources a proteger (applications, serveurs, bases de donnees, documents, reseaux, equipements, services cloud). Chaque actif est rattache a une organisation.

**Affectations** : lien entre un utilisateur, un role et un actif. Definit qui est responsable de quoi.

### 3.2 Gestion des Utilisateurs et Acces (RBAC)

**Authentification** : connexion par email/mot de passe (LDAP) ou NPI/mot de passe (PKI) via le fichier `npi_benin.json`. L'utilisateur doit etre enregistre dans le systeme GRC.

**Roles** (8 roles pre-configures) :
| Role | Description |
|------|------------|
| Administrateur | Acces complet (44 permissions) |
| Responsable GRC | Pilote toutes les evaluations et validations |
| Evaluateur | Saisit les notes de criticite, conformite et risque |
| Responsable Mise en Conformite | Soumet les preuves des etapes |
| Validateur | Valide les evaluations et etapes |
| Auditeur | Lecture seule sur toute la plateforme |
| Consultant | Acces limite a ses propres actifs |
| Responsable Incidents | Gere les incidents et actions correctives |

**Permissions** (44 permissions) couvrant : dashboard, organisations, actifs, affectations, campagnes, evaluations (criticite/conformite/risque), referentiels, incidents, documents, notifications, export/import, validation, utilisateurs, roles, audit, rapports, profil.

**Controle d'acces frontend** : le hook `usePermissions()` charge les permissions de l'utilisateur connecte et conditionne l'affichage du sidebar, des pages et des actions.

### 3.3 Campagnes d'Evaluation

Une campagne regroupe les evaluations d'une periode donnee. Statuts : `EN_COURS`, `TERMINEE`, `ANNULEE`.
Les evaluations de criticite, conformite et risque sont rattachees a une campagne.

### 3.4 Evaluation de la Criticite (DICT)

**Objectif** : mesurer la sensibilite intrinseque d'un actif selon 4 dimensions.

**Dimensions** :
- **D**isponibilite : impact d'une indisponibilite
- **I**ntegrite : impact d'une alteration des donnees
- **C**onfidentialite : impact d'une divulgation non autorisee
- **T**racabilite : capacite a retracer les actions

**Processus** :
1. L'admin configure la grille : dimensions, qualifications (questions), niveaux, correspondances
2. Dans une campagne, l'evaluateur repond a chaque qualification en selectionnant un niveau
3. A la validation, les scores sont calcules :
   - Score par dimension = moyenne des notes de la dimension
   - Score global = moyenne ponderee par les coefficients des dimensions
   - Niveau de criticite : Faible (<1.5), Modere (1.5-2.5), Significatif (2.5-3.5), Eleve (3.5-4.5), Critique (>=4.5)

**Workflow** : `EN_COURS` → `A_VALIDER` → `VALIDEE` (possibilite de reprendre a chaque etape)

### 3.5 Evaluation des Risques

**Objectif** : evaluer le niveau de danger de chaque menace pour un actif.

**Referentiels** :
- **Categories de menaces** : Cyberattaque, Erreur humaine, Panne technique, Catastrophe naturelle, Malveillance interne (CRUD administrable)
- **Catalogue de menaces** : 17 menaces pre-configurees, classees par categorie
- **Echelle de probabilite** : Rare (1), Peu probable (2), Possible (3), Probable (4), Quasi certain (5)
- **Echelle d'impact** : Negligeable (1), Mineur (2), Modere (3), Majeur (4), Catastrophique (5)
- **Grille de risque** : correspondance menace x probabilite (descriptions configurables)

**Processus** :
1. L'admin configure les referentiels (categories, menaces, echelles, grille)
2. L'evaluateur selectionne pour chaque menace : l'impact dans la colonne de probabilite correspondante (un seul geste donne les deux axes)
3. A la validation :
   - Score par menace = Probabilite x Impact (de 1 a 25)
   - Niveau : Faible (<6), Modere (6-11), Eleve (12-19), Critique (>=20)
   - Score global = moyenne de tous les scores de menaces
   - Distribution : nombre de risques par niveau

**Plans de traitement** : pour chaque risque, 4 strategies possibles :
- Accepter, Attenuer, Transferer, Eviter

### 3.6 Evaluation de la Conformite

**Objectif** : verifier si un actif respecte les exigences d'un referentiel reglementaire.

**Structure du referentiel** :
- **Standard** (ex: Loi APDP n 2017-20) → **Mesures** → **Qualifications** (questions) → **Niveaux de reponse**
- **Etapes de mesure** : actions concretes a mener pour chaque mesure

**Processus** :
1. L'admin configure le referentiel : standard, mesures, qualifications, niveaux, grille
2. L'evaluateur note chaque qualification
3. A la validation :
   - Score par mesure = moyenne des notes des qualifications
   - Score global = moyenne de tous les scores de mesures
   - Taux de conformite = (Score global / Score max) x 100
   - Niveau : Non Conforme, Partiellement Conforme, Conforme, Conforme Avance
   - Nombre de non-conformites

### 3.7 Mise en Conformite

Lorsqu'un actif est non conforme, un plan de mise en conformite est cree avec des etapes (actions a mener). Chaque etape a :
- Date cible et date de realisation
- Preuve / evidence (fichier ou description)
- Statut : `EN_COURS` → `A_VALIDER` → `VALIDEE` → `TERMINEE`

### 3.8 Gestion des Incidents

**Declaration** : titre, description, categorie, severite (CRITIQUE/MAJEUR/MODERE/MINEUR), actif concerne, menace associee, responsable, impact, action immediate.

**Workflow** : `DECLARE` → `EN_COURS` → `ESCALADE` → `RESOLU` → `CLOS`
- Dates automatiques : resolution a la resolution, cloture a la cloture
- Analyse post-incident : cause racine + lecons tirees

**Actions correctives** : type (CORRECTIVE/PREVENTIVE/AMELIORATION), responsable, date cible, statut (A_FAIRE/EN_COURS/TERMINEE).

### 3.9 Gestion Documentaire

Upload et stockage de fichiers (politiques, procedures, preuves, rapports). Categories : POLITIQUE, PROCEDURE, PREUVE, RAPPORT, AUTRE. Liaison optionnelle a un actif. Telechargement et suppression.

### 3.10 Notifications et Alertes

Generation automatique d'alertes (cron toutes les 6 heures) :
- Mises en conformite en retard (date cible depassee)
- Campagnes expirees (date fin depassee, statut EN_COURS)
- Incidents non traites depuis plus de 2 jours

Dropdown dans le header avec badge compteur, polling toutes les 60 secondes, marquage lu/tout lu.

### 3.11 Export / Import

**Export CSV** (avec BOM UTF-8 pour Excel) :
- Actifs informationnels
- Evaluations de criticite
- Evaluations de conformite
- Evaluations de risque
- Incidents

**Import CSV** : import en masse des actifs (colonnes: nom, description, type, organisation).

### 3.12 Workflow de Validation

Systeme de commentaires et approbations applicable a toute entite (evaluation criticite, conformite, risque, mise en conformite). Actions : SOUMIS, APPROUVE, REJETE, COMMENTAIRE, DEMANDE_REVISION. Timeline avec auteur, date et commentaire.

### 3.13 Journal d'Audit

Trace automatique de toutes les operations (creation, modification, suppression) sur toutes les entites. Stocke dans MongoDB avec : entite, action, utilisateur, etat avant/apres, timestamp.

### 3.14 Tableau de Bord

**Dashboard global** :
- 6 KPI : actifs, taux conformite, non-conformites, score risque, incidents ouverts, campagnes
- Jauge circulaire SVG du taux de conformite
- Heatmap 2x2 des risques
- 3 distributions (criticite, risques, conformite) avec barres proportionnelles
- 3 graphiques barres par actif (scores criticite, risque, conformite)
- Blocs incidents et mise en conformite

**Dashboard par actif** :
- 6 KPI (conformite, criticite, risque, incidents, non-conformites, evaluations)
- Repartition des risques (4 niveaux)
- 3 historiques (conformite, risques, criticite)
- Incidents lies a l'actif

### 3.15 Guides Explicatifs

3 pages de documentation dynamique (donnees chargees depuis l'API) :
- **Guide Criticite** : concept DICT, echelle, formules, seuils, workflow, qualifications
- **Guide Risque** : concept Probabilite x Impact, echelles, matrice, seuils, plans traitement, menaces
- **Guide Conformite** : structure referentiel, echelle, formules taux, niveaux, mise en conformite

---

## 4. Enumerations

| Enum | Valeurs |
|------|---------|
| StatutCampagne | EN_COURS, TERMINEE, ANNULEE |
| StatutEvaluation | EN_COURS, A_VALIDER, VALIDEE |
| StatutMiseEnConformite | EN_COURS, A_VALIDER, VALIDEE, TERMINEE |
| StatutIncident | DECLARE, EN_COURS, ESCALADE, RESOLU, CLOS |
| SeveriteIncident | CRITIQUE, MAJEUR, MODERE, MINEUR |
| StatutAction | A_FAIRE, EN_COURS, TERMINEE |
| TypeAction | CORRECTIVE, PREVENTIVE, AMELIORATION |
| TypeTraitementRisque | ACCEPTER, ATTENUER, TRANSFERER, EVITER |
| StatutTraitementRisque | A_TRAITER, EN_COURS, TRAITE |
| CategorieDocument | POLITIQUE, PROCEDURE, PREUVE, RAPPORT, AUTRE |
| TypeNotification | ECHEANCE, CAMPAGNE, EVALUATION, INCIDENT, SYSTEME |
| SeveriteNotification | INFO, WARNING, DANGER |
| ActionValidation | SOUMIS, APPROUVE, REJETE, COMMENTAIRE, DEMANDE_REVISION |

---

## 5. Demarrage du Projet

### Pre-requis
- Docker et Docker Compose installes
- Git

### Installation et lancement

```bash
# 1. Cloner le projet
git clone <url-du-repo>
cd app

# 2. Installer les dependances
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

# 3. Demarrer les services Docker
docker compose up -d

# 4. Attendre que le backend demarre (cree les tables automatiquement)
#    Verifier les logs :
docker logs app-grc-backend-1 --tail 5
#    Attendre le message : "Nest application successfully started"

# 5. Executer les seeders (donnees initiales)
./seeders/seed.sh

# 6. Acceder a l'application
#    Frontend : http://localhost:1001
#    Backend API : http://localhost:1002
#    Swagger : http://localhost:1002/api
```

### Execution des seeders

```bash
# Connexion directe (depuis la machine hote)
./seeders/seed.sh

# Ou via Docker
./seeders/seed.sh --docker

# Variables d'environnement personnalisables
DB_HOST=localhost DB_PORT=1003 DB_USER=grc_user DB_PASSWORD=grc_password DB_NAME=grc_db ./seeders/seed.sh
```

Les seeders inserent dans l'ordre :
1. 28 organisations (hierarchie ministerielle)
2. 24 actifs informationnels
3. 44 permissions + 8 roles + affectations
4. Referentiel conformite (standard APDP, mesures, qualifications, grille, campagne)
5. Referentiel criticite (4 dimensions DICT, 5 niveaux, qualifications)
6. Referentiel risques (5 categories, 17 menaces, 5 probabilites, 5 impacts)
7. Utilisateur administrateur initial

### Premiere connexion

```
URL :       http://localhost:1001
Email :     koffi.dossou@example.bj
NPI :       10020030040
Mot de passe : Dossou@2026
Role :      Administrateur (acces complet)
```

---

## 6. API REST

Tous les modules exposent des endpoints CRUD standards :
- `POST /[resource]` - Creer
- `GET /[resource]` - Lister
- `GET /[resource]/:id` - Detail
- `PATCH /[resource]/:id` - Modifier
- `DELETE /[resource]/:id` - Supprimer

Endpoints specifiques :
- `GET /utilisateur/:id/permissions` - Permissions de l'utilisateur
- `POST /evaluation-criticite/save-note` - Sauvegarder une note de criticite
- `POST /evaluation-risque/save-note` - Sauvegarder une note de risque
- `GET /evaluation-*/actif/:actifId` - Evaluations par actif
- `GET /incident/stats` - Statistiques des incidents
- `GET /incident/actif/:actifId` - Incidents par actif
- `GET /notification/unread` - Notifications non lues
- `GET /notification/count` - Compteur non lues
- `PATCH /notification/mark-all-read` - Marquer tout lu
- `POST /notification/generate` - Generer les alertes
- `GET /export-import/*/csv` - Export CSV
- `POST /export-import/actifs/import` - Import CSV
- `POST /document/upload` - Upload document
- `GET /document/:id/download` - Telecharger document
- `GET /commentaire-validation/entite/:type/:id` - Historique validation

Documentation Swagger : `http://localhost:1002/api`
