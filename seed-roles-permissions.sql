-- ============================================================
-- SEED ROLES & PERMISSIONS - Plateforme GRC
-- ============================================================
-- Couvre toutes les fonctionnalités :
--   - Gestion des actifs et organisations
--   - Evaluation de criticite (DICT)
--   - Evaluation de conformite
--   - Evaluation des risques (menaces, probabilite x impact)
--   - Mise en conformite
--   - Gestion des incidents
--   - Gestion documentaire
--   - Notifications
--   - Export / Import
--   - Workflow de validation
--   - Campagnes d'evaluation
--   - Administration (utilisateurs, roles, permissions)
-- ============================================================

TRUNCATE TABLE role_permissions CASCADE;
TRUNCATE TABLE role CASCADE;
TRUNCATE TABLE permission CASCADE;

-- ============================================================
-- PERMISSIONS
-- ============================================================

-- Tableau de bord
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000001', 'Voir le tableau de bord', 'DASHBOARD_VIEW', 'Acces au tableau de bord global de la plateforme');

-- Organisations
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000010', 'Voir les organisations', 'ORGANISATION_VIEW', 'Consulter la liste et les details des organisations'),
('a0000000-0000-0000-aaaa-000000000011', 'Gerer les organisations', 'ORGANISATION_MANAGE', 'Creer, modifier et supprimer des organisations');

-- Actifs informationnels
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000020', 'Voir les actifs', 'ACTIF_VIEW', 'Consulter la liste et les details des actifs informationnels'),
('a0000000-0000-0000-aaaa-000000000021', 'Gerer les actifs', 'ACTIF_MANAGE', 'Creer, modifier et supprimer des actifs informationnels');

-- Affectations
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000030', 'Voir les affectations', 'AFFECTATION_VIEW', 'Consulter les affectations utilisateur-actif'),
('a0000000-0000-0000-aaaa-000000000031', 'Gerer les affectations', 'AFFECTATION_MANAGE', 'Creer, modifier et supprimer des affectations');

-- Campagnes d evaluation
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000040', 'Voir les campagnes', 'CAMPAGNE_VIEW', 'Consulter les campagnes d evaluation'),
('a0000000-0000-0000-aaaa-000000000041', 'Gerer les campagnes', 'CAMPAGNE_MANAGE', 'Creer, modifier, lancer et cloturer des campagnes d evaluation');

-- Evaluation de criticite
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000050', 'Voir les evaluations de criticite', 'EVAL_CRITICITE_VIEW', 'Consulter les evaluations de criticite et leurs resultats'),
('a0000000-0000-0000-aaaa-000000000051', 'Evaluer la criticite', 'EVAL_CRITICITE_EVALUATE', 'Saisir les notes de criticite (DICT) pour un actif'),
('a0000000-0000-0000-aaaa-000000000052', 'Valider la criticite', 'EVAL_CRITICITE_VALIDATE', 'Valider une evaluation de criticite');

-- Evaluation de conformite
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000060', 'Voir les evaluations de conformite', 'EVAL_CONFORMITE_VIEW', 'Consulter les evaluations de conformite et leurs resultats'),
('a0000000-0000-0000-aaaa-000000000061', 'Evaluer la conformite', 'EVAL_CONFORMITE_EVALUATE', 'Saisir les notes de conformite pour les qualifications'),
('a0000000-0000-0000-aaaa-000000000062', 'Valider la conformite', 'EVAL_CONFORMITE_VALIDATE', 'Valider une evaluation de conformite');

-- Evaluation des risques
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000100', 'Voir les evaluations de risque', 'EVAL_RISQUE_VIEW', 'Consulter les evaluations de risque et leurs resultats'),
('a0000000-0000-0000-aaaa-000000000101', 'Evaluer les risques', 'EVAL_RISQUE_EVALUATE', 'Saisir les notes de risque (probabilite x impact) pour un actif'),
('a0000000-0000-0000-aaaa-000000000102', 'Valider les risques', 'EVAL_RISQUE_VALIDATE', 'Valider une evaluation de risque');

-- Referentiels risques (menaces, echelle probabilite)
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000110', 'Voir les referentiels risques', 'REF_RISQUE_VIEW', 'Consulter les menaces, echelle de probabilite, matrice de risques'),
('a0000000-0000-0000-aaaa-000000000111', 'Gerer les referentiels risques', 'REF_RISQUE_MANAGE', 'Creer et modifier les menaces et echelle de probabilite');

