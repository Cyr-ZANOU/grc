"use client";

import React, { useState, useEffect } from "react";
import { Plus, GitMerge, Edit2, ClipboardCheck, ShieldCheck } from "lucide-react";

interface Conformite {
    id: string;
    name: string;
    code: string;
}

interface MesureDeConformite {
    id: string;
    name: string;
    description: string;
    conformite?: Conformite;
}

interface Qualification {
    id: string;
    questions: string;
    mesureDeConformite?: MesureDeConformite;
}

interface Niveau {
    id: string;
    nom: string;
    valeur: number;
}

interface NiveauQualification {
    id: string;
    description: string;
    niveau?: Niveau;
    qualification?: Qualification;
}

export default function GrilleConformitePage() {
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
                fetch(`${apiUrl}/niveau-de-conformite-qualification-conformite`),
                fetch(`${apiUrl}/niveau-conformite`),
                fetch(`${apiUrl}/qualification-conformite`),
            ]);

            if (nivQualRes.ok) setElements(await nivQualRes.json());
            if (nivRes.ok) {
                const fetchedNiveaux = await nivRes.json();
                setNiveaux(fetchedNiveaux.sort((a: Niveau, b: Niveau) => b.valeur - a.valeur)); // Higher weight first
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

    // Group qualifications by Conformite domain for rendering the tables
    const qualificationsByDomain = qualifications.reduce((acc, q) => {
        const domainName = q.mesureDeConformite?.conformite?.name || "Sans domaine";
        if (!acc[domainName]) acc[domainName] = [];
        acc[domainName].push(q);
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
            ? `${apiUrl}/niveau-de-conformite-qualification-conformite/${editingElement.id}`
            : `${apiUrl}/niveau-de-conformite-qualification-conformite`;

        const payload = {
            description: formData.description,
            niveauId: formData.niveauId,
            qualificationId: formData.qualificationId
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

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Grille de Conformité</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Définissez les critères de maturité pour chaque exigence de conformité.</p>
                </div>

                <button
                    onClick={() => openAddModal()}
                    className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95"
                >
                    <Plus size={18} /> Remplir la Grille
                </button>
            </div>

            {loading ? (
                <div className="flex justify-center p-12">
                    <div className="text-slate-400 font-medium text-lg flex items-center gap-3">
                        <div className="w-5 h-5 border-2 border-slate-300 border-t-[#6b25f3] rounded-full animate-spin"></div>
                        Chargement des données...
                    </div>
                </div>
            ) : (
                Object.entries(qualificationsByDomain).map(([domainName, quals]) => {
                    return (
                        <div key={domainName} className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden mb-8">
                            <div className="p-6 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
                                <div className="w-4 h-4 rounded-full bg-[#6b25f3]"></div>
                                <h3 className="text-[17px] font-black uppercase tracking-wide text-slate-900">
                                    {domainName}
                                </h3>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-white border-b border-slate-100">
                                            <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider">MESURE / EXIGENCE</th>
                                            {niveaux.map((niv) => (
                                                <th key={niv.id} className="py-4 px-4 text-[12px] font-extrabold text-slate-800 whitespace-nowrap bg-slate-50/30 text-center border-l border-slate-100/50">
                                                    {niv.nom}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {quals.map((q) => {
                                            return (
                                                <tr key={q.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group">
                                                    <td className="py-4 px-6 max-w-sm">
                                                        <div className="flex flex-col gap-1.5">
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-[10px] font-bold text-[#6b25f3] bg-[#f8f5ff] px-1.5 py-0.5 rounded uppercase tracking-wider tabular-nums">{q.mesureDeConformite?.name}</span>
                                                            </div>
                                                            <div className="flex items-start gap-2.5">
                                                                <ClipboardCheck size={16} className="text-slate-400 shrink-0 mt-0.5" />
                                                                <span className="text-[13.5px] font-bold text-slate-700 leading-snug">{q.questions}</span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    {niveaux.map((niv) => {
                                                        const cellContent = getCellContent(q.id, niv.id);
                                                        return (
                                                            <td key={niv.id} className="py-3 px-4 relative group/cell border-l border-slate-50">
                                                                <div className="min-h-[60px] flex flex-col justify-center">
                                                                    <span className="text-[13px] text-slate-500 font-medium leading-relaxed">
                                                                        {cellContent?.description || <span className="text-slate-300 italic">Non défini</span>}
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

                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                                <GitMerge size={20} className="text-[#6b25f3]" />
                                {editingElement ? "Modifier le critère" : "Définir un critère"}
                            </h3>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Niveau de Conformité</label>
                                        <select
                                            required
                                            value={formData.niveauId}
                                            onChange={(e) => setFormData({ ...formData, niveauId: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent"
                                            disabled={!!editingElement}
                                        >
                                            <option value="">Sélectionner un niveau...</option>
                                            {niveaux.map(n => (
                                                <option key={n.id} value={n.id}>{n.nom} (Poids: {n.valeur})</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Exigence liée</label>
                                        <select
                                            required
                                            value={formData.qualificationId}
                                            onChange={(e) => setFormData({ ...formData, qualificationId: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent"
                                            disabled={!!editingElement}
                                        >
                                            <option value="">Sélectionner une exigence...</option>
                                            {Object.entries(qualificationsByDomain).map(([domainName, quals]) => (
                                                <optgroup key={domainName} label={domainName}>
                                                    {quals.map(q => (
                                                        <option key={q.id} value={q.id}>{q.questions.substring(0, 80)}...</option>
                                                    ))}
                                                </optgroup>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Description du critère pour ce niveau</label>
                                    <textarea
                                        required
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        placeholder="Décrivez les conditions pour atteindre ce niveau de conformité pour cette question..."
                                        rows={4}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all placeholder:text-slate-400 resize-none font-medium leading-relaxed"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="mt-8 flex gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm">Annuler</button>
                                <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 hover:-translate-y-0.5 transition-all text-sm">{editingElement ? "Mettre à jour" : "Enregistrer le critère"}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
