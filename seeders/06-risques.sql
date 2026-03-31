-- =============================================
-- 06 - RISQUES : Categories + Menaces + Echelle de probabilite
-- =============================================

TRUNCATE TABLE note_risque CASCADE;
DO $$ BEGIN EXECUTE 'TRUNCATE TABLE menace_echelle_probabilite CASCADE'; EXCEPTION WHEN undefined_table THEN NULL; END $$;
TRUNCATE TABLE menace CASCADE;
DO $$ BEGIN EXECUTE 'TRUNCATE TABLE categorie_menace CASCADE'; EXCEPTION WHEN undefined_table THEN NULL; END $$;
TRUNCATE TABLE echelle_probabilite CASCADE;
-- Echelle d'impact
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'echelle_impact') THEN
    DELETE FROM echelle_impact;
    INSERT INTO echelle_impact (id, nom, valeur, description) VALUES
      ('e1000000-a000-0000-0000-000000000001', 'Negligeable', 1, 'Impact minimal, aucune consequence significative sur les activites'),
      ('e1000000-a000-0000-0000-000000000002', 'Mineur', 2, 'Impact limite, perturbation temporaire sans consequence durable'),
      ('e1000000-a000-0000-0000-000000000003', 'Modere', 3, 'Impact notable, degradation partielle des services ou perte de donnees limitee'),
      ('e1000000-a000-0000-0000-000000000004', 'Majeur', 4, 'Impact important, interruption de service prolongee ou perte de donnees significative'),
      ('e1000000-a000-0000-0000-000000000005', 'Catastrophique', 5, 'Impact critique, compromission totale, pertes financieres majeures ou atteinte a la reputation');
  END IF;
END $$;

-- Categories de menaces (table creee au redemarrage backend)
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'categorie_menace') THEN
    DELETE FROM categorie_menace;
    INSERT INTO categorie_menace (id, nom, description, couleur) VALUES
      ('ca000000-0000-0000-0000-000000000001', 'Cyberattaque', 'Attaques informatiques visant les systemes et donnees', 'bg-red-500'),
      ('ca000000-0000-0000-0000-000000000002', 'Erreur humaine', 'Erreurs commises par les utilisateurs ou administrateurs', 'bg-amber-500'),
      ('ca000000-0000-0000-0000-000000000003', 'Panne technique', 'Defaillances materielles ou logicielles', 'bg-blue-500'),
      ('ca000000-0000-0000-0000-000000000004', 'Catastrophe naturelle', 'Evenements naturels affectant les infrastructures', 'bg-emerald-500'),
      ('ca000000-0000-0000-0000-000000000005', 'Malveillance interne', 'Actions malveillantes de collaborateurs ou sous-traitants', 'bg-purple-500');
  END IF;
END $$;

-- Echelle de probabilite
INSERT INTO echelle_probabilite (id, nom, valeur, description) VALUES
  ('e0100000-0000-0000-0000-000000000001', 'Rare', 1, 'Evenement tres peu probable, survient exceptionnellement (moins d''une fois tous les 10 ans)'),
  ('e0100000-0000-0000-0000-000000000002', 'Peu probable', 2, 'Evenement peu frequent mais possible (une fois tous les 5 ans)'),
  ('e0100000-0000-0000-0000-000000000003', 'Possible', 3, 'Evenement qui peut survenir occasionnellement (une fois par an)'),
  ('e0100000-0000-0000-0000-000000000004', 'Probable', 4, 'Evenement frequent, survient regulierement (plusieurs fois par an)'),
  ('e0100000-0000-0000-0000-000000000005', 'Quasi certain', 5, 'Evenement tres frequent ou imminent (survient regulierement)');