-- Mise en conformite
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000070', 'Voir les mises en conformite', 'MISE_CONFORMITE_VIEW', 'Consulter les plans de mise en conformite et leur progression'),
('a0000000-0000-0000-aaaa-000000000071', 'Soumettre une preuve', 'MISE_CONFORMITE_SUBMIT', 'Joindre un fichier de preuve a une etape de mise en conformite'),
('a0000000-0000-0000-aaaa-000000000072', 'Valider une etape', 'MISE_CONFORMITE_VALIDATE', 'Valider une etape de mise en conformite apres verification de la preuve');

-- Configuration des grilles et referentiels criticite/conformite
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000080', 'Voir les referentiels', 'REFERENTIEL_VIEW', 'Consulter les grilles, niveaux, qualifications et mesures'),
('a0000000-0000-0000-aaaa-000000000081', 'Gerer les referentiels', 'REFERENTIEL_MANAGE', 'Creer et modifier les grilles, niveaux, qualifications, mesures et etapes');

-- Incidents
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000120', 'Voir les incidents', 'INCIDENT_VIEW', 'Consulter la liste des incidents de securite'),
('a0000000-0000-0000-aaaa-000000000121', 'Declarer un incident', 'INCIDENT_CREATE', 'Declarer un nouvel incident de securite'),
('a0000000-0000-0000-aaaa-000000000122', 'Gerer les incidents', 'INCIDENT_MANAGE', 'Modifier le statut, escalader, resoudre et clore les incidents'),
('a0000000-0000-0000-aaaa-000000000123', 'Gerer les actions incidents', 'INCIDENT_ACTION_MANAGE', 'Creer et suivre les actions correctives et preventives');

-- Documents
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000130', 'Voir les documents', 'DOCUMENT_VIEW', 'Consulter et telecharger les documents (politiques, procedures, preuves)'),
('a0000000-0000-0000-aaaa-000000000131', 'Gerer les documents', 'DOCUMENT_MANAGE', 'Telecharger, modifier et supprimer des documents');

-- Notifications
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000140', 'Voir les notifications', 'NOTIFICATION_VIEW', 'Consulter ses notifications et alertes'),
('a0000000-0000-0000-aaaa-000000000141', 'Gerer les notifications', 'NOTIFICATION_MANAGE', 'Generer et administrer les notifications systeme');

-- Export / Import
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000150', 'Exporter des donnees', 'EXPORT_DATA', 'Exporter les donnees en CSV (actifs, evaluations, incidents)'),
('a0000000-0000-0000-aaaa-000000000151', 'Importer des donnees', 'IMPORT_DATA', 'Importer des donnees en masse depuis un fichier CSV');

-- Workflow / Validation
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000160', 'Voir l historique de validation', 'VALIDATION_VIEW', 'Consulter l historique des approbations et commentaires de validation'),
('a0000000-0000-0000-aaaa-000000000161', 'Commenter / Approuver', 'VALIDATION_APPROVE', 'Ajouter des commentaires et approuver ou rejeter des evaluations');

-- Utilisateurs et acces
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-000000000090', 'Voir les utilisateurs', 'UTILISATEUR_VIEW', 'Consulter la liste des utilisateurs'),
('a0000000-0000-0000-aaaa-000000000091', 'Gerer les utilisateurs', 'UTILISATEUR_MANAGE', 'Creer, modifier et supprimer des utilisateurs'),
('a0000000-0000-0000-aaaa-000000000092', 'Gerer les roles et permissions', 'ROLE_MANAGE', 'Creer et modifier les roles et leurs permissions associees');

-- Profil utilisateur
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-0000000000a0', 'Voir son profil', 'PROFIL_VIEW', 'Consulter ses propres informations de profil');

-- Journal d audit
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-0000000000b0', 'Voir le journal d audit', 'AUDIT_VIEW', 'Consulter l historique des actions sur la plateforme');

