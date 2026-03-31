-- ============================================================
-- 07 - UTILISATEUR ADMINISTRATEUR INITIAL
-- ============================================================
-- Premier utilisateur du fichier npi_benin.json :
--   Nom: DOSSOU
--   Prenoms: Koffi Alain
--   NPI: 10020030040
--   Email: koffi.dossou@example.bj
--   MotDePasse: Dossou@2026
-- ============================================================

-- Creer l'utilisateur dans le systeme s'il n'existe pas
INSERT INTO utilisateur (id, email, npi) VALUES
('aa000000-0000-0000-0000-000000000001', 'koffi.dossou@example.bj', '10020030040')
ON CONFLICT (id) DO NOTHING;

-- Affecter le role Administrateur (toutes permissions) a cet utilisateur
-- Le role Administrateur a l'id b0000000-0000-0000-bbbb-000000000001
-- On l'affecte sans actif specifique (admin global)
INSERT INTO affectation_actif (id, "utilisateurId", "roleId", "actifId", "dateDebut", "dateFin") VALUES
('ab000000-0000-0000-0000-000000000001', 'aa000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-bbbb-000000000001', NULL, '2025-01-01', NULL)
ON CONFLICT (id) DO NOTHING;