-- Catalogue des menaces (champ texte categorie toujours rempli)
INSERT INTO menace (id, nom, categorie, description) VALUES
  -- Cyberattaques
  ('de000000-0000-0000-0000-000000000001', 'Ransomware', 'Cyberattaque', 'Logiciel malveillant chiffrant les donnees et exigeant une rancon'),
  ('de000000-0000-0000-0000-000000000002', 'Phishing / Hameconnage', 'Cyberattaque', 'Tentative de vol d''identifiants via des emails ou sites frauduleux'),
  ('de000000-0000-0000-0000-000000000003', 'Attaque DDoS', 'Cyberattaque', 'Attaque par deni de service distribue rendant les services indisponibles'),
  ('de000000-0000-0000-0000-000000000004', 'Intrusion reseau', 'Cyberattaque', 'Acces non autorise au reseau interne de l''organisation'),
  ('de000000-0000-0000-0000-000000000005', 'Exploitation de vulnerabilite', 'Cyberattaque', 'Exploitation de failles logicielles non corrigees'),

  -- Erreurs humaines
  ('de000000-0000-0000-0000-000000000006', 'Erreur de configuration', 'Erreur humaine', 'Mauvaise configuration d''un systeme ou d''un service'),
  ('de000000-0000-0000-0000-000000000007', 'Suppression accidentelle de donnees', 'Erreur humaine', 'Perte de donnees due a une manipulation erronee'),
  ('de000000-0000-0000-0000-000000000008', 'Divulgation involontaire', 'Erreur humaine', 'Partage accidentel d''informations confidentielles'),

  -- Pannes techniques
  ('de000000-0000-0000-0000-000000000009', 'Panne materielle serveur', 'Panne technique', 'Defaillance physique d''un serveur ou composant critique'),
  ('de000000-0000-0000-0000-000000000010', 'Panne reseau', 'Panne technique', 'Interruption de la connectivite reseau'),
  ('de000000-0000-0000-0000-000000000011', 'Corruption de base de donnees', 'Panne technique', 'Alteration des donnees en base suite a un dysfonctionnement'),

  -- Catastrophes naturelles
  ('de000000-0000-0000-0000-000000000012', 'Inondation', 'Catastrophe naturelle', 'Degat des eaux affectant les infrastructures IT'),
  ('de000000-0000-0000-0000-000000000013', 'Incendie', 'Catastrophe naturelle', 'Incendie dans les locaux ou le datacenter'),
  ('de000000-0000-0000-0000-000000000014', 'Coupure electrique prolongee', 'Catastrophe naturelle', 'Perte d''alimentation electrique de longue duree'),

  -- Malveillance interne
  ('de000000-0000-0000-0000-000000000015', 'Vol de donnees par un employe', 'Malveillance interne', 'Exfiltration volontaire de donnees par un collaborateur'),
  ('de000000-0000-0000-0000-000000000016', 'Sabotage interne', 'Malveillance interne', 'Destruction ou alteration volontaire de systemes par un initie'),
  ('de000000-0000-0000-0000-000000000017', 'Abus de privileges', 'Malveillance interne', 'Utilisation abusive des droits d''acces eleves');

-- Lier les menaces aux categories (si la colonne existe deja)
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'menace' AND column_name = 'categorieMenaceId') THEN
    UPDATE menace SET "categorieMenaceId" = 'ca000000-0000-0000-0000-000000000001' WHERE categorie = 'Cyberattaque';
    UPDATE menace SET "categorieMenaceId" = 'ca000000-0000-0000-0000-000000000002' WHERE categorie = 'Erreur humaine';
    UPDATE menace SET "categorieMenaceId" = 'ca000000-0000-0000-0000-000000000003' WHERE categorie = 'Panne technique';
    UPDATE menace SET "categorieMenaceId" = 'ca000000-0000-0000-0000-000000000004' WHERE categorie = 'Catastrophe naturelle';
    UPDATE menace SET "categorieMenaceId" = 'ca000000-0000-0000-0000-000000000005' WHERE categorie = 'Malveillance interne';
  END IF;
END $$;