-- Rapports
INSERT INTO permission (id, nom, code, description) VALUES
('a0000000-0000-0000-aaaa-0000000000c0', 'Voir les rapports', 'RAPPORT_VIEW', 'Consulter les rapports de synthese'),
('a0000000-0000-0000-aaaa-0000000000c1', 'Exporter les rapports', 'RAPPORT_EXPORT', 'Telecharger les rapports en PDF ou Excel');

-- ============================================================
-- ROLES
-- ============================================================

INSERT INTO role (id, nom) VALUES
('b0000000-0000-0000-bbbb-000000000001', 'Administrateur'),
('b0000000-0000-0000-bbbb-000000000002', 'Responsable GRC'),
('b0000000-0000-0000-bbbb-000000000003', 'Evaluateur'),
('b0000000-0000-0000-bbbb-000000000004', 'Responsable Mise en Conformite'),
('b0000000-0000-0000-bbbb-000000000005', 'Validateur'),
('b0000000-0000-0000-bbbb-000000000006', 'Auditeur'),
('b0000000-0000-0000-bbbb-000000000007', 'Consultant'),
('b0000000-0000-0000-bbbb-000000000008', 'Responsable Incidents');

-- ============================================================
-- AFFECTATION DES PERMISSIONS AUX ROLES
-- ============================================================

-- ----------------------------------------
-- Administrateur : TOUTES les permissions
-- ----------------------------------------
INSERT INTO role_permissions ("roleId", "permissionId")
SELECT 'b0000000-0000-0000-bbbb-000000000001', id FROM permission;

-- ----------------------------------------
-- Responsable GRC : tout sauf admin users/roles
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
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000050'),  -- Criticite view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000051'),  -- Criticite evaluate
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000052'),  -- Criticite validate
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000060'),  -- Conformite view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000061'),  -- Conformite evaluate
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000062'),  -- Conformite validate
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000100'),  -- Risque view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000101'),  -- Risque evaluate
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000102'),  -- Risque validate
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000110'),  -- Ref risque view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000111'),  -- Ref risque manage
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000070'),  -- Mise conformite view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000071'),  -- Mise conformite submit
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000072'),  -- Mise conformite validate
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000080'),  -- Referentiel view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000081'),  -- Referentiel manage
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000120'),  -- Incident view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000121'),  -- Incident create
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000122'),  -- Incident manage
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000123'),  -- Incident action
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000130'),  -- Document view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000131'),  -- Document manage
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000140'),  -- Notification view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000150'),  -- Export
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000151'),  -- Import
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000160'),  -- Validation view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000161'),  -- Validation approve
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-000000000090'),  -- Utilisateur view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-0000000000a0'),  -- Profil view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-0000000000b0'),  -- Audit view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-0000000000c0'),  -- Rapport view
('b0000000-0000-0000-bbbb-000000000002', 'a0000000-0000-0000-aaaa-0000000000c1');  -- Rapport export

-- ----------------------------------------
-- Evaluateur : evalue criticite + conformite + risques
-- ----------------------------------------
INSERT INTO role_permissions ("roleId", "permissionId") VALUES
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000001'),  -- Dashboard
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000020'),  -- Actif view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000040'),  -- Campagne view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000050'),  -- Criticite view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000051'),  -- Criticite evaluate
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000060'),  -- Conformite view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000061'),  -- Conformite evaluate
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000100'),  -- Risque view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000101'),  -- Risque evaluate
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000070'),  -- Mise conformite view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000080'),  -- Referentiel view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000110'),  -- Ref risque view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000130'),  -- Document view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000140'),  -- Notification view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-000000000160'),  -- Validation view
('b0000000-0000-0000-bbbb-000000000003', 'a0000000-0000-0000-aaaa-0000000000a0');  -- Profil view

-- ----------------------------------------
-- Responsable Mise en Conformite : soumet les preuves + documents
-- ----------------------------------------
INSERT INTO role_permissions ("roleId", "permissionId") VALUES
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000001'),  -- Dashboard
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000020'),  -- Actif view
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000050'),  -- Criticite view
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000060'),  -- Conformite view
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000100'),  -- Risque view
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000070'),  -- Mise conformite view
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000071'),  -- Mise conformite SUBMIT
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000080'),  -- Referentiel view
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000130'),  -- Document view
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000131'),  -- Document manage
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000140'),  -- Notification view
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-000000000160'),  -- Validation view
('b0000000-0000-0000-bbbb-000000000004', 'a0000000-0000-0000-aaaa-0000000000a0');  -- Profil view

