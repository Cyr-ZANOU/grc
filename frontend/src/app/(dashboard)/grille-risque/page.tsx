"use client";

import { useState, useEffect } from "react";
import { Plus, Edit2, ShieldAlert } from "lucide-react";

interface Menace {
    id: string;
    nom: string;
    categorie: string;
    description: string;
}

interface EchelleProbabilite {
    id: string;
    nom: string;
    valeur: number;
}

interface MenaceEchelle {
    id: string;
    description: string;
    menace?: Menace;
    echelleProbabilite?: EchelleProbabilite;
}

export default function GrilleRisquePage() {
    const [elements, setElements] = useState<MenaceEchelle[]>([]);
    const [echelles, setEchelles] = useState<EchelleProbabilite[]>([]);
    const [menaces, setMenaces] = useState<Menace[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingElement, setEditingElement] = useState<MenaceEchelle | null>(null);

    const [formData, setFormData] = useState({
        echelleProbabiliteId: "",
        menaceId: "",
        description: "",
    });

    const fetchData = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const [meRes, echRes, menRes] = await Promise.all([
                fetch(`${apiUrl}/menace-echelle-probabilite`),
                fetch(`${apiUrl}/echelle-probabilite`),
                fetch(`${apiUrl}/menace`),
            ]);
            if (meRes.ok) setElements(await meRes.json());
            if (echRes.ok) {
                const data = await echRes.json();
                setEchelles(data.sort((a: EchelleProbabilite, b: EchelleProbabilite) => a.valeur - b.valeur));
            }
            if (menRes.ok) setMenaces(await menRes.json());
        } catch (error) {
            console.error("Erreur:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    // Group menaces by categorie
    const menacesByCategorie = menaces.reduce((acc, m) => {
        const cat = m.categorie || "Autres";
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(m);
        return acc;
    }, {} as Record<string, Menace[]>);

    const openAddModal = (menaceId = "", echelleId = "") => {
        setEditingElement(null);
        setFormData({ menaceId, echelleProbabiliteId: echelleId, description: "" });
        setIsModalOpen(true);
    };

    const openEditModal = (el: MenaceEchelle) => {
        setEditingElement(el);
        setFormData({
            menaceId: el.menace?.id || "",
            echelleProbabiliteId: el.echelleProbabilite?.id || "",
            description: el.description || "",
        });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        const method = editingElement ? "PATCH" : "POST";
        const url = editingElement
            ? `${apiUrl}/menace-echelle-probabilite/${editingElement.id}`
            : `${apiUrl}/menace-echelle-probabilite`;
        const payload = {
            description: formData.description,
            menace: { id: formData.menaceId },
            echelleProbabilite: { id: formData.echelleProbabiliteId },
        };
        try {
            const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
            if (res.ok) { setIsModalOpen(false); fetchData(); }
        } catch (error) { console.error("Erreur:", error); }
    };

    const getCellContent = (menaceId: string, echelleId: string) => {
        return elements.find(e => e.menace?.id === menaceId && e.echelleProbabilite?.id === echelleId);
    };

    const categorieColors: Record<string, { dot: string; text: string }> = {
        "Cyberattaque": { dot: "bg-red-500", text: "text-slate-900" },
        "Erreur humaine": { dot: "bg-amber-500", text: "text-slate-900" },
        "Panne technique": { dot: "bg-blue-500", text: "text-slate-900" },
        "Catastrophe naturelle": { dot: "bg-emerald-500", text: "text-slate-900" },
        "Malveillance interne": { dot: "bg-purple-500", text: "text-slate-900" },
        "Autres": { dot: "bg-slate-400", text: "text-slate-900" },
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Grille de Risque</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Gerer la correspondance entre les menaces et les niveaux de probabilite.</p>
                </div>
                <button onClick={() => openAddModal()} className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95">
                    <Plus size={18} /> Nouvelle Entree
                </button>
            </div>

            {loading ? (
                <div className="flex justify-center p-12">
                    <div className="text-slate-400 font-medium">Chargement des donnees...</div>
                </div>
            ) : (
                Object.entries(menacesByCategorie).map(([catName, catMenaces]) => {
                    const colors = categorieColors[catName] || categorieColors["Autres"];

                    return (
                        <div key={catName} className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden mb-8">
                            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
                                <div className={`w-4 h-4 rounded-full ${colors.dot}`}></div>
                                <h3 className={`text-lg font-black uppercase tracking-wide ${colors.text}`}>{catName}</h3>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-white border-b border-slate-100">
                                            <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider">#</th>
                                            <th className="py-4 px-6 text-xs font-extrabold text-slate-800 w-[20%]">Menace</th>
                                            <th className="py-4 px-6 text-xs font-extrabold text-slate-800 w-[25%]">Description / Objectif</th>
                                            {echelles.map((ech) => (
                                                <th key={ech.id} className="py-4 px-4 text-xs font-extrabold text-slate-800 whitespace-nowrap">
                                                    {ech.nom}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {catMenaces.map((menace, mIdx) => (
                                            <tr key={menace.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group">
                                                <td className="py-4 px-6 text-sm font-medium text-slate-400">{mIdx + 1}</td>
                                                <td className="py-4 px-6 text-sm font-medium text-slate-700 leading-snug">{menace.nom}</td>
                                                <td className="py-4 px-6 text-sm text-slate-500 leading-snug">{menace.description || "-"}</td>
                                                {echelles.map((ech) => {
                                                    const cellContent = getCellContent(menace.id, ech.id);
                                                    return (
                                                        <td key={ech.id} className="py-3 px-4 relative group/cell">
                                                            <div className="min-h-[40px] flex flex-col justify-center">
                                                                <span className="text-sm text-slate-600 font-medium">
                                                                    {cellContent?.description || "-"}
                                                                </span>
                                                                <div className="absolute inset-0 bg-[#6b25f3]/5 flex items-center justify-center opacity-0 group-hover/cell:opacity-100 transition-opacity rounded-lg m-1 cursor-pointer border border-[#6b25f3]/20"
                                                                    onClick={() => cellContent ? openEditModal(cellContent) : openAddModal(menace.id, ech.id)}>
                                                                    <button className="bg-white p-1.5 rounded-md shadow-sm text-[#6b25f3] hover:bg-[#6b25f3] hover:text-white transition-colors">
                                                                        {cellContent ? <Edit2 size={14} /> : <Plus size={14} />}
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    );
                })
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                                <ShieldAlert size={20} className="text-[#6b25f3]" />
                                {editingElement ? "Modifier la cellule" : "Remplir la cellule"}
                            </h3>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Niveau de Probabilite</label>
                                    <select required value={formData.echelleProbabiliteId} onChange={(e) => setFormData({ ...formData, echelleProbabiliteId: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent" disabled={!!editingElement}>
                                        <option value="">Selectionner un niveau...</option>
                                        {echelles.map(e => <option key={e.id} value={e.id}>{e.nom}</option>)}
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Menace</label>
                                    <select required value={formData.menaceId} onChange={(e) => setFormData({ ...formData, menaceId: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent" disabled={!!editingElement}>
                                        <option value="">Selectionner une menace...</option>
                                        {Object.entries(menacesByCategorie).map(([cat, catMenaces]) => (
                                            <optgroup key={cat} label={cat}>
                                                {catMenaces.map(m => <option key={m.id} value={m.id}>{m.nom}</option>)}
                                            </optgroup>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Valeur de la grille (Description)</label>
                                    <textarea required value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Ex: Moins d'une fois tous les 10 ans pour cet actif..." rows={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all placeholder:text-slate-400 resize-none"></textarea>
                                </div>
                            </div>

                            <div className="mt-8 flex gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm">Annuler</button>
                                <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 hover:-translate-y-0.5 transition-all text-sm">{editingElement ? "Mettre a jour" : "Enregistrer"}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
