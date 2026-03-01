"use client";

import { useState, useEffect } from "react";
import { Plus, Search, MoreHorizontal, Edit2, Trash2, Building2, Workflow } from "lucide-react";

// Types
interface Organisation {
    id: string;
    nom: string;
    parent?: { id: string; nom: string } | null;
    dateCreation: string;
}

export default function OrganisationsPage() {
    const [organisations, setOrganisations] = useState<Organisation[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingOrg, setEditingOrg] = useState<Organisation | null>(null);

    // Form state
    const [formData, setFormData] = useState({
        nom: "",
        parentId: "",
    });

    // Fetch data
    const fetchOrganisations = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            // Populate parent option
            const res = await fetch(`${apiUrl}/organisation?relations=parent`);
            if (res.ok) {
                const data = await res.json();
                setOrganisations(data);
            }
        } catch (error) {
            console.error("Erreur lors du chargement des organisations:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrganisations();
    }, []);

    // Filter
    const filteredOrgs = organisations.filter(org =>
        org.nom.toLowerCase().includes(search.toLowerCase()) ||
        org.parent?.nom.toLowerCase().includes(search.toLowerCase())
    );

    const openAddModal = () => {
        setEditingOrg(null);
        setFormData({ nom: "", parentId: "" });
        setIsModalOpen(true);
    };

    const openEditModal = (org: Organisation) => {
        setEditingOrg(org);
        setFormData({ nom: org.nom, parentId: org.parent?.id || "" });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        const method = editingOrg ? "PATCH" : "POST";
        const url = editingOrg ? `${apiUrl}/organisation/${editingOrg.id}` : `${apiUrl}/organisation`;

        const payload = {
            nom: formData.nom,
            parent: formData.parentId ? { id: formData.parentId } : null
        };

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                setIsModalOpen(false);
                fetchOrganisations();
            }
        } catch (error) {
            console.error("Erreur lors de la sauvegarde:", error);
        }
    };

    // Simulation delete (to complete with real endpoint if needed)
    const handleDelete = async (id: string) => {
        if (confirm("Êtes-vous sûr de vouloir supprimer cette organisation ?")) {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const res = await fetch(`${apiUrl}/organisation/${id}`, { method: 'DELETE' });
                if (res.ok) fetchOrganisations();
            } catch (error) {
                console.error("Erreur lors de la suppression:", error);
            }
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            {/* Header Page */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Organisations</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Gérez les entités et directions de votre périmètre GRC.</p>
                </div>

                <button
                    onClick={openAddModal}
                    className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95"
                >
                    <Plus size={18} /> Nouvelle Organisation
                </button>
            </div>

            {/* Main Card */}
            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden">
                {/* Toolbar */}
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="relative w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher une organisation..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm"
                        />
                    </div>
                    <div className="text-sm font-bold text-slate-400">
                        {filteredOrgs.length} résultat{filteredOrgs.length !== 1 ? 's' : ''}
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase w-[40%]">Nom de l'organisation</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Organisation Parente</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={3} className="py-12 text-center text-slate-400 font-medium">Chargement des données...</td>
                                </tr>
                            ) : filteredOrgs.length === 0 ? (
                                <tr>
                                    <td colSpan={3} className="py-12 text-center text-slate-400 font-medium">Aucune organisation trouvée.</td>
                                </tr>
                            ) : (
                                filteredOrgs.map((org) => (
                                    <tr key={org.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-[#f8f5ff] flex items-center justify-center text-[#6b25f3] shrink-0">
                                                    <Building2 size={18} />
                                                </div>
                                                <span className="font-bold text-slate-800 text-[14.5px]">{org.nom}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            {org.parent?.nom ? (
                                                <div className="flex items-center gap-2 text-slate-600 font-medium text-sm">
                                                    <Workflow size={14} className="text-slate-400" />
                                                    {org.parent.nom}
                                                </div>
                                            ) : (
                                                <span className="text-slate-400 text-sm italic">Aucune (Siège/Racine)</span>
                                            )}
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => openEditModal(org)} className="p-2 text-slate-400 hover:text-[#6b25f3] hover:bg-[#6b25f3]/10 rounded-lg transition-colors" title="Modifier">
                                                    <Edit2 size={16} />
                                                </button>
                                                <button onClick={() => handleDelete(org.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Supprimer">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal Ajout/Modification */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>

                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-extrabold text-lg text-slate-800">
                                {editingOrg ? "Modifier l'organisation" : "Nouvelle organisation"}
                            </h3>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Nom</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.nom}
                                        onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                                        placeholder="Ex: Direction Financière"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Organisation parente</label>
                                    <select
                                        value={formData.parentId}
                                        onChange={(e) => setFormData({ ...formData, parentId: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all"
                                    >
                                        <option value="">Aucune (Siège/Racine)</option>
                                        {organisations
                                            .filter(o => o.id !== editingOrg?.id) // Prevent self-referencing
                                            .map(o => (
                                                <option key={o.id} value={o.id}>{o.nom}</option>
                                            ))}
                                    </select>
                                </div>
                            </div>

                            <div className="mt-8 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm"
                                >
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 hover:-translate-y-0.5 transition-all text-sm"
                                >
                                    {editingOrg ? "Mettre à jour" : "Créer"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
