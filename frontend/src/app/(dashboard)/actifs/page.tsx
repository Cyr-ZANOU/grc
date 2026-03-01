"use client";

import { useState, useEffect } from "react";
import { Plus, Search, MoreHorizontal, Edit2, Trash2, Shield, Filter } from "lucide-react";

// Types
interface Actif {
    id: string;
    nom: string;
    description: string;
    type: string;
    // TODO: Relation avec Organisation à intégrer quand le backend sera mis à jour
}

export default function ActifsPage() {
    const [actifs, setActifs] = useState<Actif[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingActif, setEditingActif] = useState<Actif | null>(null);

    // Form state
    const [formData, setFormData] = useState({
        nom: "",
        description: "",
        type: "",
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

    useEffect(() => {
        fetchActifs();
    }, []);

    const filteredActifs = actifs.filter(actif =>
        actif.nom?.toLowerCase().includes(search.toLowerCase()) ||
        actif.type?.toLowerCase().includes(search.toLowerCase())
    );

    const openAddModal = () => {
        setEditingActif(null);
        setFormData({ nom: "", description: "", type: "" });
        setIsModalOpen(true);
    };

    const openEditModal = (actif: Actif) => {
        setEditingActif(actif);
        setFormData({ nom: actif.nom || "", description: actif.description || "", type: actif.type || "" });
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
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 gap-4">
                    <div className="relative w-96 group flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher un actif..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm"
                        />
                    </div>

                    <div className="flex gap-3">
                        {/* Note: Ce filtre d'organisation est à brancher sur les vraies données */}
                        <div className="relative">
                            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <select className="pl-9 pr-6 py-2.5 bg-white rounded-lg text-sm font-bold text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 appearance-none shadow-sm cursor-pointer">
                                <option value="all">Toutes les organisations</option>
                                <option value="filiale-a">Filiale A (Enfant)</option>
                                <option value="siege">Siège (Parent)</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase w-[30%]">Nom de l'actif</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase w-[40%]">Description</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Type</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={4} className="py-12 text-center text-slate-400 font-medium">Chargement des données...</td></tr>
                            ) : filteredActifs.length === 0 ? (
                                <tr><td colSpan={4} className="py-12 text-center text-slate-400 font-medium">Aucun actif trouvé.</td></tr>
                            ) : (
                                filteredActifs.map((actif) => (
                                    <tr key={actif.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-[#eaf4ff] flex items-center justify-center text-[#2b8aef] shrink-0">
                                                    <Shield size={18} />
                                                </div>
                                                <span className="font-bold text-slate-800 text-[14.5px]">{actif.nom || 'Sans nom'}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-sm text-slate-500 font-medium">
                                            {actif.description || '-'}
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] uppercase tracking-wider font-bold bg-indigo-50 text-indigo-600">
                                                {actif.type || 'Non défini'}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => openEditModal(actif)} className="p-2 text-slate-400 hover:text-[#6b25f3] hover:bg-[#6b25f3]/10 rounded-lg transition-colors"><Edit2 size={16} /></button>
                                                <button onClick={() => handleDelete(actif.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>

                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-extrabold text-lg text-slate-800">
                                {editingActif ? "Modifier l'actif" : "Déclarer un actif"}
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
                                        placeholder="Ex: Serveur Base de données ERP"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Type</label>
                                    <select
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all border-r-[16px] border-r-transparent"
                                    >
                                        <option value="">Sélectionner un type...</option>
                                        <option value="Matériel">Matériel</option>
                                        <option value="Logiciel">Logiciel</option>
                                        <option value="Information">Information / Donnée</option>
                                        <option value="Humain">Humain</option>
                                        <option value="Services">Services (Cloud...)</option>
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Description</label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        placeholder="Description de l'actif..."
                                        rows={3}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400 resize-none"
                                    />
                                </div>
                            </div>

                            <div className="mt-8 flex gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm">Annuler</button>
                                <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 hover:-translate-y-0.5 transition-all text-sm">{editingActif ? "Mettre à jour" : "Créer"}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