-- ----------------------------------------
-- Validateur : valide evaluations + etapes + workflow
-- ----------------------------------------
INSERT INTO role_permissions ("roleId", "permissionId") VALUES
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000001'),  -- Dashboard
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000020'),  -- Actif view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000040'),  -- Campagne view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000050'),  -- Criticite view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000052'),  -- Criticite VALIDATE
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000060'),  -- Conformite view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000062'),  -- Conformite VALIDATE
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000100'),  -- Risque view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000102'),  -- Risque VALIDATE
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000070'),  -- Mise conformite view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000072'),  -- Mise conformite VALIDATE
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000080'),  -- Referentiel view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000130'),  -- Document view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000140'),  -- Notification view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000160'),  -- Validation view
('b0000000-0000-0000-bbbb-000000000005', 'a0000000-0000-0000-aaaa-000000000161'),  -- Validation APPROVE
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
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000050'),  -- Criticite view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000060'),  -- Conformite view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000100'),  -- Risque view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000110'),  -- Ref risque view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000070'),  -- Mise conformite view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000080'),  -- Referentiel view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000120'),  -- Incident view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000130'),  -- Document view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000140'),  -- Notification view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000150'),  -- Export
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000160'),  -- Validation view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-000000000090'),  -- Utilisateur view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-0000000000a0'),  -- Profil view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-0000000000b0'),  -- Audit view
('b0000000-0000-0000-bbbb-000000000006', 'a0000000-0000-0000-aaaa-0000000000c0');  -- Rapport view

-- ----------------------------------------
-- Consultant : acces minimal (ses actifs, lecture)
-- ----------------------------------------
INSERT INTO role_permissions ("roleId", "permissionId") VALUES
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-000000000001'),  -- Dashboard
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-000000000020'),  -- Actif view
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-000000000050'),  -- Criticite view
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-000000000060'),  -- Conformite view
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-000000000100'),  -- Risque view
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-000000000070'),  -- Mise conformite view
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-000000000130'),  -- Document view
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-000000000140'),  -- Notification view
('b0000000-0000-0000-bbbb-000000000007', 'a0000000-0000-0000-aaaa-0000000000a0');  -- Profil view

-- ----------------------------------------
-- Responsable Incidents : gere les incidents + actions
-- ----------------------------------------
INSERT INTO role_permissions ("roleId", "permissionId") VALUES
('b0000000-0000-0000-bbbb-000000000008', 'a0000000-0000-0000-aaaa-000000000001'),  -- Dashboard
('b0000000-0000-0000-bbbb-000000000008', 'a0000000-0000-0000-aaaa-000000000020'),  -- Actif view
('b0000000-0000-0000-bbbb-000000000008', 'a0000000-0000-0000-aaaa-000000000100'),  -- Risque view
('b0000000-0000-0000-bbbb-000000000008', 'a0000000-0000-0000-aaaa-000000000110'),  -- Ref risque view
('b0000000-0000-0000-bbbb-000000000008', 'a0000000-0000-0000-aaaa-000000000120'),  -- Incident view
('b0000000-0000-0000-bbbb-000000000008', 'a0000000-0000-0000-aaaa-000000000121'),  -- Incident create
('b0000000-0000-0000-bbbb-000000000008', 'a0000000-0000-0000-aaaa-000000000122'),  -- Incident manage
('b0000000-0000-0000-bbbb-000000000008', 'a0000000-0000-0000-aaaa-000000000123'),  -- Incident action
('b0000000-0000-0000-bbbb-000000000008', 'a0000000-0000-0000-aaaa-000000000130'),  -- Document view
('b0000000-0000-0000-bbbb-000000000008', 'a0000000-0000-0000-aaaa-000000000131'),  -- Document manage
('b0000000-0000-0000-bbbb-000000000008', 'a0000000-0000-0000-aaaa-000000000140'),  -- Notification view
('b0000000-0000-0000-bbbb-000000000008', 'a0000000-0000-0000-aaaa-000000000150'),  -- Export
('b0000000-0000-0000-bbbb-000000000008', 'a0000000-0000-0000-aaaa-0000000000a0');  -- Profil view
