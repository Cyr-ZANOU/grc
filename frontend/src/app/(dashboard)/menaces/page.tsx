"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Edit2, Trash2, ShieldAlert, Zap } from "lucide-react";

interface CategorieMenace {
    id: string;
    nom: string;
    couleur: string;
}

interface Menace {
    id: string;
    nom: string;
    categorie: string;
    description: string;
    categorieMenace?: CategorieMenace;
}

export default function MenacesPage() {
    const [menaces, setMenaces] = useState<Menace[]>([]);
    const [categories, setCategories] = useState<CategorieMenace[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingElement, setEditingElement] = useState<Menace | null>(null);

    const [formData, setFormData] = useState({
        nom: "",
        categorieMenaceId: "",
        description: "",
    });

    const fetchData = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const [menRes, catRes] = await Promise.all([
                fetch(`${apiUrl}/menace`),
                fetch(`${apiUrl}/categorie-menace`),
            ]);
            if (menRes.ok) setMenaces(await menRes.json());
            if (catRes.ok) setCategories(await catRes.json());
        } catch (error) { console.error("Erreur:", error); } finally { setLoading(false); }
    };

    useEffect(() => { fetchData(); }, []);

    const filteredList = menaces.filter(el =>
        el.nom?.toLowerCase().includes(search.toLowerCase()) ||
        el.categorieMenace?.nom?.toLowerCase().includes(search.toLowerCase()) ||
        el.categorie?.toLowerCase().includes(search.toLowerCase())
    );

    // Group by categorie
    const getCatName = (m: Menace) => m.categorieMenace?.nom || m.categorie || "Sans categorie";
    const getCatColor = (m: Menace) => m.categorieMenace?.couleur || "bg-slate-400";

    const menacesByCategorie = filteredList.reduce((acc, m) => {
        const cat = getCatName(m);
        if (!acc[cat]) acc[cat] = { menaces: [], couleur: getCatColor(m) };
        acc[cat].menaces.push(m);
        return acc;
    }, {} as Record<string, { menaces: Menace[]; couleur: string }>);

    const openAddModal = () => {
        setEditingElement(null);
        setFormData({ nom: "", categorieMenaceId: "", description: "" });
        setIsModalOpen(true);
    };

    const openEditModal = (el: Menace) => {
        setEditingElement(el);
        setFormData({
            nom: el.nom || "",
            categorieMenaceId: el.categorieMenace?.id || "",
            description: el.description || "",
        });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        const method = editingElement ? "PATCH" : "POST";
        const url = editingElement ? `${apiUrl}/menace/${editingElement.id}` : `${apiUrl}/menace`;

        const selectedCat = categories.find(c => c.id === formData.categorieMenaceId);
        const payload: any = {
            nom: formData.nom,
            description: formData.description,
            categorie: selectedCat?.nom || "",
        };
        if (formData.categorieMenaceId) {
            payload.categorieMenace = { id: formData.categorieMenaceId };
        }

        try {
            const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
            if (res.ok) { setIsModalOpen(false); fetchData(); }
        } catch (error) { console.error("Erreur:", error); }
    };

    const handleDelete = async (id: string) => {
        if (confirm("Confirmer la suppression ?")) {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try { const res = await fetch(`${apiUrl}/menace/${id}`, { method: 'DELETE' }); if (res.ok) fetchData(); } catch (error) { console.error(error); }
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Catalogue des Menaces</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Gerer les menaces et scenarios de risque du referentiel.</p>
                </div>
                <button onClick={openAddModal} className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95">
                    <Plus size={18} /> Nouvelle Menace
                </button>
            </div>

            {/* Search bar */}
            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 p-6 flex justify-between items-center">
                <div className="relative w-80 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                    <input type="text" placeholder="Rechercher une menace..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm" />
                </div>
                <div className="text-sm font-bold text-slate-400">{filteredList.length} menace{filteredList.length !== 1 ? 's' : ''}</div>
            </div>

            {loading ? (
                <div className="flex justify-center p-12"><div className="text-slate-400 font-medium">Chargement...</div></div>
            ) : Object.keys(menacesByCategorie).length === 0 ? (
                <div className="bg-white rounded-[1.25rem] p-12 text-center text-slate-400 font-medium border border-slate-100">Aucune menace trouvee.</div>
            ) : (
                Object.entries(menacesByCategorie).map(([catName, { menaces: catMenaces, couleur }]) => (
                    <div key={catName} className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full ${couleur}`}></div>
                            <h3 className="text-lg font-black uppercase tracking-wide text-slate-900">{catName}</h3>
                            <span className="text-xs font-bold text-slate-300 ml-auto">{catMenaces.length} menace{catMenaces.length > 1 ? 's' : ''}</span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-white border-b border-slate-100">
                                        <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Menace</th>
                                        <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Description</th>
                                        <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {catMenaces.map((el) => (
                                        <tr key={el.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 rounded-xl ${couleur} flex items-center justify-center text-white shrink-0`}>
                                                        <Zap size={18} />
                                                    </div>
                                                    <span className="font-bold text-slate-800 text-sm">{el.nom || '-'}</span>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6 text-sm text-slate-500 max-w-md">{el.description || '-'}</td>
                                            <td className="py-4 px-6 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button onClick={() => openEditModal(el)} className="p-2 text-slate-400 hover:text-[#2b8aef] hover:bg-[#2b8aef]/10 rounded-lg transition-colors"><Edit2 size={16} /></button>
                                                    <button onClick={() => handleDelete(el.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ))
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-slate-100">
                            <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                                <ShieldAlert size={20} className="text-[#6b25f3]" />
                                {editingElement ? "Modifier la menace" : "Nouvelle menace"}
                            </h3>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Nom</label>
                                    <input type="text" required value={formData.nom} onChange={(e) => setFormData({ ...formData, nom: e.target.value })} placeholder="Ex: Ransomware, Phishing..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400" />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Categorie</label>
                                    <select required value={formData.categorieMenaceId} onChange={(e) => setFormData({ ...formData, categorieMenaceId: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent">
                                        <option value="">Selectionner une categorie...</option>
                                        {categories.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Description</label>
                                    <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Description de la menace..." rows={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all placeholder:text-slate-400 resize-none"></textarea>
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
