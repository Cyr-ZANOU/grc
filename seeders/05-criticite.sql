-- ============================================================
-- 05 - REFERENTIEL CRITICITE (dimensions DICT + niveaux)
-- ============================================================

-- Dimensions de criticite
INSERT INTO criticite (id, nom, coef) VALUES
('cc000000-0000-0000-0000-000000000001', 'DISPONIBILITE', 1),
('cc000000-0000-0000-0000-000000000002', 'INTEGRITE', 1),
('cc000000-0000-0000-0000-000000000003', 'CONFIDENTIALITE', 1),
('cc000000-0000-0000-0000-000000000004', 'TRACABILITE', 1)
ON CONFLICT (id) DO NOTHING;

-- Niveaux de criticite
INSERT INTO niveau_de_criticite (id, nom, valeur) VALUES
('nc000000-0000-0000-0000-000000000001', 'Faible', 1),
('nc000000-0000-0000-0000-000000000002', 'Modere', 2),
('nc000000-0000-0000-0000-000000000003', 'Significatif', 3),
('nc000000-0000-0000-0000-000000000004', 'Eleve', 4),
('nc000000-0000-0000-0000-000000000005', 'Critique', 5)
ON CONFLICT (id) DO NOTHING;

-- Qualifications de criticite (questions par dimension)
-- DISPONIBILITE
INSERT INTO qualification_criticite (id, question, description, "criticiteId") VALUES
('qc010000-0000-0000-0000-000000000001', 'Quel est l''impact d''une indisponibilite de cet actif ?', 'Evaluer les consequences d''une interruption de service', 'cc000000-0000-0000-0000-000000000001'),
('qc010000-0000-0000-0000-000000000002', 'Quelle est la duree maximale d''indisponibilite tolerable ?', 'Definir le RTO (Recovery Time Objective)', 'cc000000-0000-0000-0000-000000000001')
ON CONFLICT (id) DO NOTHING;

-- INTEGRITE
INSERT INTO qualification_criticite (id, question, description, "criticiteId") VALUES
('qc020000-0000-0000-0000-000000000001', 'Quel est l''impact d''une alteration des donnees ?', 'Evaluer les consequences d''une corruption de donnees', 'cc000000-0000-0000-0000-000000000002'),
('qc020000-0000-0000-0000-000000000002', 'Existe-t-il des mecanismes de detection d''alteration ?', 'Controles d''integrite en place', 'cc000000-0000-0000-0000-000000000002')
ON CONFLICT (id) DO NOTHING;

-- CONFIDENTIALITE
INSERT INTO qualification_criticite (id, question, description, "criticiteId") VALUES
('qc030000-0000-0000-0000-000000000001', 'Quel est l''impact d''une divulgation non autorisee ?', 'Evaluer les consequences d''une fuite d''information', 'cc000000-0000-0000-0000-000000000003'),
('qc030000-0000-0000-0000-000000000002', 'Quelles donnees sensibles sont traitees par cet actif ?', 'Nature des donnees (personnelles, strategiques, financieres)', 'cc000000-0000-0000-0000-000000000003')
ON CONFLICT (id) DO NOTHING;

-- TRACABILITE
INSERT INTO qualification_criticite (id, question, description, "criticiteId") VALUES
('qc040000-0000-0000-0000-000000000001', 'Les actions sur cet actif sont-elles tracees ?', 'Capacite a identifier qui a fait quoi et quand', 'cc000000-0000-0000-0000-000000000004'),
('qc040000-0000-0000-0000-000000000002', 'Quel est l''impact d''une perte de tracabilite ?', 'Consequences en cas d''impossibilite de retracer les actions', 'cc000000-0000-0000-0000-000000000004')
ON CONFLICT (id) DO NOTHING;
