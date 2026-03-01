"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Trash2, Link as LinkIcon, User, KeyRound, Shield } from "lucide-react";

interface Affectation {
    id: string;
    dateDebut?: string;
    dateFin?: string;
    utilisateur: { id: string; nom: string; email: string };
    role: { id: string; nom: string };
    actif: { id: string; nom: string };
}

export default function AffectationsPage() {
    const [affectations, setAffectations] = useState<Affectation[]>([]);
    const [utilisateurs, setUtilisateurs] = useState<{ id: string; nom: string; email: string }[]>([]);
    const [roles, setRoles] = useState<{ id: string; nom: string }[]>([]);
    const [actifs, setActifs] = useState<{ id: string; nom: string; organisation?: { nom: string } }[]>([]);

    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [formData, setFormData] = useState<{
        utilisateurId: string;
        lignes: { actifId: string; roleId: string }[];
        dateDebut: string;
        dateFin: string;
    }>({
        utilisateurId: "",
        lignes: [{ actifId: "", roleId: "" }],
        dateDebut: "",
        dateFin: ""
    });

    const fetchData = async () => {
        setLoading(true);
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const [affRes, usersRes, rolesRes, actifsRes] = await Promise.all([
                fetch(`${apiUrl}/affectation-actif`),
                fetch(`${apiUrl}/utilisateur`),
                fetch(`${apiUrl}/role`),
                fetch(`${apiUrl}/actif-informationnel`)
            ]);

            if (affRes.ok) setAffectations(await affRes.json());
            if (usersRes.ok) setUtilisateurs(await usersRes.json());
            if (rolesRes.ok) setRoles(await rolesRes.json());
            if (actifsRes.ok) setActifs(await actifsRes.json());
        } catch (error) {
            console.error("Erreur lors du chargement des données:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const filteredAffectations = affectations.filter(aff =>
        aff.utilisateur?.nom?.toLowerCase().includes(search.toLowerCase()) ||
        aff.utilisateur?.email?.toLowerCase().includes(search.toLowerCase()) ||
        aff.role?.nom?.toLowerCase().includes(search.toLowerCase()) ||
        aff.actif?.nom?.toLowerCase().includes(search.toLowerCase())
    );

    const openAddModal = () => {
        const today = new Date().toISOString().split('T')[0];
        setFormData({ utilisateurId: "", lignes: [{ actifId: "", roleId: "" }], dateDebut: today, dateFin: "" });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";

        try {
            // Find assets already assigned to this user to prevent duplicates backend-side
            const alreadyAssignedIds = affectations
                .filter(aff => aff.utilisateur?.id === formData.utilisateurId)
                .map(aff => aff.actif?.id);

            const validLignes = formData.lignes.filter(
                line => line.actifId && line.roleId && !alreadyAssignedIds.includes(line.actifId)
            );

            // Deduplicate lines with the same asset id in the form
            const uniqueActifsToAssign = Array.from(new Set(validLignes.map(l => l.actifId)));
            const deduplicatedLignes = uniqueActifsToAssign.map(aId => validLignes.find(l => l.actifId === aId)!);

            if (deduplicatedLignes.length === 0) {
                setIsModalOpen(false);
                return;
            }

            await Promise.all(
                deduplicatedLignes.map(line => {
                    return fetch(`${apiUrl}/affectation-actif`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            dateDebut: formData.dateDebut || null,
                            dateFin: formData.dateFin || null,
                            utilisateur: { id: formData.utilisateurId },
                            role: { id: line.roleId },
                            actif: { id: line.actifId }
                        }),
                    });
                })
            );

            setIsModalOpen(false);
            fetchData();
        } catch (error) {
            console.error("Erreur lors de l'enregistrement:", error);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm("Confirmer la suppression de cette affectation ?")) {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const res = await fetch(`${apiUrl}/affectation-actif/${id}`, { method: 'DELETE' });
                if (res.ok) fetchData();
            } catch (error) {
                console.error("Erreur lors de la suppression:", error);
            }
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Affectations</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Liez des utilisateurs à des rôles sur des actifs spécifiques.</p>
                </div>

                <button
                    onClick={openAddModal}
                    className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95"
                >
                    <Plus size={18} /> Nouvelle Affectation
                </button>
            </div>

            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="relative w-96 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher une affectation..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm"
                        />
                    </div>
                    <div className="text-sm font-bold text-slate-400">
                        {filteredAffectations.length} affectation{filteredAffectations.length !== 1 ? 's' : ''}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Utilisateur</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Rôle Associé</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Sur l'Actif</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Période</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={5} className="py-12 text-center text-slate-400 font-medium">Chargement des données...</td></tr>
                            ) : filteredAffectations.length === 0 ? (
                                <tr><td colSpan={5} className="py-12 text-center text-slate-400 font-medium">Aucune affectation trouvée.</td></tr>
                            ) : (
                                filteredAffectations.map((aff) => (
                                    <tr key={aff.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200">
                                                    <User size={14} className="text-slate-500" />
                                                </div>
                                                <div>
                                                    <div className="font-bold text-slate-800 text-[14px]">{aff.utilisateur?.nom || ''}</div>
                                                    <div className="text-xs text-slate-400 font-medium">{aff.utilisateur?.email || ''}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#f8f5ff] text-[#6b25f3] font-bold text-xs ring-1 ring-[#6b25f3]/10">
                                                <KeyRound size={12} />
                                                {aff.role?.nom || 'Inconnu'}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-2">
                                                <Shield size={14} className="text-[#3ee0c0]" />
                                                <span className="font-semibold text-slate-700 text-sm">{aff.actif?.nom || 'Inconnu'}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex flex-col gap-0.5">
                                                {aff.dateDebut && (
                                                    <span className="text-[13px] font-semibold text-slate-600">
                                                        <span className="text-slate-400">Du:</span> {new Date(aff.dateDebut).toLocaleDateString('fr-FR')}
                                                    </span>
                                                )}
                                                {aff.dateFin && (
                                                    <span className="text-[13px] font-semibold text-slate-600">
                                                        <span className="text-slate-400">Au:</span> {new Date(aff.dateFin).toLocaleDateString('fr-FR')}
                                                    </span>
                                                )}
                                                {!aff.dateDebut && !aff.dateFin && (
                                                    <span className="text-xs text-slate-400 italic font-medium">Illimitée</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => handleDelete(aff.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Retirer l'affectation"><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>

                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                                <LinkIcon size={20} className="text-[#6b25f3]" />
                                Lier un accès
                            </h3>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-6">

                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">1. Choisir l'utilisateur</label>
                                    <select
                                        required
                                        value={formData.utilisateurId}
                                        onChange={(e) => setFormData({ ...formData, utilisateurId: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all border-r-[16px] border-r-transparent"
                                    >
                                        <option value="">Sélectionner un utilisateur...</option>
                                        {utilisateurs.map(u => (
                                            <option key={u.id} value={u.id}>{u.nom} ({u.email})</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-3 mt-4">
                                    <div className="flex justify-between items-center ml-1">
                                        <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider">2. Affectations (Actif & Rôle)</label>
                                    </div>

                                    {!formData.utilisateurId && (
                                        <p className="text-[11px] text-amber-600 px-1 font-medium italic mt-1 mb-2">Sélectionnez d'abord un utilisateur.</p>
                                    )}

                                    <div className="space-y-3">
                                        {formData.lignes.map((ligne, index) => {
                                            const isAlreadyAssigned = affectations.some(aff => aff.utilisateur?.id === formData.utilisateurId && aff.actif?.id === ligne.actifId && formData.utilisateurId);

                                            // Ensure uniqueness per dropdown in the form (disable already selected in other lines)
                                            const selectedActifsInOtherLines = formData.lignes.filter((_, i) => i !== index).map(l => l.actifId);

                                            return (
                                                <div key={index} className="flex items-start gap-3">
                                                    <div className="flex-1 space-y-1">
                                                        <select
                                                            required
                                                            disabled={!formData.utilisateurId}
                                                            value={ligne.actifId}
                                                            onChange={(e) => {
                                                                const newLignes = [...formData.lignes];
                                                                newLignes[index].actifId = e.target.value;
                                                                setFormData({ ...formData, lignes: newLignes });
                                                            }}
                                                            className={`w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium ${isAlreadyAssigned ? "border-amber-400 text-amber-700 bg-amber-50" : "text-slate-800"} focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[12px] border-r-transparent`}
                                                        >
                                                            <option value="">Sélectionner un actif...</option>
                                                            {Object.entries(
                                                                actifs.reduce((acc, a) => {
                                                                    const orgName = a.organisation?.nom || "Indépendant / Sans organisation";
                                                                    if (!acc[orgName]) acc[orgName] = [];
                                                                    acc[orgName].push(a);
                                                                    return acc;
                                                                }, {} as Record<string, typeof actifs>)
                                                            ).map(([org, actifsList]) => (
                                                                <optgroup key={org} label={org} className="font-bold text-slate-900 bg-slate-100">
                                                                    {actifsList.map(a => (
                                                                        <option
                                                                            key={a.id}
                                                                            value={a.id}
                                                                            disabled={selectedActifsInOtherLines.includes(a.id)}
                                                                            className="font-medium text-slate-700 bg-white"
                                                                        >
                                                                            {a.nom} {selectedActifsInOtherLines.includes(a.id) ? "(Sélectionné ci-dessus)" : ""}
                                                                        </option>
                                                                    ))}
                                                                </optgroup>
                                                            ))}
                                                        </select>
                                                        {isAlreadyAssigned && <p className="text-[10px] font-bold text-amber-600 px-1 mt-0.5 uppercase">Déjà affecté à cet utilisateur</p>}
                                                    </div>

                                                    <div className="w-1/3 min-w-[140px]">
                                                        <select
                                                            required
                                                            disabled={!formData.utilisateurId}
                                                            value={ligne.roleId}
                                                            onChange={(e) => {
                                                                const newLignes = [...formData.lignes];
                                                                newLignes[index].roleId = e.target.value;
                                                                setFormData({ ...formData, lignes: newLignes });
                                                            }}
                                                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[12px] border-r-transparent"
                                                        >
                                                            <option value="">Rôle...</option>
                                                            {roles.map(r => (
                                                                <option key={r.id} value={r.id}>{r.nom}</option>
                                                            ))}
                                                        </select>
                                                    </div>

                                                    {formData.lignes.length > 1 && (
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                const newLignes = formData.lignes.filter((_, i) => i !== index);
                                                                setFormData({ ...formData, lignes: newLignes });
                                                            }}
                                                            className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors shrink-0"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <button
                                        type="button"
                                        disabled={!formData.utilisateurId}
                                        onClick={() => setFormData({ ...formData, lignes: [...formData.lignes, { actifId: "", roleId: "" }] })}
                                        className="text-[#6b25f3] text-sm font-bold flex items-center gap-1.5 mt-2 hover:bg-[#f8f5ff] px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <Plus size={16} /> Ajouter une ligne d'affectation
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Validité Du</label>
                                        <input
                                            type="date"
                                            value={formData.dateDebut}
                                            onChange={(e) => setFormData({ ...formData, dateDebut: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Au</label>
                                        <input
                                            type="date"
                                            value={formData.dateFin}
                                            onChange={(e) => setFormData({ ...formData, dateFin: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all"
                                        />
                                    </div>
                                </div>

                            </div>

                            <div className="mt-8 flex gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm">Annuler</button>
                                <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 hover:-translate-y-0.5 transition-all text-sm">Affecter l'accès</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
