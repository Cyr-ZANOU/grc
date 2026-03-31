"use client";

import React, { useState, useEffect } from "react";
import { Plus, Check, Save, HelpCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// ... interfaces ...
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

export default function EvaluerCriticitePage({ params }: { params: Promise<{ assetId: string }> }) {
    const { assetId } = React.use(params);
    const router = useRouter();

    const [elements, setElements] = useState<NiveauQualification[]>([]);
    const [niveaux, setNiveaux] = useState<Niveau[]>([]);
    const [qualifications, setQualifications] = useState<Qualification[]>([]);
    const [loading, setLoading] = useState(true);

    const [activeCampaign, setActiveCampaign] = useState<any>(null);
    const [evaluation, setEvaluation] = useState<any>(null);
    const [savingStatus, setSavingStatus] = useState<string>("");

    // State to store the selected niveau for each qualification
    const [selectedNiveaux, setSelectedNiveaux] = useState<Record<string, string>>({});

    const fetchData = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const [nivQualRes, nivRes, qualRes, campRes] = await Promise.all([
                fetch(`${apiUrl}/niveau-de-criticite-qualification-criticite`),
                fetch(`${apiUrl}/niveau-de-criticite`),
                fetch(`${apiUrl}/qualification-criticite`),
                fetch(`${apiUrl}/campagne-evaluation`)
            ]);

            let elems: any[] = [];
            if (nivQualRes.ok) {
                elems = await nivQualRes.json();
                setElements(elems);
            }
            if (nivRes.ok) {
                const fetchedNiveaux = await nivRes.json();
                setNiveaux(fetchedNiveaux.sort((a: Niveau, b: Niveau) => a.valeur - b.valeur));
            }
            if (qualRes.ok) setQualifications(await qualRes.json());

            let currentCampaign = null;
            if (campRes.ok) {
                const camps = await campRes.json();
                currentCampaign = camps.find((c: any) => c.statut === 'EN_COURS');
                setActiveCampaign(currentCampaign || null);
            }

            if (currentCampaign) {
                const evalRes = await fetch(`${apiUrl}/evaluation-criticite/actif/${assetId}`);
                if (evalRes.ok) {
                    const evals = await evalRes.json();
                    const evalActive = evals.find((e: any) => e.campagneId === currentCampaign.id);
                    if (evalActive) {
                        setEvaluation(evalActive);
                        const notesRes = await fetch(`${apiUrl}/note-criticite/evaluation/${evalActive.id}`);
                        if (notesRes.ok) {
                            const notes = await notesRes.json();
                            const initialNiveaux: Record<string, string> = {};
                            notes.forEach((n: any) => {
                                const qualId = n.niveauQualification?.qualification?.id || n.niveauQualification?.qualificationCriticiteId;
                                const theElem = elems.find((e: any) => e.id === n.niveauQualification?.id);
                                if (qualId && theElem) {
                                    initialNiveaux[qualId] = theElem.niveau?.id || theElem.niveauDeCriticiteId;
                                }
                            });
                            setSelectedNiveaux(initialNiveaux);
                        }
                    }
                }
            }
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

    const getCellContent = (qualId: string, nivId: string) => {
        return elements.find(e => e.qualification?.id === qualId && e.niveau?.id === nivId);
    };

    const handleSelectCell = async (qualId: string, nivId: string) => {
        if (!activeCampaign) {
            alert("Aucune campagne en cours.");
            return;
        }
        if (evaluation && evaluation.statut !== 'EN_COURS') {
            return; // Read-only
        }

        setSelectedNiveaux(prev => ({
            ...prev,
            [qualId]: nivId
        }));

        setSavingStatus("Enregistrement...");
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const cellContent = getCellContent(qualId, nivId);
            if (!cellContent) return;

            const niveauValue = niveaux.find(n => n.id === nivId)?.valeur || 0;

            const res = await fetch(`${apiUrl}/evaluation-criticite/save-note`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    actifId: assetId,
                    campagneId: activeCampaign.id,
                    qualificationId: qualId,
                    niveauQualificationId: cellContent.id,
                    valeur: niveauValue
                })
            });

            if (res.ok) {
                const updatedEval = await res.json();
                if (!evaluation) setEvaluation(updatedEval);
                setSavingStatus("Enregistré");
                setTimeout(() => setSavingStatus(""), 2000);
            } else {
                setSavingStatus("Erreur");
            }
        } catch (error) {
            console.error(error);
            setSavingStatus("Erreur");
        }
    };

    const changeStatus = async (newStatus: string, actionMsg: string) => {
        if (!evaluation) return;
        if (confirm(actionMsg)) {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
                const res = await fetch(`${apiUrl}/evaluation-criticite/${evaluation.id}`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ statut: newStatus })
                });
                if (res.ok) {
                    setEvaluation({ ...evaluation, statut: newStatus });
                    alert("Statut mis à jour avec succès !");
                    router.push(`/mes-actifs/${assetId}/criticite`);
                } else {
                    const err = await res.json();
                    alert(err.message || "Action impossible");
                }
            } catch (e) {
                alert("Erreur serveur");
            }
        }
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
                    <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Evaluation de la Criticite</h2>
                        <Link href="/guide-criticite" className="p-1.5 text-slate-400 hover:text-[#6b25f3] hover:bg-indigo-50 rounded-lg transition-colors" title="Guide de la criticite">
                            <HelpCircle size={20} />
                        </Link>
                    </div>
                    <p className="text-sm font-medium text-slate-500 mt-1">
                        {evaluation && evaluation.statut !== 'EN_COURS' ?
                            "Cette evaluation est en mode lecture seule car elle n'est plus en cours."
                            : "Selectionnez le niveau correspondant. Vos choix sont enregistres automatiquement."}
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex flex-col items-end mr-2">
                        {savingStatus && <span className="text-xs font-black uppercase tracking-widest text-[#6b25f3] animate-pulse">{savingStatus}</span>}
                        <span className="text-xs font-bold text-slate-400">
                            {Object.keys(selectedNiveaux).length} / {qualifications.length} complété
                        </span>
                    </div>

                    {(!evaluation || evaluation.statut === 'EN_COURS') && (
                        <button
                            onClick={() => changeStatus('A_VALIDER', "Voulez-vous soumettre cette évaluation pour validation (A VALIDER) ?")}
                            disabled={Object.keys(selectedNiveaux).length < qualifications.length}
                            className={`px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg active:scale-95 ${Object.keys(selectedNiveaux).length < qualifications.length ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-[#6b25f3] hover:bg-[#5b1ce0] text-white shadow-purple-500/20'}`}
                        >
                            <Check size={18} /> Soumettre pour validation
                        </button>
                    )}

                    {evaluation?.statut === 'A_VALIDER' && (
                        <>
                            <button
                                onClick={() => changeStatus('EN_COURS', "Annuler la soumission et reprendre l'évaluation ?")}
                                className="bg-slate-400 hover:bg-slate-500 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg active:scale-95"
                            >
                                <Save size={18} /> Reprendre
                            </button>
                            <button
                                onClick={() => changeStatus('VALIDEE', "Valider définitivement cette évaluation ?")}
                                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-green-500/20 active:scale-95"
                            >
                                <Check size={18} /> Valider l'évaluation
                            </button>
                        </>
                    )}

                    {evaluation?.statut === 'VALIDEE' && (
                        <button
                            onClick={() => changeStatus('EN_COURS', "Rouvrir l'évaluation (EN COURS) pour la modifier ?")}
                            className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20 active:scale-95"
                        >
                            <Save size={18} /> Reprendre l'évaluation
                        </button>
                    )}
                </div>
            </div>

            {!loading && (
                <div className="bg-white p-6 rounded-[1.5rem] border border-slate-100 shadow-sm flex flex-col gap-4">
                    <div className="flex justify-between items-end">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-black uppercase tracking-[0.15em] text-slate-400">Progression de la criticité</span>
                            <div className="flex items-center gap-3">
                                <span className="text-3xl font-black text-slate-900 tracking-tighter">
                                    {Math.round((Object.keys(selectedNiveaux).length / (qualifications.length || 1)) * 100)}%
                                </span>
                                <span className="text-sm font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                                    {Object.keys(selectedNiveaux).length} sur {qualifications.length} questions
                                </span>
                            </div>
                        </div>
                        {Object.keys(selectedNiveaux).length === qualifications.length ? (
                            <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 font-bold text-xs uppercase tracking-wide">
                                <Check size={16} /> Prêt pour soumission
                            </div>
                        ) : (
                            <div className="text-xs font-bold text-slate-400 italic">
                                Complétez toutes les lignes pour débloquer la validation
                            </div>
                        )}
                    </div>

                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-[#6b25f3] to-[#9d66ff] transition-all duration-700 ease-out rounded-full shadow-[0_0_12px_rgba(107,37,243,0.3)]"
                            style={{ width: `${(Object.keys(selectedNiveaux).length / (qualifications.length || 1)) * 100}%` }}
                        ></div>
                    </div>
                </div>
            )}

            {loading ? (
                <div className="flex justify-center p-12">
                    <div className="text-slate-400 font-medium animate-pulse">Chargement de la grille d'évaluation...</div>
                </div>
            ) : (
                Object.entries(qualificationsByCriticite).map(([critName, quals], index) => {
                    const colors = criticiteColors[critName.toUpperCase()] || criticiteColors["Sans criticité"];

                    return (
                        <div key={critName} className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden mb-8">
                            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
                                <div className={`w-4 h-4 rounded-full ${colors.dot}`}></div>
                                <h3 className={`text-lg font-black uppercase tracking-wide ${colors.text}`}>
                                    {critName}
                                </h3>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-50/50 border-b border-slate-100">
                                            <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider">#</th>
                                            <th className="py-4 px-6 text-xs font-extrabold text-slate-800 w-[20%]">Question</th>
                                            <th className="py-4 px-6 text-xs font-extrabold text-slate-800 w-[25%]">Description / Objectif</th>
                                            {niveaux.map((niv) => (
                                                <th key={niv.id} className="py-4 px-4 text-xs font-extrabold text-slate-800 whitespace-nowrap text-center">
                                                    {niv.nom}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {quals.map((q, qIndex) => {
                                            const rowNumber = (index * quals.length) + qIndex + 1;

                                            return (
                                                <tr key={q.id} className="hover:bg-slate-50/30 transition-colors group">
                                                    <td className="py-4 px-6 text-sm font-medium text-slate-400">
                                                        {rowNumber}
                                                    </td>
                                                    <td className="py-4 px-6 text-sm font-medium text-slate-700 leading-snug">
                                                        {q.question}
                                                    </td>
                                                    <td className="py-4 px-6 text-sm text-slate-500 leading-snug">
                                                        {q.description || "-"}
                                                    </td>
                                                    {niveaux.map((niv) => {
                                                        const cellContent = getCellContent(q.id, niv.id);
                                                        const isSelected = selectedNiveaux[q.id] === niv.id;
                                                        const isReadOnly = evaluation && evaluation.statut !== 'EN_COURS';

                                                        return (
                                                            <td
                                                                key={niv.id}
                                                                className={`py-3 px-4 relative transition-all duration-200 border-x border-transparent ${isReadOnly ? 'cursor-default opacity-80' : 'cursor-pointer hover:border-slate-100'} ${isSelected ? 'bg-indigo-50/50 border-indigo-100' : ''}`}
                                                                onClick={() => { if (!isReadOnly) handleSelectCell(q.id, niv.id) }}
                                                            >
                                                                <div className="min-h-[60px] flex flex-col items-center justify-center p-2 rounded-xl text-center">
                                                                    <span className={`text-sm font-medium leading-relaxed mb-2 ${isSelected ? 'text-indigo-900' : 'text-slate-600'}`}>
                                                                        {cellContent?.description || "-"}
                                                                    </span>

                                                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-indigo-500 border-indigo-500' : 'border-slate-200 group-hover:border-indigo-300'}`}>
                                                                        {isSelected && <Check size={12} className="text-white" />}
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
        </div>
    );
}
