"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Edit2, Trash2, HelpCircle } from "lucide-react";

interface Qualification {
    id: string;
    question: string;
    description: string;
    criticite?: { id: string; nom: string };
}

interface Criticite {
    id: string;
    nom: string;
}

export default function QualificationCriticitePage() {
    const [elements, setElements] = useState<Qualification[]>([]);
    const [criticites, setCriticites] = useState<Criticite[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [criticiteFilter, setCriticiteFilter] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingElement, setEditingElement] = useState<Qualification | null>(null);

    const [formData, setFormData] = useState({
        criticiteId: "",
        question: "",
        description: "",
    });

    const fetchData = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const [qualifRes, critRes] = await Promise.all([
                fetch(`${apiUrl}/qualification-criticite`),
                fetch(`${apiUrl}/criticite`)
            ]);
            if (qualifRes.ok) setElements(await qualifRes.json());
            if (critRes.ok) setCriticites(await critRes.json());
        } catch (error) {
            console.error("Erreur:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const filteredList = elements.filter(el => {
        const matchesSearch = el.question?.toLowerCase().includes(search.toLowerCase()) || el.description?.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = criticiteFilter ? el.criticite?.id === criticiteFilter : true;
        return matchesSearch && matchesFilter;
    });

    const openAddModal = () => {
        setEditingElement(null);
        setFormData({ criticiteId: "", question: "", description: "" });
        setIsModalOpen(true);
    };

    const openEditModal = (el: Qualification) => {
        setEditingElement(el);
        setFormData({ criticiteId: el.criticite?.id || "", question: el.question || "", description: el.description || "" });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        const method = editingElement ? "PATCH" : "POST";
        const url = editingElement ? `${apiUrl}/qualification-criticite/${editingElement.id}` : `${apiUrl}/qualification-criticite`;

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    question: formData.question,
                    description: formData.description,
                    criticite: { id: formData.criticiteId }
                }),
            });
            if (res.ok) {
                setIsModalOpen(false);
                fetchData();
            }
        } catch (error) {
            console.error("Erreur:", error);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm("Confirmer la suppression ?")) {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const res = await fetch(`${apiUrl}/qualification-criticite/${id}`, { method: 'DELETE' });
                if (res.ok) fetchData();
            } catch (error) {
                console.error("Erreur:", error);
            }
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Qualification de Criticité</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Gérer les questions d'évaluation pour déterminer la criticité.</p>
                </div>

                <button
                    onClick={openAddModal}
                    className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95"
                >
                    <Plus size={18} /> Nouvelle Question
                </button>
            </div>

            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-slate-50/50">
                    <div className="flex gap-4 w-full md:w-auto">
                        <div className="relative w-full md:w-80 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Rechercher une question..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm"
                            />
                        </div>
                        <select
                            value={criticiteFilter}
                            onChange={(e) => setCriticiteFilter(e.target.value)}
                            className="px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all shadow-sm"
                        >
                            <option value="">Toutes les criticités...</option>
                            {criticites.map(c => (
                                <option key={c.id} value={c.id}>{c.nom}</option>
                            ))}
                        </select>
                    </div>
                    <div className="text-sm font-bold text-slate-400">
                        {filteredList.length} question{filteredList.length !== 1 ? 's' : ''}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Criticité</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase w-1/3">Question</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Description</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={4} className="py-12 text-center text-slate-400 font-medium">Chargement...</td></tr>
                            ) : filteredList.length === 0 ? (
                                <tr><td colSpan={4} className="py-12 text-center text-slate-400 font-medium">Aucun résultat.</td></tr>
                            ) : (
                                filteredList.map((el) => (
                                    <tr key={el.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                                        <td className="py-4 px-6">
                                            <span className="inline-flex items-center px-2.5 py-1 rounded bg-[#f8f5ff] text-[#6b25f3] font-bold text-xs ring-1 ring-[#6b25f3]/10">
                                                {el.criticite?.nom || 'Non assigné'}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-start gap-3">
                                                <div className="mt-0.5 w-9 h-9 rounded-xl bg-[#eaf4ff] flex items-center justify-center text-[#2b8aef] shrink-0">
                                                    <HelpCircle size={16} />
                                                </div>
                                                <span className="font-bold text-slate-800 text-[14.5px] leading-snug">{el.question || '-'}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="text-slate-500 text-sm line-clamp-2">{el.description || '-'}</span>
                                        </td>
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

                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                                <HelpCircle size={20} className="text-[#6b25f3]" />
                                {editingElement ? "Modifier" : "Nouvelle qualification"}
                            </h3>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Criticité cible</label>
                                    <select
                                        required
                                        value={formData.criticiteId}
                                        onChange={(e) => setFormData({ ...formData, criticiteId: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all border-r-[16px] border-r-transparent"
                                    >
                                        <option value="">Sélectionner une criticité...</option>
                                        {criticites.map(c => (
                                            <option key={c.id} value={c.id}>{c.nom}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Question de qualification</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.question}
                                        onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                                        placeholder="Ex: L'actif contient-il des données à caractère personnel ?"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Description (Optionnelle)</label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        placeholder="Précisez le contexte de cette question..."
                                        rows={3}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400 resize-none"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="mt-8 flex gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm">Annuler</button>
                                <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 hover:-translate-y-0.5 transition-all text-sm">{editingElement ? "Mettre à jour" : "Créer"}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
