-- ============================================================
-- 02 - ACTIFS INFORMATIONNELS
-- ============================================================

INSERT INTO actif_informationnel (id, nom, description, type, "organisationId") VALUES
('a0000000-0000-0000-0000-000000000001', 'Portail Intranet', 'Portail interne de communication et de diffusion des directives', 'Application', '01000000-0000-0000-0000-000000000001'),
('a0000000-0000-0000-0000-000000000002', 'Registre des decisions strategiques', 'Documents et proces-verbaux des comites de direction', 'Document', '01000000-0000-0000-0000-000000000001'),
('a0000000-0000-0000-0000-000000000010', 'Active Directory', 'Annuaire centralise de gestion des identites et acces', 'Application', '01000000-0000-0000-0000-000000000002'),
('a0000000-0000-0000-0000-000000000011', 'Serveur de messagerie', 'Serveur Exchange pour la messagerie electronique', 'Serveur', '01000000-0000-0000-0000-000000000002'),
('a0000000-0000-0000-0000-000000000020', 'Serveur de sauvegarde', 'Serveur de sauvegarde centralisee des donnees', 'Serveur', '03000000-0000-0000-0000-000000000001'),
('a0000000-0000-0000-0000-000000000021', 'Hyperviseur VMware', 'Plateforme de virtualisation des serveurs', 'Serveur', '03000000-0000-0000-0000-000000000001'),
('a0000000-0000-0000-0000-000000000030', 'Pare-feu principal', 'Pare-feu perimetrique de protection du reseau', 'Reseau', '03000000-0000-0000-0000-000000000002'),
('a0000000-0000-0000-0000-000000000031', 'Reseau LAN interne', 'Infrastructure reseau local de l''organisation', 'Reseau', '03000000-0000-0000-0000-000000000002'),
('a0000000-0000-0000-0000-000000000032', 'Switch coeur de reseau', 'Commutateur central du reseau', 'Equipement', '03000000-0000-0000-0000-000000000002'),
('a0000000-0000-0000-0000-000000000040', 'Base de donnees PostgreSQL', 'Base de donnees principale des applications metier', 'Base de donnees', '03000000-0000-0000-0000-000000000010'),
('a0000000-0000-0000-0000-000000000041', 'Plateforme GRC', 'Plateforme de Gouvernance, Risques et Conformite', 'Application', '03000000-0000-0000-0000-000000000010'),
('a0000000-0000-0000-0000-000000000050', 'ERP Comptable et Financier', 'Progiciel de gestion integre pour la comptabilite', 'Application', '03000000-0000-0000-0000-000000000011'),
('a0000000-0000-0000-0000-000000000060', 'SIEM', 'Systeme de gestion des evenements et informations de securite', 'Application', '03000000-0000-0000-0000-000000000020'),
('a0000000-0000-0000-0000-000000000061', 'Antivirus centralise', 'Solution de protection endpoint deployee sur tous les postes', 'Application', '03000000-0000-0000-0000-000000000020'),
('a0000000-0000-0000-0000-000000000062', 'VPN d''acces distant', 'Tunnel VPN pour les connexions distantes securisees', 'Reseau', '03000000-0000-0000-0000-000000000021'),
('a0000000-0000-0000-0000-000000000070', 'SIRH', 'Systeme d''Information des Ressources Humaines', 'Application', '02000000-0000-0000-0000-000000000020'),
('a0000000-0000-0000-0000-000000000071', 'Base de donnees du personnel', 'Base contenant les donnees personnelles des agents', 'Base de donnees', '03000000-0000-0000-0000-000000000030'),
('a0000000-0000-0000-0000-000000000080', 'Plateforme e-learning', 'Plateforme de formation en ligne des agents', 'Service Cloud', '02000000-0000-0000-0000-000000000021'),
('a0000000-0000-0000-0000-000000000090', 'Logiciel de paie', 'Application de traitement de la paie des agents', 'Application', '02000000-0000-0000-0000-000000000030'),
('a0000000-0000-0000-0000-000000000091', 'Base de donnees financieres', 'Base contenant les ecritures comptables et budgetaires', 'Base de donnees', '02000000-0000-0000-0000-000000000030'),
('a0000000-0000-0000-0000-000000000092', 'Outil de reporting budgetaire', 'Application de suivi et reporting des budgets', 'Application', '02000000-0000-0000-0000-000000000031'),
('a0000000-0000-0000-0000-000000000100', 'Registre des traitements APDP', 'Registre des traitements de donnees personnelles (Loi n 2017-20)', 'Document', '03000000-0000-0000-0000-000000000040'),
('a0000000-0000-0000-0000-000000000101', 'Outil de gestion des consentements', 'Application de recueil et suivi des consentements', 'Application', '03000000-0000-0000-0000-000000000040'),
('a0000000-0000-0000-0000-000000000102', 'Registre des violations de donnees', 'Registre de suivi des incidents et violations de donnees personnelles', 'Document', '03000000-0000-0000-0000-000000000041')
ON CONFLICT (id) DO NOTHING;
