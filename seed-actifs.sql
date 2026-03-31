-- Actifs Informationnels
-- Types: Application, Base de données, Serveur, Réseau, Document, Équipement, Service Cloud

INSERT INTO actif_informationnel (id, nom, description, type, "organisationId") VALUES

-- Direction Générale
('a0000000-0000-0000-0000-000000000001', 'Portail Intranet', 'Portail interne de communication et de diffusion des directives', 'Application', '01000000-0000-0000-0000-000000000001'),
('a0000000-0000-0000-0000-000000000002', 'Registre des décisions stratégiques', 'Documents et procès-verbaux des comités de direction', 'Document', '01000000-0000-0000-0000-000000000001'),

-- DSI (niveau direction)
('a0000000-0000-0000-0000-000000000010', 'Active Directory', 'Annuaire centralisé de gestion des identités et accès', 'Application', '01000000-0000-0000-0000-000000000002'),
('a0000000-0000-0000-0000-000000000011', 'Serveur de messagerie', 'Serveur Exchange pour la messagerie électronique', 'Serveur', '01000000-0000-0000-0000-000000000002'),

-- Unité Administration des Serveurs
('a0000000-0000-0000-0000-000000000020', 'Serveur de sauvegarde', 'Serveur de sauvegarde centralisée des données', 'Serveur', '03000000-0000-0000-0000-000000000001'),
('a0000000-0000-0000-0000-000000000021', 'Hyperviseur VMware', 'Plateforme de virtualisation des serveurs', 'Serveur', '03000000-0000-0000-0000-000000000001'),

-- Unité Réseaux et Télécommunications
('a0000000-0000-0000-0000-000000000030', 'Pare-feu principal', 'Pare-feu périmétrique de protection du réseau', 'Réseau', '03000000-0000-0000-0000-000000000002'),
('a0000000-0000-0000-0000-000000000031', 'Réseau LAN interne', 'Infrastructure réseau local de l''organisation', 'Réseau', '03000000-0000-0000-0000-000000000002'),
('a0000000-0000-0000-0000-000000000032', 'Switch cœur de réseau', 'Commutateur central du réseau', 'Équipement', '03000000-0000-0000-0000-000000000002'),

-- Unité Développement Backend
('a0000000-0000-0000-0000-000000000040', 'Base de données PostgreSQL', 'Base de données principale des applications métier', 'Base de données', '03000000-0000-0000-0000-000000000010'),
('a0000000-0000-0000-0000-000000000041', 'Plateforme GRC', 'Plateforme de Gouvernance, Risques et Conformité', 'Application', '03000000-0000-0000-0000-000000000010'),

-- Unité Développement Frontend
('a0000000-0000-0000-0000-000000000050', 'ERP Comptable et Financier', 'Progiciel de gestion intégré pour la comptabilité', 'Application', '03000000-0000-0000-0000-000000000011'),

-- Cellule SOC
('a0000000-0000-0000-0000-000000000060', 'SIEM', 'Système de gestion des événements et informations de sécurité', 'Application', '03000000-0000-0000-0000-000000000020'),
('a0000000-0000-0000-0000-000000000061', 'Antivirus centralisé', 'Solution de protection endpoint déployée sur tous les postes', 'Application', '03000000-0000-0000-0000-000000000020'),

-- Cellule Gestion des Risques IT
('a0000000-0000-0000-0000-000000000062', 'VPN d''accès distant', 'Tunnel VPN pour les connexions distantes sécurisées', 'Réseau', '03000000-0000-0000-0000-000000000021'),

-- Service Gestion du Personnel / Unité Recrutement
('a0000000-0000-0000-0000-000000000070', 'SIRH', 'Système d''Information des Ressources Humaines', 'Application', '02000000-0000-0000-0000-000000000020'),
('a0000000-0000-0000-0000-000000000071', 'Base de données du personnel', 'Base contenant les données personnelles des agents', 'Base de données', '03000000-0000-0000-0000-000000000030'),

-- Service Formation
('a0000000-0000-0000-0000-000000000080', 'Plateforme e-learning', 'Plateforme de formation en ligne des agents', 'Service Cloud', '02000000-0000-0000-0000-000000000021'),

-- Service Comptabilité
('a0000000-0000-0000-0000-000000000090', 'Logiciel de paie', 'Application de traitement de la paie des agents', 'Application', '02000000-0000-0000-0000-000000000030'),
('a0000000-0000-0000-0000-000000000091', 'Base de données financières', 'Base contenant les écritures comptables et budgétaires', 'Base de données', '02000000-0000-0000-0000-000000000030'),

-- Service Budget et Contrôle de Gestion
('a0000000-0000-0000-0000-000000000092', 'Outil de reporting budgétaire', 'Application de suivi et reporting des budgets', 'Application', '02000000-0000-0000-0000-000000000031'),

-- Cellule DPO
('a0000000-0000-0000-0000-000000000100', 'Registre des traitements APDP', 'Registre des traitements de données personnelles (Loi n° 2017-20)', 'Document', '03000000-0000-0000-0000-000000000040'),
('a0000000-0000-0000-0000-000000000101', 'Outil de gestion des consentements', 'Application de recueil et suivi des consentements', 'Application', '03000000-0000-0000-0000-000000000040'),

-- Cellule Gestion des Incidents Données Personnelles
('a0000000-0000-0000-0000-000000000102', 'Registre des violations de données', 'Registre de suivi des incidents et violations de données personnelles', 'Document', '03000000-0000-0000-0000-000000000041');
