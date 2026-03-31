TRUNCATE TABLE note_conformite CASCADE;
TRUNCATE TABLE evaluation_conformite CASCADE;
TRUNCATE TABLE niveau_de_conformite_qualification_conformite CASCADE;
TRUNCATE TABLE niveau_conformite CASCADE;
TRUNCATE TABLE campagne_evaluation CASCADE;
TRUNCATE TABLE etape_mesure_de_conformite CASCADE;
TRUNCATE TABLE qualification_conformite CASCADE;
TRUNCATE TABLE mesure_de_conformite CASCADE;
TRUNCATE TABLE conformite CASCADE;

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

-- ============================================================
-- NIVEAUX DE CONFORMITÉ (colonnes de la grille d'évaluation)
-- ============================================================
INSERT INTO niveau_conformite (id, nom, valeur) VALUES
('e1000000-0000-0000-0000-000000000001', 'Non Conforme', 1),
('e2000000-0000-0000-0000-000000000002', 'Partiellement Conforme', 2),
('e3000000-0000-0000-0000-000000000003', 'Conforme', 3),
('e4000000-0000-0000-0000-000000000004', 'Conforme Avancé', 4);

-- ============================================================
-- CAMPAGNE D'ÉVALUATION ACTIVE
-- ============================================================
INSERT INTO campagne_evaluation (id, nom, "dateDebut", "dateFin", statut) VALUES
('f1000000-0000-0000-0000-000000000001', 'Campagne APDP - Exercice 2026', '2026-01-01', '2026-12-31', 'EN_COURS');

-- ============================================================
-- GRILLE : NiveauDeConformiteQualificationConformite
-- Pour chaque qualification (8) × chaque niveau (4) = 32 cellules
-- ============================================================

-- Q1: Recensement des traitements
INSERT INTO niveau_de_conformite_qualification_conformite (id, description, "qualificationConformiteId", "niveauConformiteId") VALUES
('f1100000-0000-0000-0000-000000000001', 'Aucun inventaire des traitements de données personnelles n''a été réalisé.', 'a1100000-0000-0000-0000-000000000001', 'e1000000-0000-0000-0000-000000000001'),
('f1100000-0000-0000-0000-000000000002', 'Un inventaire partiel existe mais ne couvre pas l''ensemble des traitements de l''organisme.', 'a1100000-0000-0000-0000-000000000001', 'e2000000-0000-0000-0000-000000000002'),
('f1100000-0000-0000-0000-000000000003', 'Tous les traitements sont recensés, documentés et tenus à jour dans un registre conforme.', 'a1100000-0000-0000-0000-000000000001', 'e3000000-0000-0000-0000-000000000003'),
('f1100000-0000-0000-0000-000000000004', 'Le registre est automatisé, audité régulièrement et intégré dans un processus d''amélioration continue.', 'a1100000-0000-0000-0000-000000000001', 'e4000000-0000-0000-0000-000000000004'),

-- Q2: Déclaration / Autorisation APDP
('f1200000-0000-0000-0000-000000000001', 'Aucune déclaration ni autorisation n''a été soumise à l''APDP.', 'a1200000-0000-0000-0000-000000000002', 'e1000000-0000-0000-0000-000000000001'),
('f1200000-0000-0000-0000-000000000002', 'Certains traitements ont été déclarés mais des lacunes subsistent pour d''autres.', 'a1200000-0000-0000-0000-000000000002', 'e2000000-0000-0000-0000-000000000002'),
('f1200000-0000-0000-0000-000000000003', 'Tous les traitements identifiés ont fait l''objet d''une déclaration ou autorisation auprès de l''APDP.', 'a1200000-0000-0000-0000-000000000002', 'e3000000-0000-0000-0000-000000000003'),
('f1200000-0000-0000-0000-000000000004', 'Un processus automatique de vérification garantit que tout nouveau traitement est déclaré avant mise en production.', 'a1200000-0000-0000-0000-000000000002', 'e4000000-0000-0000-0000-000000000004'),

-- Q3: Désignation du CPDP
('f2100000-0000-0000-0000-000000000001', 'Aucun Correspondant à la Protection des Données n''est désigné.', 'a2100000-0000-0000-0000-000000000001', 'e1000000-0000-0000-0000-000000000001'),
('f2100000-0000-0000-0000-000000000002', 'Un responsable informel assure cette fonction sans désignation officielle auprès de l''APDP.', 'a2100000-0000-0000-0000-000000000001', 'e2000000-0000-0000-0000-000000000002'),
('f2100000-0000-0000-0000-000000000003', 'Un CPDP est officiellement désigné, notifié à l''APDP et exerce activement ses missions.', 'a2100000-0000-0000-0000-000000000001', 'e3000000-0000-0000-0000-000000000003'),
('f2100000-0000-0000-0000-000000000004', 'Le CPDP est intégré dans la gouvernance, participe aux comités stratégiques et publie un rapport annuel.', 'a2100000-0000-0000-0000-000000000001', 'e4000000-0000-0000-0000-000000000004'),

-- Q4: Ressources et indépendance du CPDP
('f2200000-0000-0000-0000-000000000001', 'Le correspondant ne dispose d''aucune ressource ni indépendance pour mener ses missions.', 'a2200000-0000-0000-0000-000000000002', 'e1000000-0000-0000-0000-000000000001'),
('f2200000-0000-0000-0000-000000000002', 'Des ressources limitées sont allouées mais le CPDP manque d''indépendance fonctionnelle.', 'a2200000-0000-0000-0000-000000000002', 'e2000000-0000-0000-0000-000000000002'),
('f2200000-0000-0000-0000-000000000003', 'Le CPDP dispose d''un budget dédié, d''un accès aux informations nécessaires et d''une indépendance reconnue.', 'a2200000-0000-0000-0000-000000000002', 'e3000000-0000-0000-0000-000000000003'),
('f2200000-0000-0000-0000-000000000004', 'Le CPDP dispose d''une équipe dédiée, d''un plan de formation continue et rend compte directement à la direction.', 'a2200000-0000-0000-0000-000000000002', 'e4000000-0000-0000-0000-000000000004'),

-- Q5: PSSI pour la protection des serveurs
('f3100000-0000-0000-0000-000000000001', 'Aucune politique de sécurité n''est définie pour la protection des données hébergées.', 'a3100000-0000-0000-0000-000000000001', 'e1000000-0000-0000-0000-000000000001'),
('f3100000-0000-0000-0000-000000000002', 'Une PSSI existe mais n''est pas appliquée de manière uniforme ou est obsolète.', 'a3100000-0000-0000-0000-000000000001', 'e2000000-0000-0000-0000-000000000002'),
('f3100000-0000-0000-0000-000000000003', 'Une PSSI est formalisée, à jour et appliquée sur l''ensemble des infrastructures hébergeant des données personnelles.', 'a3100000-0000-0000-0000-000000000001', 'e3000000-0000-0000-0000-000000000003'),
('f3100000-0000-0000-0000-000000000004', 'La PSSI est certifiée (ISO 27001), revue annuellement et intègre des tests d''intrusion réguliers.', 'a3100000-0000-0000-0000-000000000001', 'e4000000-0000-0000-0000-000000000004'),

-- Q6: Authentification et traçabilité
('f3200000-0000-0000-0000-000000000001', 'Aucun mécanisme d''authentification renforcée ni de journalisation des accès n''est en place.', 'a3200000-0000-0000-0000-000000000002', 'e1000000-0000-0000-0000-000000000001'),
('f3200000-0000-0000-0000-000000000002', 'Des mots de passe sont exigés mais sans politique de complexité ; les logs existent partiellement.', 'a3200000-0000-0000-0000-000000000002', 'e2000000-0000-0000-0000-000000000002'),
('f3200000-0000-0000-0000-000000000003', 'L''authentification multi-facteurs est déployée et les logs d''accès sont centralisés et conservés conformément à la loi.', 'a3200000-0000-0000-0000-000000000002', 'e3000000-0000-0000-0000-000000000003'),
('f3200000-0000-0000-0000-000000000004', 'Un SIEM analyse en temps réel les logs ; des alertes automatiques détectent les accès anormaux et déclenchent une réponse immédiate.', 'a3200000-0000-0000-0000-000000000002', 'e4000000-0000-0000-0000-000000000004'),

-- Q7: Consentement explicite
('f4100000-0000-0000-0000-000000000001', 'Le consentement des personnes n''est ni recueilli ni tracé avant collecte de données sensibles.', 'a4100000-0000-0000-0000-000000000001', 'e1000000-0000-0000-0000-000000000001'),
('f4100000-0000-0000-0000-000000000002', 'Le consentement est recueilli de manière informelle ou incomplète, sans preuve exploitable.', 'a4100000-0000-0000-0000-000000000001', 'e2000000-0000-0000-0000-000000000002'),
('f4100000-0000-0000-0000-000000000003', 'Un mécanisme formel de recueil du consentement est en place avec horodatage et archivage des preuves.', 'a4100000-0000-0000-0000-000000000001', 'e3000000-0000-0000-0000-000000000003'),
('f4100000-0000-0000-0000-000000000004', 'La gestion des consentements est automatisée, versionnée et permet le retrait instantané par la personne concernée.', 'a4100000-0000-0000-0000-000000000001', 'e4000000-0000-0000-0000-000000000004'),

-- Q8: Mentions légales et information
('f4200000-0000-0000-0000-000000000001', 'Les formulaires de collecte ne contiennent aucune mention légale d''information conforme à la Loi N° 2017-20.', 'a4200000-0000-0000-0000-000000000002', 'e1000000-0000-0000-0000-000000000001'),
('f4200000-0000-0000-0000-000000000002', 'Certains formulaires comportent des mentions légales mais elles sont incomplètes ou non mises à jour.', 'a4200000-0000-0000-0000-000000000002', 'e2000000-0000-0000-0000-000000000002'),
('f4200000-0000-0000-0000-000000000003', 'Tous les formulaires de collecte incluent les mentions obligatoires complètes et à jour (finalité, droits, destinataires, durée).', 'a4200000-0000-0000-0000-000000000002', 'e3000000-0000-0000-0000-000000000003'),
('f4200000-0000-0000-0000-000000000004', 'Les mentions sont générées dynamiquement selon le contexte de collecte et un audit annuel vérifie leur conformité.', 'a4200000-0000-0000-0000-000000000002', 'e4000000-0000-0000-0000-000000000004');
