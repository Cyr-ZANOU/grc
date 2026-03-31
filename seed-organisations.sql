TRUNCATE TABLE actif_informationnel CASCADE;
TRUNCATE TABLE organisation CASCADE;

-- ============================================================
-- NIVEAU 0 : Organisation Racine
-- ============================================================
INSERT INTO organisation (id, nom, "dateCreation", "parentId") VALUES
('00000000-0000-0000-0000-000000000001', 'Ministère de l''Économie Numérique et de la Digitalisation', '2025-01-01', NULL);

-- ============================================================
-- NIVEAU 1 : Directions rattachées au Ministère
-- ============================================================
INSERT INTO organisation (id, nom, "dateCreation", "parentId") VALUES
('01000000-0000-0000-0000-000000000001', 'Direction Générale', '2025-01-01', '00000000-0000-0000-0000-000000000001'),
('01000000-0000-0000-0000-000000000002', 'Direction des Systèmes d''Information (DSI)', '2025-01-01', '00000000-0000-0000-0000-000000000001'),
('01000000-0000-0000-0000-000000000003', 'Direction des Ressources Humaines (DRH)', '2025-01-01', '00000000-0000-0000-0000-000000000001'),
('01000000-0000-0000-0000-000000000004', 'Direction Financière et Comptable (DFC)', '2025-01-01', '00000000-0000-0000-0000-000000000001'),
('01000000-0000-0000-0000-000000000005', 'Direction Juridique et Conformité', '2025-01-01', '00000000-0000-0000-0000-000000000001');

-- ============================================================
-- NIVEAU 2 : Services rattachés aux Directions
-- ============================================================

-- Sous la Direction Générale
INSERT INTO organisation (id, nom, "dateCreation", "parentId") VALUES
('02000000-0000-0000-0000-000000000001', 'Secrétariat Général', '2025-01-01', '01000000-0000-0000-0000-000000000001'),
('02000000-0000-0000-0000-000000000002', 'Cellule de Communication', '2025-01-01', '01000000-0000-0000-0000-000000000001');

-- Sous la DSI
INSERT INTO organisation (id, nom, "dateCreation", "parentId") VALUES
('02000000-0000-0000-0000-000000000010', 'Service Infrastructure et Réseaux', '2025-01-01', '01000000-0000-0000-0000-000000000002'),
('02000000-0000-0000-0000-000000000011', 'Service Développement et Applications', '2025-01-01', '01000000-0000-0000-0000-000000000002'),
('02000000-0000-0000-0000-000000000012', 'Service Sécurité des Systèmes d''Information (SSI)', '2025-01-01', '01000000-0000-0000-0000-000000000002');

-- Sous la DRH
INSERT INTO organisation (id, nom, "dateCreation", "parentId") VALUES
('02000000-0000-0000-0000-000000000020', 'Service Gestion du Personnel', '2025-01-01', '01000000-0000-0000-0000-000000000003'),
('02000000-0000-0000-0000-000000000021', 'Service Formation et Développement des Compétences', '2025-01-01', '01000000-0000-0000-0000-000000000003');

-- Sous la DFC
INSERT INTO organisation (id, nom, "dateCreation", "parentId") VALUES
('02000000-0000-0000-0000-000000000030', 'Service Comptabilité', '2025-01-01', '01000000-0000-0000-0000-000000000004'),
('02000000-0000-0000-0000-000000000031', 'Service Budget et Contrôle de Gestion', '2025-01-01', '01000000-0000-0000-0000-000000000004');

-- Sous la Direction Juridique et Conformité
INSERT INTO organisation (id, nom, "dateCreation", "parentId") VALUES
('02000000-0000-0000-0000-000000000040', 'Service Protection des Données Personnelles', '2025-01-01', '01000000-0000-0000-0000-000000000005'),
('02000000-0000-0000-0000-000000000041', 'Service Audit et Conformité Réglementaire', '2025-01-01', '01000000-0000-0000-0000-000000000005');

-- ============================================================
-- NIVEAU 3 : Unités / Cellules rattachées aux Services
-- ============================================================

-- Sous le Service Infrastructure et Réseaux
INSERT INTO organisation (id, nom, "dateCreation", "parentId") VALUES
('03000000-0000-0000-0000-000000000001', 'Unité Administration des Serveurs', '2025-01-01', '02000000-0000-0000-0000-000000000010'),
('03000000-0000-0000-0000-000000000002', 'Unité Réseaux et Télécommunications', '2025-01-01', '02000000-0000-0000-0000-000000000010');

-- Sous le Service Développement et Applications
INSERT INTO organisation (id, nom, "dateCreation", "parentId") VALUES
('03000000-0000-0000-0000-000000000010', 'Unité Développement Backend', '2025-01-01', '02000000-0000-0000-0000-000000000011'),
('03000000-0000-0000-0000-000000000011', 'Unité Développement Frontend', '2025-01-01', '02000000-0000-0000-0000-000000000011'),
('03000000-0000-0000-0000-000000000012', 'Unité Assurance Qualité et Tests', '2025-01-01', '02000000-0000-0000-0000-000000000011');

-- Sous le Service SSI
INSERT INTO organisation (id, nom, "dateCreation", "parentId") VALUES
('03000000-0000-0000-0000-000000000020', 'Cellule SOC (Centre Opérationnel de Sécurité)', '2025-01-01', '02000000-0000-0000-0000-000000000012'),
('03000000-0000-0000-0000-000000000021', 'Cellule Gestion des Risques IT', '2025-01-01', '02000000-0000-0000-0000-000000000012');

-- Sous le Service Gestion du Personnel
INSERT INTO organisation (id, nom, "dateCreation", "parentId") VALUES
('03000000-0000-0000-0000-000000000030', 'Unité Recrutement', '2025-01-01', '02000000-0000-0000-0000-000000000020'),
('03000000-0000-0000-0000-000000000031', 'Unité Gestion des Carrières', '2025-01-01', '02000000-0000-0000-0000-000000000020');

-- Sous le Service Protection des Données Personnelles
INSERT INTO organisation (id, nom, "dateCreation", "parentId") VALUES
('03000000-0000-0000-0000-000000000040', 'Cellule DPO (Délégué à la Protection des Données)', '2025-01-01', '02000000-0000-0000-0000-000000000040'),
('03000000-0000-0000-0000-000000000041', 'Cellule Gestion des Incidents Données Personnelles', '2025-01-01', '02000000-0000-0000-0000-000000000040');
