-- ============================================================
-- SEED RÔLES & PERMISSIONS - Plateforme GRC
-- ============================================================
-- Ce seed définit les rôles et permissions basés sur les
-- fonctionnalités réelles de la plateforme :
--   - Gestion des actifs et organisations
--   - Évaluation de criticité (DICT)
--   - Évaluation de conformité (grille, qualifications)
--   - Mise en conformité (soumission preuve + validation)
--   - Campagnes d'évaluation
--   - Administration (utilisateurs, rôles, permissions)
-- ============================================================

TRUNCATE TABLE role_permissions CASCADE;
TRUNCATE TABLE role CASCADE;
TRUNCATE TABLE permission CASCADE;

-- ============================================================
-- PERMISSIONS
-- ============================================================

-- Tableau de bord
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000001', 'Voir le tableau de bord', 'DASHBOARD_VIEW', 'Accès au tableau de bord global de la plateforme');

-- Organisations
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000010', 'Voir les organisations', 'ORGANISATION_VIEW', 'Consulter la liste et les détails des organisations'),
('a0000000-0000-0000-aaaa-000000000011', 'Gérer les organisations', 'ORGANISATION_MANAGE', 'Créer, modifier et supprimer des organisations');

-- Actifs informationnels
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000020', 'Voir les actifs', 'ACTIF_VIEW', 'Consulter la liste et les détails des actifs informationnels'),
('a0000000-0000-0000-aaaa-000000000021', 'Gérer les actifs', 'ACTIF_MANAGE', 'Créer, modifier et supprimer des actifs informationnels');

-- Affectations
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000030', 'Voir les affectations', 'AFFECTATION_VIEW', 'Consulter les affectations utilisateur-actif'),
('a0000000-0000-0000-aaaa-000000000031', 'Gérer les affectations', 'AFFECTATION_MANAGE', 'Créer, modifier et supprimer des affectations');

-- Campagnes d'évaluation
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000040', 'Voir les campagnes', 'CAMPAGNE_VIEW', 'Consulter les campagnes d''évaluation'),
('a0000000-0000-0000-aaaa-000000000041', 'Gérer les campagnes', 'CAMPAGNE_MANAGE', 'Créer, modifier, lancer et clôturer des campagnes d''évaluation');

-- Évaluation de criticité
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000050', 'Voir les évaluations de criticité', 'EVAL_CRITICITE_VIEW', 'Consulter les évaluations de criticité et leurs résultats'),
('a0000000-0000-0000-aaaa-000000000051', 'Évaluer la criticité', 'EVAL_CRITICITE_EVALUATE', 'Saisir les notes de criticité (DICT) pour un actif'),
('a0000000-0000-0000-aaaa-000000000052', 'Valider la criticité', 'EVAL_CRITICITE_VALIDATE', 'Valider une évaluation de criticité (passage A_VALIDER → VALIDEE)');

-- Évaluation de conformité
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000060', 'Voir les évaluations de conformité', 'EVAL_CONFORMITE_VIEW', 'Consulter les évaluations de conformité et leurs résultats'),
('a0000000-0000-0000-aaaa-000000000061', 'Évaluer la conformité', 'EVAL_CONFORMITE_EVALUATE', 'Saisir les notes de conformité pour les qualifications'),
('a0000000-0000-0000-aaaa-000000000062', 'Valider la conformité', 'EVAL_CONFORMITE_VALIDATE', 'Valider une évaluation de conformité (passage A_VALIDER → VALIDEE)');

-- Mise en conformité
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000070', 'Voir les mises en conformité', 'MISE_CONFORMITE_VIEW', 'Consulter les plans de mise en conformité et leur progression'),
('a0000000-0000-0000-aaaa-000000000071', 'Soumettre une preuve', 'MISE_CONFORMITE_SUBMIT', 'Joindre un fichier de preuve à une étape de mise en conformité (EN_COURS → A_VALIDER)'),
('a0000000-0000-0000-aaaa-000000000072', 'Valider une étape', 'MISE_CONFORMITE_VALIDATE', 'Valider une étape de mise en conformité après vérification de la preuve (A_VALIDER → VALIDEE)');

-- Configuration des grilles et référentiels
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000080', 'Voir les référentiels', 'REFERENTIEL_VIEW', 'Consulter les grilles, niveaux, qualifications et mesures de conformité/criticité'),
('a0000000-0000-0000-aaaa-000000000081', 'Gérer les référentiels', 'REFERENTIEL_MANAGE', 'Créer et modifier les grilles, niveaux, qualifications, mesures et étapes');

-- Utilisateurs et accès
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000090', 'Voir les utilisateurs', 'UTILISATEUR_VIEW', 'Consulter la liste des utilisateurs'),
('a0000000-0000-0000-aaaa-000000000091', 'Gérer les utilisateurs', 'UTILISATEUR_MANAGE', 'Créer, modifier et supprimer des utilisateurs'),
('a0000000-0000-0000-aaaa-000000000092', 'Gérer les rôles et permissions', 'ROLE_MANAGE', 'Créer et modifier les rôles et leurs permissions associées');

-- Profil utilisateur
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-0000000000a0', 'Voir son profil', 'PROFIL_VIEW', 'Consulter ses propres informations de profil, rôles et actifs assignés');

-- Journal d''audit
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-0000000000b0', 'Voir le journal d''audit', 'AUDIT_VIEW', 'Consulter l''historique des actions réalisées sur la plateforme');

-- Rapports
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-0000000000c0', 'Voir les rapports', 'RAPPORT_VIEW', 'Consulter les rapports de synthèse de la plateforme'),
('a0000000-0000-0000-aaaa-0000000000c1', 'Exporter les rapports', 'RAPPORT_EXPORT', 'Télécharger les rapports en PDF ou Excel');

