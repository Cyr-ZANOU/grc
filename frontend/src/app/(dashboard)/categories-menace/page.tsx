"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Edit2, Trash2, FolderOpen } from "lucide-react";

interface CategorieMenace {
    id: string;
    nom: string;
    description: string;
    couleur: string;
    menaces?: any[];
}

export default function CategoriesMenacePage() {
    const [categories, setCategories] = useState<CategorieMenace[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingElement, setEditingElement] = useState<CategorieMenace | null>(null);
    const [formData, setFormData] = useState({ nom: "", description: "", couleur: "bg-slate-500" });

    const fetchData = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const res = await fetch(`${apiUrl}/categorie-menace`);
            if (res.ok) setCategories(await res.json());
        } catch (error) { console.error("Erreur:", error); } finally { setLoading(false); }
    };

    useEffect(() => { fetchData(); }, []);

    const filteredList = categories.filter(el => el.nom?.toLowerCase().includes(search.toLowerCase()));

    const openAddModal = () => { setEditingElement(null); setFormData({ nom: "", description: "", couleur: "bg-slate-500" }); setIsModalOpen(true); };
    const openEditModal = (el: CategorieMenace) => { setEditingElement(el); setFormData({ nom: el.nom || "", description: el.description || "", couleur: el.couleur || "bg-slate-500" }); setIsModalOpen(true); };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        const method = editingElement ? "PATCH" : "POST";
        const url = editingElement ? `${apiUrl}/categorie-menace/${editingElement.id}` : `${apiUrl}/categorie-menace`;
        try {
            const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) });
            if (res.ok) { setIsModalOpen(false); fetchData(); }
        } catch (error) { console.error("Erreur:", error); }
    };

    const handleDelete = async (id: string) => {
        if (confirm("Confirmer la suppression ? Les menaces associees ne seront pas supprimees.")) {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try { const res = await fetch(`${apiUrl}/categorie-menace/${id}`, { method: 'DELETE' }); if (res.ok) fetchData(); } catch (error) { console.error(error); }
        }
    };

    const colorOptions = [
        { value: "bg-red-500", label: "Rouge" },
        { value: "bg-orange-500", label: "Orange" },
        { value: "bg-amber-500", label: "Ambre" },
        { value: "bg-emerald-500", label: "Vert" },
        { value: "bg-blue-500", label: "Bleu" },
        { value: "bg-purple-500", label: "Violet" },
        { value: "bg-pink-500", label: "Rose" },
        { value: "bg-slate-500", label: "Gris" },
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Categories de Menaces</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Gerer les categories pour classer les menaces du referentiel.</p>
                </div>
                <button onClick={openAddModal} className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95">
                    <Plus size={18} /> Nouvelle Categorie
                </button>
            </div>

            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="relative w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                        <input type="text" placeholder="Rechercher..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm" />
                    </div>
                    <div className="text-sm font-bold text-slate-400">{filteredList.length} categorie{filteredList.length !== 1 ? 's' : ''}</div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Categorie</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Description</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={3} className="py-12 text-center text-slate-400 font-medium">Chargement...</td></tr>
                            ) : filteredList.length === 0 ? (
                                <tr><td colSpan={3} className="py-12 text-center text-slate-400 font-medium">Aucune categorie.</td></tr>
                            ) : (
                                filteredList.map((el) => (
                                    <tr key={el.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-xl ${el.couleur || 'bg-slate-400'} flex items-center justify-center text-white shrink-0`}>
                                                    <FolderOpen size={18} />
                                                </div>
                                                <span className="font-bold text-slate-800 text-sm">{el.nom || '-'}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-sm text-slate-500 max-w-xs truncate">{el.description || '-'}</td>
                                        <td className="py-4 px-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => openEditModal(el)} className="p-2 text-slate-400 hover:text-[#2b8aef] hover:bg-[#2b8aef]/10 rounded-lg transition-colors"><Edit2 size={16} /></button>
                                                <button onClick={() => handleDelete(el.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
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
                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-slate-100">
                            <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                                <FolderOpen size={20} className="text-[#6b25f3]" />
                                {editingElement ? "Modifier la categorie" : "Nouvelle categorie"}
                            </h3>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Nom</label>
                                    <input type="text" required value={formData.nom} onChange={(e) => setFormData({ ...formData, nom: e.target.value })} placeholder="Ex: Cyberattaque, Panne technique..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400" />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Description</label>
                                    <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Description de la categorie..." rows={2} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all placeholder:text-slate-400 resize-none"></textarea>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Couleur</label>
                                    <div className="flex gap-2 flex-wrap">
                                        {colorOptions.map(c => (
                                            <button key={c.value} type="button" onClick={() => setFormData({ ...formData, couleur: c.value })}
                                                className={`w-8 h-8 rounded-lg ${c.value} transition-all ${formData.couleur === c.value ? 'ring-2 ring-offset-2 ring-[#6b25f3] scale-110' : 'opacity-60 hover:opacity-100'}`}
                                                title={c.label}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8 flex gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm">Annuler</button>
                                <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 hover:-translate-y-0.5 transition-all text-sm">{editingElement ? "Mettre a jour" : "Creer"}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
