TRUNCATE TABLE conformite CASCADE;
TRUNCATE TABLE mesure_de_conformite CASCADE;
TRUNCATE TABLE qualification_conformite CASCADE;
TRUNCATE TABLE etape_mesure_de_conformite CASCADE;

INSERT INTO conformite (id, name, code) VALUES
('c1000000-0000-0000-0000-000000000001', 'Loi n° 2017-20 - Protection des données personnelles (APDP)', 'APDP-BJ');

INSERT INTO mesure_de_conformite (id, name, description, "conformiteId") VALUES
('b1000000-0000-0000-0000-000000000001', 'Déclaration / Autorisation préalable', 'Toute collecte ou traitement de données à caractère personnel doit faire l''objet d''une déclaration préalable ou d''une demande d''autorisation auprès de l''APDP.', 'c1000000-0000-0000-0000-000000000001'),
('b2000000-0000-0000-0000-000000000002', 'Désignation du Correspondant', 'Désigner un Correspondant à la Protection des Données Personnelles (CPDP) pour veiller au respect de la loi.', 'c1000000-0000-0000-0000-000000000001'),
('b3000000-0000-0000-0000-000000000003', 'Sécurité et Confidentialité', 'Prendre toutes précautions utiles pour préserver la sécurité des données et, notamment, empêcher l''accès et la destruction par des tiers non autorisés.', 'c1000000-0000-0000-0000-000000000001'),
('b4000000-0000-0000-0000-000000000004', 'Information et Consentement', 'Obtenir le consentement de la personne concernée et l''informer de ses droits d''accès, rectification et suppression.', 'c1000000-0000-0000-0000-000000000001');

INSERT INTO qualification_conformite (id, questions, "mesureDeConformiteId") VALUES
-- Pour M1 (Declaration)
('a1100000-0000-0000-0000-000000000001', 'Avez-vous recensé tous les traitements de données à caractère personnel opérés au sein de votre organisme ?', 'b1000000-0000-0000-0000-000000000001'),
('a1200000-0000-0000-0000-000000000002', 'L''ensemble de vos traitements ont-ils fait l''objet d''une déclaration ou d''une autorisation auprès de l''APDP ?', 'b1000000-0000-0000-0000-000000000001'),

-- Pour M2 (CPDP)
('a2100000-0000-0000-0000-000000000001', 'Un Correspondant à la Protection des Données (CPDP) a-t-il été officiellement désigné et notifié à l''APDP ?', 'b2000000-0000-0000-0000-000000000002'),
('a2200000-0000-0000-0000-000000000002', 'Le Correspondant dispose-t-il des ressources et de l''indépendance nécessaires pour mener à bien ses missions ?', 'b2000000-0000-0000-0000-000000000002'),

-- Pour M3 (Securite)
('a3100000-0000-0000-0000-000000000001', 'Une politique de sécurité des systèmes d''information (PSSI) a-t-elle été mise en place pour la protection des serveurs hébergeant les données ?', 'b3000000-0000-0000-0000-000000000003'),
('a3200000-0000-0000-0000-000000000002', 'Les accès aux données personnelles sont-ils soumis à des mécanismes d''authentification et de traçabilité des logs techniques ?', 'b3000000-0000-0000-0000-000000000003'),

-- Pour M4 (Information)
('a4100000-0000-0000-0000-000000000001', 'Le consentement explicite des personnes est-il recueilli et tracé avant toute collecte de données sensibles ?', 'b4000000-0000-0000-0000-000000000004'),
('a4200000-0000-0000-0000-000000000002', 'Les formulaires de collecte documentent-ils systématiquement les mentions légales d''information obligatoires (Loi N° 2017-20) ?', 'b4000000-0000-0000-0000-000000000004');

INSERT INTO etape_mesure_de_conformite (id, name, description, "mesureDeConformiteId") VALUES
-- Pour M1
('d1100000-0000-0000-0000-000000000001', 'Cartographie des traitements APDP', 'Identification et documentation de tous les traitements de données personnelles entrant dans le périmètre de la loi béninoise.', 'b1000000-0000-0000-0000-000000000001'),
('d1200000-0000-0000-0000-000000000002', 'Soumissions formelles', 'Préparation et envoi des formulaires de déclaration ou demandes d''autorisation validées au siège de l''APDP.', 'b1000000-0000-0000-0000-000000000001'),

-- Pour M2
('d2100000-0000-0000-0000-000000000001', 'Profilage du CPDP', 'Sélection d''une référence en interne ou en externe possédant les qualifications techniques et juridiques requises par l''Autorité.', 'b2000000-0000-0000-0000-000000000002'),
('d2200000-0000-0000-0000-000000000002', 'Lettre de désignation', 'Rédaction de la lettre de mission et l''envoi de la notification officielle de désignation à l''APDP du Bénin.', 'b2000000-0000-0000-0000-000000000002'),

-- Pour M3
('d3100000-0000-0000-0000-000000000001', 'Analyse des risques et des impacts', 'Réalisation d''une évaluation des facteurs de risques (AIPD) pour les traitements les plus sensibles.', 'b3000000-0000-0000-0000-000000000003'),
('d3200000-0000-0000-0000-000000000002', 'Mesures techniques actives', 'Mise en œuvre des correctifs (chiffrement, anonymisation, gestion drastique des mots de passe).', 'b3000000-0000-0000-0000-000000000003'),

-- Pour M4
('d4100000-0000-0000-0000-000000000001', 'Révision des contrats et sites web', 'Mise en conformité systématique des politiques de confidentialité, cookies et conditions générales d''utilisateurs.', 'b4000000-0000-0000-0000-000000000004'),
('d4200000-0000-0000-0000-000000000002', 'Guichet unique d''exercice de droits', 'Publication d''une procédure claire afin que les citoyens béninois puissent exercer leurs droits.', 'b4000000-0000-0000-0000-000000000004');
