"use client";

import { useState, useEffect } from "react";
import { Plus, GitMerge, Edit2 } from "lucide-react";

interface Criticite {
    id: string;
    nom: string;
}

interface Niveau {
    id: string;
    nom: string;
    valeur: number;
}

interface Qualification {
    id: string;
    question: string;
    description: string;
    criticite?: Criticite;
}

interface NiveauQualification {
    id: string;
    description: string;
    niveau?: Niveau;
    qualification?: Qualification;
}

export default function NiveauQualificationCriticitePage() {
    const [elements, setElements] = useState<NiveauQualification[]>([]);
    const [niveaux, setNiveaux] = useState<Niveau[]>([]);
    const [qualifications, setQualifications] = useState<Qualification[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingElement, setEditingElement] = useState<NiveauQualification | null>(null);

    const [formData, setFormData] = useState({
        niveauId: "",
        qualificationId: "",
        description: "",
    });

    const fetchData = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const [nivQualRes, nivRes, qualRes] = await Promise.all([
                fetch(`${apiUrl}/niveau-de-criticite-qualification-criticite`),
                fetch(`${apiUrl}/niveau-de-criticite`),
                fetch(`${apiUrl}/qualification-criticite`),
            ]);

            if (nivQualRes.ok) setElements(await nivQualRes.json());
            if (nivRes.ok) {
                const fetchedNiveaux = await nivRes.json();
                setNiveaux(fetchedNiveaux.sort((a: Niveau, b: Niveau) => a.valeur - b.valeur));
            }
            if (qualRes.ok) setQualifications(await qualRes.json());
        } catch (error) {
            console.error("Erreur:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Group qualifications by criticite for rendering the tables and the select dropdown
    const qualificationsByCriticite = qualifications.reduce((acc, q) => {
        const critName = q.criticite?.nom || "Sans criticité";
        if (!acc[critName]) acc[critName] = [];
        acc[critName].push(q);
        return acc;
    }, {} as Record<string, Qualification[]>);

    const openAddModal = (qId = "", nId = "") => {
        setEditingElement(null);
        setFormData({ niveauId: nId, qualificationId: qId, description: "" });
        setIsModalOpen(true);
    };

    const openEditModal = (el: NiveauQualification) => {
        setEditingElement(el);
        setFormData({
            niveauId: el.niveau?.id || "",
            qualificationId: el.qualification?.id || "",
            description: el.description || ""
        });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        const method = editingElement ? "PATCH" : "POST";
        const url = editingElement
            ? `${apiUrl}/niveau-de-criticite-qualification-criticite/${editingElement.id}`
            : `${apiUrl}/niveau-de-criticite-qualification-criticite`;

        const payload = {
            description: formData.description,
            niveau: { id: formData.niveauId },
            qualification: { id: formData.qualificationId }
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

    const getCellContent = (qualId: string, nivId: string) => {
        return elements.find(e => e.qualification?.id === qualId && e.niveau?.id === nivId);
    };

    // Colors mapping for different criticites visually similar to the picture
    const criticiteColors: Record<string, { dot: string, text: string }> = {
        "DISPONIBILITÉ": { dot: "bg-green-500", text: "text-slate-900" },
        "INTÉGRITÉ": { dot: "bg-blue-500", text: "text-slate-900" },
        "CONFIDENTIALITÉ": { dot: "bg-red-500", text: "text-slate-900" },
        "TRAÇABILITÉ": { dot: "bg-purple-500", text: "text-slate-900" },
        "Sans criticité": { dot: "bg-slate-400", text: "text-slate-900" }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Grille de Criticité</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Gérer la matrice de correspondance entre les qualifications et les niveaux.</p>
                </div>

                <button
                    onClick={() => openAddModal()}
                    className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95"
                >
                    <Plus size={18} /> Nouvelle Entrée
                </button>
            </div>

            {loading ? (
                <div className="flex justify-center p-12">
                    <div className="text-slate-400 font-medium">Chargement des données...</div>
                </div>
            ) : (
                Object.entries(qualificationsByCriticite).map(([critName, quals], index) => {
                    const colors = criticiteColors[critName.toUpperCase()] || criticiteColors["Sans criticité"];

                    return (
                        <div key={critName} className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden mb-8">
                            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
                                <div className={`w-4 h-4 rounded-full ${colors.dot}`}></div>
                                <h3 className={`text-[17px] font-black uppercase tracking-wide ${colors.text}`}>
                                    {critName}
                                </h3>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-white border-b border-slate-100">
                                            <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider">#</th>
                                            <th className="py-4 px-6 text-[12px] font-extrabold text-slate-800 w-[20%]">Question</th>
                                            <th className="py-4 px-6 text-[12px] font-extrabold text-slate-800 w-[25%]">Description / Objectif</th>
                                            {niveaux.map((niv) => (
                                                <th key={niv.id} className="py-4 px-4 text-[12px] font-extrabold text-slate-800 whitespace-nowrap">
                                                    {niv.nom}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {quals.map((q, qIndex) => {
                                            const rowNumber = (index * quals.length) + qIndex + 1; // Arbitrary consecutive numbering matching UI if assumed sequential

                                            return (
                                                <tr key={q.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group">
                                                    <td className="py-4 px-6 text-sm font-medium text-slate-400">
                                                        {rowNumber}
                                                    </td>
                                                    <td className="py-4 px-6 text-[13.5px] font-medium text-slate-700 leading-snug">
                                                        {q.question}
                                                    </td>
                                                    <td className="py-4 px-6 text-[13px] text-slate-500 leading-snug">
                                                        {q.description || "-"}
                                                    </td>
                                                    {niveaux.map((niv) => {
                                                        const cellContent = getCellContent(q.id, niv.id);
                                                        return (
                                                            <td key={niv.id} className="py-3 px-4 relative group/cell">
                                                                <div className="min-h-[40px] flex flex-col justify-center">
                                                                    <span className="text-[13.5px] text-slate-600 font-medium">
                                                                        {cellContent?.description || "-"}
                                                                    </span>
                                                                    <div className="absolute inset-0 bg-[#6b25f3]/5 flex items-center justify-center opacity-0 group-hover/cell:opacity-100 transition-opacity rounded-lg m-1 cursor-pointer border border-[#6b25f3]/20"
                                                                        onClick={() => cellContent ? openEditModal(cellContent) : openAddModal(q.id, niv.id)}>
                                                                        <button className="bg-white p-1.5 rounded-md shadow-sm text-[#6b25f3] hover:bg-[#6b25f3] hover:text-white transition-colors">
                                                                            {cellContent ? <Edit2 size={14} /> : <Plus size={14} />}
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        );
                                                    })}
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    );
                })
            )}

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>

                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                                <GitMerge size={20} className="text-[#6b25f3]" />
                                {editingElement ? "Modifier la cellule" : "Remplir la cellule"}
                            </h3>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Niveau de Criticité</label>
                                    <select
                                        required
                                        value={formData.niveauId}
                                        onChange={(e) => setFormData({ ...formData, niveauId: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent"
                                        disabled={!!editingElement}
                                    >
                                        <option value="">Sélectionner un niveau...</option>
                                        {niveaux.map(n => (
                                            <option key={n.id} value={n.id}>{n.nom}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Qualification de Criticité</label>
                                    <select
                                        required
                                        value={formData.qualificationId}
                                        onChange={(e) => setFormData({ ...formData, qualificationId: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent"
                                        disabled={!!editingElement}
                                    >
                                        <option value="">Sélectionner une qualification...</option>
                                        {Object.entries(qualificationsByCriticite).map(([critName, quals]) => (
                                            <optgroup key={critName} label={critName}>
                                                {quals.map(q => (
                                                    <option key={q.id} value={q.id}>{q.question}</option>
                                                ))}
                                            </optgroup>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Valeur de la grille (Description)</label>
                                    <textarea
                                        required
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        placeholder="Ex: > 5 jours..."
                                        rows={3}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all placeholder:text-slate-400 resize-none"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="mt-8 flex gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm">Annuler</button>
                                <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 hover:-translate-y-0.5 transition-all text-sm">{editingElement ? "Mettre à jour" : "Enregistrer"}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