-- ============================================================
-- RÔLES
-- ============================================================

-- 1. Administrateur : accès complet à la plateforme
INSERT INTO role (id, nom) VALUES
('b0000000-0000-0000-bbbb-000000000001', 'Administrateur');

-- 2. Responsable GRC : pilote les évaluations et validations
INSERT INTO role (id, nom) VALUES
('b0000000-0000-0000-bbbb-000000000002', 'Responsable GRC');

-- 3. Évaluateur : saisit les notes de criticité et conformité
INSERT INTO role (id, nom) VALUES
('b0000000-0000-0000-bbbb-000000000003', 'Évaluateur');

-- 4. Responsable Mise en Conformité : soumet les preuves d'étapes
INSERT INTO role (id, nom) VALUES
('b0000000-0000-0000-bbbb-000000000004', 'Responsable Mise en Conformité');

-- 5. Validateur : valide les évaluations et les étapes de mise en conformité
INSERT INTO role (id, nom) VALUES
('b0000000-0000-0000-bbbb-000000000005', 'Validateur');

-- 6. Auditeur : accès en lecture seule à tout
INSERT INTO role (id, nom) VALUES
('b0000000-0000-0000-bbbb-000000000006', 'Auditeur');

-- 7. Consultant : accès limité à ses propres actifs
INSERT INTO role (id, nom) VALUES
('b0000000-0000-0000-bbbb-000000000007', 'Consultant');

-- ============================================================
-- AFFECTATION DES PERMISSIONS AUX RÔLES
-- ============================================================

-- ----------------------------------------
-- Administrateur : TOUTES les permissions
-- ----------------------------------------
INSERT INTO role_permissions ("roleId", "permissionId")
SELECT 'b0000000-0000-0000-bbbb-000000000001', id FROM permission;

-- ----------------------------------------
-- Responsable GRC : tout sauf admin users/rôles
-- ----------------------------------------
INSERT INTO role_permissions ("roleId", "permissionId") VALUES
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000001'),  -- Dashboard
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000010'),  -- Org view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000011'),  -- Org manage
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000020'),  -- Actif view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000021'),  -- Actif manage
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000030'),  -- Affectation view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000031'),  -- Affectation manage
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000040'),  -- Campagne view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000041'),  -- Campagne manage
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000050'),  -- Criticité view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000051'),  -- Criticité evaluate
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000052'),  -- Criticité validate
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000060'),  -- Conformité view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000061'),  -- Conformité evaluate
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000062'),  -- Conformité validate
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000070'),  -- Mise en conformité view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000071'),  -- Mise en conformité submit
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000072'),  -- Mise en conformité validate
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000080'),  -- Référentiel view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000081'),  -- Référentiel manage
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000090'),  -- Utilisateur view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-0000000000a0'),  -- Profil view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-0000000000b0'),  -- Audit view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-0000000000c0'),  -- Rapport view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-0000000000c1');  -- Rapport export

-- ----------------------------------------
-- Évaluateur : évalue criticité + conformité
-- ----------------------------------------
INSERT INTO role_permissions ("roleId", "permissionId") VALUES
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000001'),  -- Dashboard
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000020'),  -- Actif view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000040'),  -- Campagne view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000050'),  -- Criticité view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000051'),  -- Criticité evaluate
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000060'),  -- Conformité view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000061'),  -- Conformité evaluate
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000070'),  -- Mise en conformité view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000080'),  -- Référentiel view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-0000000000a0');  -- Profil view

-- ----------------------------------------
-- Responsable Mise en Conformité : soumet les preuves
-- ----------------------------------------
INSERT INTO role_permissions ("roleId", "permissionId") VALUES
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000001'),  -- Dashboard
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000020'),  -- Actif view
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000050'),  -- Criticité view
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000060'),  -- Conformité view
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000070'),  -- Mise en conformité view
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000071'),  -- Mise en conformité SUBMIT
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000080'),  -- Référentiel view
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-0000000000a0');  -- Profil view

-- ----------------------------------------
-- Validateur : valide les évaluations et les étapes
-- ----------------------------------------
INSERT INTO role_permissions ("roleId", "permissionId") VALUES
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000001'),  -- Dashboard
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000020'),  -- Actif view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000040'),  -- Campagne view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000050'),  -- Criticité view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000052'),  -- Criticité VALIDATE
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000060'),  -- Conformité view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000062'),  -- Conformité VALIDATE
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000070'),  -- Mise en conformité view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000072'),  -- Mise en conformité VALIDATE
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000080'),  -- Référentiel view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-0000000000a0');  -- Profil view

-- ----------------------------------------
-- Auditeur : lecture seule sur tout
-- ----------------------------------------
INSERT INTO role_permissions ("roleId", "permissionId") VALUES
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000001'),  -- Dashboard
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000010'),  -- Org view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000020'),  -- Actif view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000030'),  -- Affectation view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000040'),  -- Campagne view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000050'),  -- Criticité view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000060'),  -- Conformité view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000070'),  -- Mise en conformité view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000080'),  -- Référentiel view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000090'),  -- Utilisateur view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-0000000000a0'),  -- Profil view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-0000000000b0'),  -- Audit view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-0000000000c0');  -- Rapport view

-- ----------------------------------------
-- Consultant : accès minimal (ses actifs, lecture)
-- ----------------------------------------
INSERT INTO role_permissions ("roleId", "permissionId") VALUES
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-000000000001'),  -- Dashboard
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-000000000020'),  -- Actif view
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-000000000050'),  -- Criticité view
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-000000000060'),  -- Conformité view
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-000000000070'),  -- Mise en conformité view
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-0000000000a0');  -- Profil view
