"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Edit2, Trash2, ClipboardCheck } from "lucide-react";

interface MesureDeConformite {
    id: string;
    name: string;
}

interface EtapeMesure {
    id: string;
    name: string;
    description: string;
    mesureDeConformite?: MesureDeConformite;
}

export default function EtapeMesureDeConformitePage() {
    const [elements, setElements] = useState<EtapeMesure[]>([]);
    const [mesures, setMesures] = useState<MesureDeConformite[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingElement, setEditingElement] = useState<EtapeMesure | null>(null);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        mesureDeConformiteId: "",
    });

    const fetchData = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const [etapeRes, mesRes] = await Promise.all([
                fetch(`${apiUrl}/etape-mesure-de-conformite`),
                fetch(`${apiUrl}/mesure-de-conformite`),
            ]);

            if (etapeRes.ok) setElements(await etapeRes.json());
            if (mesRes.ok) setMesures(await mesRes.json());
        } catch (error) {
            console.error("Erreur:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const filteredList = elements.filter(el =>
        el.name?.toLowerCase().includes(search.toLowerCase()) ||
        el.description?.toLowerCase().includes(search.toLowerCase()) ||
        el.mesureDeConformite?.name?.toLowerCase().includes(search.toLowerCase())
    );

    const openAddModal = () => {
        setEditingElement(null);
        setFormData({ name: "", description: "", mesureDeConformiteId: "" });
        setIsModalOpen(true);
    };

    const openEditModal = (el: EtapeMesure) => {
        setEditingElement(el);
        setFormData({
            name: el.name || "",
            description: el.description || "",
            mesureDeConformiteId: el.mesureDeConformite?.id || ""
        });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        const method = editingElement ? "PATCH" : "POST";
        const url = editingElement ? `${apiUrl}/etape-mesure-de-conformite/${editingElement.id}` : `${apiUrl}/etape-mesure-de-conformite`;

        const payload = {
            name: formData.name,
            description: formData.description,
            mesureDeConformite: formData.mesureDeConformiteId ? { id: formData.mesureDeConformiteId } : null,
        };

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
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
                const res = await fetch(`${apiUrl}/etape-mesure-de-conformite/${id}`, { method: 'DELETE' });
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
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Etapes de Mesure</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Gérer les étapes associées à une mesure de conformité.</p>
                </div>

                <button
                    onClick={openAddModal}
                    className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95"
                >
                    <Plus size={18} /> Nouvelle Etape
                </button>
            </div>

            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="relative w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Nom</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Description</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Mesure Associée</th>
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
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-[#eaf4ff] flex items-center justify-center text-[#6b25f3] shrink-0">
                                                    <ClipboardCheck size={16} />
                                                </div>
                                                <span className="font-bold text-slate-800 text-[14.5px] whitespace-nowrap">{el.name || '-'}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="text-slate-600 font-medium leading-snug line-clamp-2">{el.description || '-'}</span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="inline-flex items-center px-2.5 py-1 rounded bg-slate-100 text-slate-700 font-medium text-xs">
                                                {el.mesureDeConformite?.name || 'Non assigné'}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-right w-24">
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
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                                <ClipboardCheck size={20} className="text-[#6b25f3]" />
                                {editingElement ? "Modifier" : "Nouvelle Etape"}
                            </h3>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Mesure de Conformité</label>
                                    <select
                                        required
                                        value={formData.mesureDeConformiteId}
                                        onChange={(e) => setFormData({ ...formData, mesureDeConformiteId: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent"
                                    >
                                        <option value="">Sélectionner une mesure...</option>
                                        {mesures.map(m => (
                                            <option key={m.id} value={m.id}>{m.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Nom de l'étape</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400"
                                        placeholder="Identification"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Description</label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400 resize-none"
                                        placeholder="Description de l'étape..."
                                        rows={4}
                                    />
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
