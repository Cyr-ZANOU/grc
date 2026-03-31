"use client";

import { useState, useEffect } from "react";
import { Plus, Search, MoreHorizontal, Edit2, Trash2, Shield, Filter, Building2, ChevronDown, ChevronRight } from "lucide-react";

// Types
interface Organisation {
    id: string;
    nom: string;
}

interface Actif {
    id: string;
    nom: string;
    description: string;
    type: string;
    organisation?: Organisation;
}

export default function ActifsPage() {
    const [actifs, setActifs] = useState<Actif[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [organisations, setOrganisations] = useState<Organisation[]>([]);
    const [orgFilter, setOrgFilter] = useState("all");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingActif, setEditingActif] = useState<Actif | null>(null);
    const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set(["all"]));

    // Form state
    const [formData, setFormData] = useState({
        nom: "",
        description: "",
        type: "",
        organisationId: "",
    });

    const fetchActifs = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const res = await fetch(`${apiUrl}/actif-informationnel`);
            if (res.ok) {
                const data = await res.json();
                setActifs(data);
            }
        } catch (error) {
            console.error("Erreur lors du chargement des actifs:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchOrganisations = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const res = await fetch(`${apiUrl}/organisation`);
            if (res.ok) {
                const data = await res.json();
                setOrganisations(data);
            }
        } catch (error) {
            console.error("Erreur lors du chargement des organisations:", error);
        }
    };

    useEffect(() => {
        fetchActifs();
        fetchOrganisations();
    }, []);

    const filteredActifs = actifs.filter(actif => {
        const matchesSearch =
            (actif.nom?.toLowerCase() || "").includes(search.toLowerCase()) ||
            (actif.type?.toLowerCase() || "").includes(search.toLowerCase());
        const matchesOrg = orgFilter === "all" || actif.organisation?.id === orgFilter;
        return matchesSearch && matchesOrg;
    });

    // Grouper les actifs par organisation
    const groupedActifs = filteredActifs.reduce<Record<string, { org: Organisation | null; actifs: Actif[] }>>((acc, actif) => {
        const key = actif.organisation?.id || "_none";
        if (!acc[key]) {
            acc[key] = { org: actif.organisation || null, actifs: [] };
        }
        acc[key].actifs.push(actif);
        return acc;
    }, {});

    const groupKeys = Object.keys(groupedActifs).sort((a, b) => {
        const nameA = groupedActifs[a].org?.nom || "ZZZ";
        const nameB = groupedActifs[b].org?.nom || "ZZZ";
        return nameA.localeCompare(nameB);
    });

    const toggleGroup = (key: string) => {
        setExpandedGroups(prev => {
            const next = new Set(prev);
            if (next.has(key)) next.delete(key);
            else next.add(key);
            return next;
        });
    };

    const expandAllGroups = () => {
        setExpandedGroups(new Set(groupKeys));
    };

    const collapseAllGroups = () => {
        setExpandedGroups(new Set());
    };

    // Ouvrir tous les groupes au chargement
    useEffect(() => {
        if (actifs.length > 0) {
            const keys = actifs.reduce<Set<string>>((acc, a) => {
                acc.add(a.organisation?.id || "_none");
                return acc;
            }, new Set());
            setExpandedGroups(keys);
        }
    }, [actifs]);

    const openAddModal = () => {
        setEditingActif(null);
        setFormData({ nom: "", description: "", type: "", organisationId: "" });
        setIsModalOpen(true);
    };

    const openEditModal = (actif: Actif) => {
        setEditingActif(actif);
        setFormData({
            nom: actif.nom || "",
            description: actif.description || "",
            type: actif.type || "",
            organisationId: actif.organisation?.id || ""
        });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        const method = editingActif ? "PATCH" : "POST";
        const url = editingActif ? `${apiUrl}/actif-informationnel/${editingActif.id}` : `${apiUrl}/actif-informationnel`;

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setIsModalOpen(false);
                fetchActifs();
            }
        } catch (error) {
            console.error("Erreur lors de la sauvegarde:", error);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm("Êtes-vous sûr de vouloir supprimer cet actif ?")) {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const res = await fetch(`${apiUrl}/actif-informationnel/${id}`, { method: 'DELETE' });
                if (res.ok) fetchActifs();
            } catch (error) {
                console.error("Erreur lors de la suppression:", error);
            }
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Actifs Informationnels</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Identification et suivi des éléments de valeur (Matériel, Logiciel, Données).</p>
                </div>

                <button
                    onClick={openAddModal}
                    className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95"
                >
                    <Plus size={18} /> Déclarer un Actif
                </button>
            </div>

            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden">
                {/* Toolbar & Filtres */}
                <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center bg-slate-50/50 gap-4">
                    <div className="relative w-full md:w-96 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher un actif..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm"
                        />
                    </div>

                    <div className="flex gap-3 w-full md:w-auto">
                        <div className="relative flex-1 md:flex-none">
                            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <select
                                value={orgFilter}
                                onChange={(e) => setOrgFilter(e.target.value)}
                                className="w-full pl-9 pr-6 py-2.5 bg-white rounded-lg text-sm font-bold text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 appearance-none shadow-sm cursor-pointer"
                            >
                                <option value="all">Toutes les organisations</option>
                                {organisations.map(org => (
                                    <option key={org.id} value={org.id}>{org.nom}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Boutons déplier/replier */}
                <div className="px-6 py-3 border-b border-slate-100 flex items-center justify-between bg-white">
                    <p className="text-xs font-bold text-slate-400">
                        {filteredActifs.length} actif{filteredActifs.length !== 1 ? "s" : ""} dans {groupKeys.length} organisation{groupKeys.length !== 1 ? "s" : ""}
                    </p>
                    <div className="flex items-center gap-1">
                        <button onClick={expandAllGroups} className="text-xs font-bold text-slate-400 hover:text-[#6b25f3] px-2 py-1 rounded-md hover:bg-[#6b25f3]/5 transition-colors">
                            Tout déplier
                        </button>
                        <span className="text-slate-200">|</span>
                        <button onClick={collapseAllGroups} className="text-xs font-bold text-slate-400 hover:text-[#6b25f3] px-2 py-1 rounded-md hover:bg-[#6b25f3]/5 transition-colors">
                            Tout replier
                        </button>
                    </div>
                </div>

                {/* Actifs groupés par organisation */}
                <div>
                    {loading ? (
                        <div className="py-12 text-center text-slate-400 font-medium italic">Chargement des données...</div>
                    ) : groupKeys.length === 0 ? (
                        <div className="py-12 text-center text-slate-400 font-medium italic">Aucun actif trouvé.</div>
                    ) : (
                        groupKeys.map(key => {
                            const group = groupedActifs[key];
                            const isOpen = expandedGroups.has(key);
                            return (
                                <div key={key} className="border-b border-slate-100 last:border-b-0">
                                    {/* En-tête du groupe */}
                                    <button
                                        onClick={() => toggleGroup(key)}
                                        className="w-full flex items-center gap-3 px-6 py-4 bg-slate-50/80 hover:bg-slate-100/80 transition-colors text-left"
                                    >
                                        <span className="text-slate-400">
                                            {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                        </span>
                                        <div className="w-8 h-8 rounded-lg bg-[#6b25f3]/10 flex items-center justify-center text-[#6b25f3] shrink-0">
                                            <Building2 size={15} />
                                        </div>
                                        <span className="font-extrabold text-slate-700 text-sm">
                                            {group.org?.nom || "Non rattachés"}
                                        </span>
                                        <span className="ml-auto text-xs font-bold text-slate-400 bg-white px-2.5 py-1 rounded-full border border-slate-200">
                                            {group.actifs.length} actif{group.actifs.length !== 1 ? "s" : ""}
                                        </span>
                                    </button>

                                    {/* Tableau des actifs du groupe */}
                                    {isOpen && (
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left border-collapse">
                                                <thead>
                                                    <tr className="bg-white border-b border-slate-50">
                                                        <th className="py-3 px-6 pl-16 text-xs font-extrabold text-slate-400 tracking-wider uppercase w-[30%]">Nom de l'actif</th>
                                                        <th className="py-3 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase w-[35%]">Description</th>
                                                        <th className="py-3 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Type</th>
                                                        <th className="py-3 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {group.actifs.map((actif) => (
                                                        <tr key={actif.id} className="border-b border-slate-50 last:border-b-0 hover:bg-slate-50/60 transition-colors group">
                                                            <td className="py-3.5 px-6 pl-16">
                                                                <div className="flex items-center gap-3">
                                                                    <div className="w-9 h-9 rounded-xl bg-[#f8f5ff] flex items-center justify-center text-[#6b25f3] shrink-0 border border-purple-100">
                                                                        <Shield size={15} />
                                                                    </div>
                                                                    <span className="font-bold text-slate-800 text-sm">{actif.nom || "Sans nom"}</span>
                                                                </div>
                                                            </td>
                                                            <td className="py-3.5 px-6 text-sm text-slate-500 font-medium italic">
                                                                {actif.description || "Aucune description"}
                                                            </td>
                                                            <td className="py-3.5 px-6">
                                                                <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs uppercase tracking-widest font-black bg-indigo-50 text-indigo-600 border border-indigo-100">
                                                                    {actif.type || "Non défini"}
                                                                </span>
                                                            </td>
                                                            <td className="py-3.5 px-6 text-right">
                                                                <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => openEditModal(actif)} className="p-2 text-slate-400 hover:text-[#6b25f3] hover:bg-[#6b25f3]/10 rounded-lg transition-all"><Edit2 size={15} /></button>
                                                                    <button onClick={() => handleDelete(actif.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"><Trash2 size={15} /></button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>
                            );
                        })
                    )}
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>

                    <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 border border-white/20">
                        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                            <h3 className="font-black text-xl text-slate-900 tracking-tight">
                                {editingActif ? "Modifier l'actif" : "Déclarer un actif"}
                            </h3>
                        </div>

                        <form onSubmit={handleSubmit} className="p-8">
                            <div className="space-y-6">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-[0.1em] ml-1">Nom de l'actif <span className="text-red-500">*</span></label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.nom}
                                        onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                                        placeholder="Ex: Serveur Base de données ERP"
                                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-4 focus:ring-[#6b25f3]/10 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-300"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-[0.1em] ml-1">Organisation de rattachement <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <Building2 size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <select
                                            required
                                            value={formData.organisationId}
                                            onChange={(e) => setFormData({ ...formData, organisationId: e.target.value })}
                                            className="w-full pl-12 pr-6 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-4 focus:ring-[#6b25f3]/10 focus:border-[#6b25f3]/50 transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="">Choisir une organisation...</option>
                                            {organisations.map(org => (
                                                <option key={org.id} value={org.id}>{org.nom}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-[0.1em] ml-1">Type d'actif</label>
                                    <select
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-4 focus:ring-[#6b25f3]/10 focus:border-[#6b25f3]/50 transition-all appearance-none"
                                    >
                                        <option value="">Indéterminé</option>
                                        <option value="Matériel">Matériel (Serveur, PC, Réseau)</option>
                                        <option value="Logiciel">Logiciel / Application</option>
                                        <option value="Information">Information / Données critiques</option>
                                        <option value="Humain">Ressources Humaines</option>
                                        <option value="Services">Services (Cloud, Hosting)</option>
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-[0.1em] ml-1">Description</label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        placeholder="Décrivez l'utilité métier de cet actif..."
                                        rows={3}
                                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-4 focus:ring-[#6b25f3]/10 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-300 resize-none"
                                    />
                                </div>
                            </div>

                            <div className="mt-10 flex gap-4">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-6 py-4 rounded-2xl font-black text-slate-500 bg-slate-50 hover:bg-slate-100 transition-all text-sm uppercase tracking-widest">Annuler</button>
                                <button type="submit" className="flex-1 px-6 py-4 rounded-2xl font-black text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-xl shadow-purple-500/20 hover:-translate-y-1 active:translate-y-0 transition-all text-sm uppercase tracking-widest">
                                    {editingActif ? "Enregistrer" : "Créer l'actif"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
