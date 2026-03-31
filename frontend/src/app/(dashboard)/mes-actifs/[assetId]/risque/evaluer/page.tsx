"use client";

import React, { useState, useEffect } from "react";
import { Check, Save, MessageSquare } from "lucide-react";
import { useRouter } from "next/navigation";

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
    description: string;
}

interface NiveauCriticite {
    id: string;
    nom: string;
    valeur: number;
}

export default function EvaluerRisquePage({ params }: { params: Promise<{ assetId: string }> }) {
    const { assetId } = React.use(params);
    const router = useRouter();

    const [menaces, setMenaces] = useState<Menace[]>([]);
    const [echelles, setEchelles] = useState<EchelleProbabilite[]>([]);
    const [niveauxImpact, setNiveauxImpact] = useState<NiveauCriticite[]>([]);
    const [loading, setLoading] = useState(true);

    const [activeCampaign, setActiveCampaign] = useState<any>(null);
    const [evaluation, setEvaluation] = useState<any>(null);
    const [savingStatus, setSavingStatus] = useState<string>("");

    // Store selections: menaceId -> { probabilite, impact, commentaire }
    const [selections, setSelections] = useState<Record<string, { probabilite: number; impact: number; commentaire: string }>>({});

    // Criticité scores for pre-fill impact
    const [criticiteEval, setCriticiteEval] = useState<any>(null);

    const fetchData = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const [menaceRes, echRes, nivRes, campRes, critRes] = await Promise.all([
                fetch(`${apiUrl}/menace`),
                fetch(`${apiUrl}/echelle-probabilite`),
                fetch(`${apiUrl}/niveau-de-criticite`),
                fetch(`${apiUrl}/campagne-evaluation`),
                fetch(`${apiUrl}/evaluation-criticite/actif/${assetId}`),
            ]);

            if (menaceRes.ok) setMenaces(await menaceRes.json());
            if (echRes.ok) {
                const data = await echRes.json();
                setEchelles(data.sort((a: EchelleProbabilite, b: EchelleProbabilite) => a.valeur - b.valeur));
            }
            if (nivRes.ok) {
                const data = await nivRes.json();
                setNiveauxImpact(data.sort((a: NiveauCriticite, b: NiveauCriticite) => a.valeur - b.valeur));
            }

            // Get criticité evaluation for impact pre-fill
            if (critRes.ok) {
                const critEvals = await critRes.json();
                const validatedCrit = critEvals.find((e: any) => e.statut === 'VALIDEE');
                if (validatedCrit) setCriticiteEval(validatedCrit);
            }

            let currentCampaign = null;
            if (campRes.ok) {
                const camps = await campRes.json();
                currentCampaign = camps.find((c: any) => c.statut === 'EN_COURS');
                setActiveCampaign(currentCampaign || null);
            }

            if (currentCampaign) {
                const evalRes = await fetch(`${apiUrl}/evaluation-risque/actif/${assetId}`);
                if (evalRes.ok) {
                    const evals = await evalRes.json();
                    const evalActive = evals.find((e: any) => e.campagneId === currentCampaign.id);
                    if (evalActive) {
                        setEvaluation(evalActive);
                        const notesRes = await fetch(`${apiUrl}/note-risque/evaluation/${evalActive.id}`);
                        if (notesRes.ok) {
                            const notes = await notesRes.json();
                            const initial: Record<string, { probabilite: number; impact: number; commentaire: string }> = {};
                            notes.forEach((n: any) => {
                                if (n.menaceId) {
                                    initial[n.menaceId] = {
                                        probabilite: n.probabilite || 0,
                                        impact: n.impact || 0,
                                        commentaire: n.commentaire || "",
                                    };
                                }
                            });
                            setSelections(initial);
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

    useEffect(() => { fetchData(); }, []);

    const getDefaultImpact = (): number => {
        if (criticiteEval?.scoreGlobal) {
            return Math.round(criticiteEval.scoreGlobal);
        }
        return 0;
    };

    const handleSaveNote = async (menaceId: string, probabilite: number, impact: number, commentaire: string) => {
        if (!activeCampaign) { alert("Aucune campagne en cours."); return; }
        if (evaluation && evaluation.statut !== 'EN_COURS') return;

        setSelections(prev => ({ ...prev, [menaceId]: { probabilite, impact, commentaire } }));
        setSavingStatus("Enregistrement...");

        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const res = await fetch(`${apiUrl}/evaluation-risque/save-note`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    actifId: assetId,
                    campagneId: activeCampaign.id,
                    menaceId,
                    probabilite,
                    impact,
                    commentaire,
                }),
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
                const res = await fetch(`${apiUrl}/evaluation-risque/${evaluation.id}`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ statut: newStatus }),
                });
                if (res.ok) {
                    setEvaluation({ ...evaluation, statut: newStatus });
                    alert("Statut mis à jour avec succès !");
                    router.push(`/mes-actifs/${assetId}/risque`);
                } else {
                    const err = await res.json();
                    alert(err.message || "Action impossible");
                }
            } catch (e) { alert("Erreur serveur"); }
        }
    };

    const getRisqueLevel = (prob: number, impact: number) => {
        const score = prob * impact;
        if (score >= 20) return { label: "Critique", color: "bg-red-100 text-red-700 border-red-200", score };
        if (score >= 12) return { label: "Élevé", color: "bg-orange-100 text-orange-700 border-orange-200", score };
        if (score >= 6) return { label: "Modéré", color: "bg-amber-100 text-amber-700 border-amber-200", score };
        if (score > 0) return { label: "Faible", color: "bg-emerald-100 text-emerald-700 border-emerald-200", score };
        return { label: "-", color: "bg-slate-100 text-slate-400 border-slate-200", score: 0 };
    };

    const completedCount = Object.keys(selections).filter(k => selections[k].probabilite > 0 && selections[k].impact > 0).length;
    const isReadOnly = evaluation && evaluation.statut !== 'EN_COURS';

    const categorieColors: Record<string, { dot: string }> = {
        "Cyberattaque": { dot: "bg-red-500" },
        "Erreur humaine": { dot: "bg-amber-500" },
        "Panne technique": { dot: "bg-blue-500" },
        "Catastrophe naturelle": { dot: "bg-emerald-500" },
        "Malveillance interne": { dot: "bg-purple-500" },
    };

    const menacesByCategorie = menaces.reduce((acc, m) => {
        const cat = m.categorie || "Autres";
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(m);
        return acc;
    }, {} as Record<string, Menace[]>);

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Évaluation des Risques</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">
                        {isReadOnly
                            ? "Cette évaluation est en mode lecture seule."
                            : "Pour chaque menace, évaluez la probabilité et l'impact. Vos choix sont enregistrés automatiquement."}
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex flex-col items-end mr-2">
                        {savingStatus && <span className="text-xs font-black uppercase tracking-widest text-[#6b25f3] animate-pulse">{savingStatus}</span>}
                        <span className="text-xs font-bold text-slate-400">{completedCount} / {menaces.length} complété</span>
                    </div>

                    {(!evaluation || evaluation.statut === 'EN_COURS') && (
                        <button
                            onClick={() => changeStatus('A_VALIDER', "Voulez-vous soumettre cette évaluation pour validation ?")}
                            disabled={completedCount < menaces.length}
                            className={`px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg active:scale-95 ${completedCount < menaces.length ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-[#6b25f3] hover:bg-[#5b1ce0] text-white shadow-purple-500/20'}`}
                        >
                            <Check size={18} /> Soumettre pour validation
                        </button>
                    )}

                    {evaluation?.statut === 'A_VALIDER' && (
                        <button onClick={() => changeStatus('VALIDEE', "Valider définitivement ?")} className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-green-500/20 active:scale-95">
                            <Check size={18} /> Valider l'évaluation
                        </button>
                    )}

                    {evaluation?.statut === 'VALIDEE' && (
                        <button onClick={() => changeStatus('EN_COURS', "Rouvrir l'évaluation ?")} className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20 active:scale-95">
                            <Save size={18} /> Reprendre
                        </button>
                    )}
                </div>
            </div>

            {/* Progress Bar */}
            {!loading && (
                <div className="bg-white p-6 rounded-[1.5rem] border border-slate-100 shadow-sm flex flex-col gap-4">
                    <div className="flex justify-between items-end">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-black uppercase tracking-[0.15em] text-slate-400">Progression de l'évaluation</span>
                            <div className="flex items-center gap-3">
                                <span className="text-3xl font-black text-slate-900 tracking-tighter">
                                    {Math.round((completedCount / (menaces.length || 1)) * 100)}%
                                </span>
                                <span className="text-sm font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                                    {completedCount} sur {menaces.length} menaces
                                </span>
                            </div>
                        </div>
                        {completedCount === menaces.length && menaces.length > 0 ? (
                            <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 font-bold text-xs uppercase tracking-wide">
                                <Check size={16} /> Prêt pour soumission
                            </div>
                        ) : (
                            <div className="text-xs font-bold text-slate-400 italic">Complétez toutes les menaces pour débloquer la validation</div>
                        )}
                    </div>
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-[#6b25f3] to-[#9d66ff] transition-all duration-700 ease-out rounded-full shadow-[0_0_12px_rgba(107,37,243,0.3)]"
                            style={{ width: `${(completedCount / (menaces.length || 1)) * 100}%` }}
                        ></div>
                    </div>
                </div>
            )}

            {loading ? (
                <div className="flex justify-center p-12">
                    <div className="text-slate-400 font-medium animate-pulse">Chargement de la grille d'évaluation...</div>
                </div>
            ) : (
                Object.entries(menacesByCategorie).map(([categorie, catMenaces]) => {
                    const colors = categorieColors[categorie] || { dot: "bg-slate-400" };

                    return (
                        <div key={categorie} className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden mb-8">
                            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
                                <div className={`w-4 h-4 rounded-full ${colors.dot}`}></div>
                                <h3 className="text-lg font-black uppercase tracking-wide text-slate-900">{categorie}</h3>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-50/50 border-b border-slate-100">
                                            <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider">#</th>
                                            <th className="py-4 px-6 text-xs font-extrabold text-slate-800 w-[25%]">Menace</th>
                                            <th className="py-4 px-6 text-xs font-extrabold text-slate-800 w-[20%]">Probabilité</th>
                                            <th className="py-4 px-6 text-xs font-extrabold text-slate-800 w-[20%]">Impact</th>
                                            <th className="py-4 px-6 text-xs font-extrabold text-slate-800 text-center w-[15%]">Niveau Risque</th>
                                            <th className="py-4 px-4 text-xs font-extrabold text-slate-800 w-[5%]"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {catMenaces.map((menace, idx) => {
                                            const sel = selections[menace.id] || { probabilite: 0, impact: getDefaultImpact(), commentaire: "" };
                                            const risque = getRisqueLevel(sel.probabilite, sel.impact);

                                            return (
                                                <tr key={menace.id} className="hover:bg-slate-50/30 transition-colors group">
                                                    <td className="py-4 px-6 text-sm font-medium text-slate-400">{idx + 1}</td>
                                                    <td className="py-4 px-6">
                                                        <div className="font-bold text-sm text-slate-800">{menace.nom}</div>
                                                        <div className="text-xs text-slate-400 mt-0.5">{menace.description}</div>
                                                    </td>
                                                    <td className="py-4 px-6">
                                                        <select
                                                            value={sel.probabilite}
                                                            onChange={(e) => {
                                                                const prob = parseFloat(e.target.value);
                                                                handleSaveNote(menace.id, prob, sel.impact, sel.commentaire);
                                                            }}
                                                            disabled={!!isReadOnly}
                                                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent disabled:opacity-60"
                                                        >
                                                            <option value={0}>Sélectionner...</option>
                                                            {echelles.map(e => (
                                                                <option key={e.id} value={e.valeur}>{e.nom} ({e.valeur})</option>
                                                            ))}
                                                        </select>
                                                    </td>
                                                    <td className="py-4 px-6">
                                                        <select
                                                            value={sel.impact}
                                                            onChange={(e) => {
                                                                const imp = parseFloat(e.target.value);
                                                                handleSaveNote(menace.id, sel.probabilite, imp, sel.commentaire);
                                                            }}
                                                            disabled={!!isReadOnly}
                                                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent disabled:opacity-60"
                                                        >
                                                            <option value={0}>Sélectionner...</option>
                                                            {niveauxImpact.map(n => (
                                                                <option key={n.id} value={n.valeur}>{n.nom} ({n.valeur})</option>
                                                            ))}
                                                        </select>
                                                    </td>
                                                    <td className="py-4 px-6 text-center">
                                                        <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-black border ${risque.color}`}>
                                                            {risque.score > 0 ? `${risque.score} - ${risque.label}` : "-"}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <button
                                                            title="Commentaire"
                                                            onClick={() => {
                                                                const comment = prompt("Commentaire sur ce risque :", sel.commentaire);
                                                                if (comment !== null) {
                                                                    handleSaveNote(menace.id, sel.probabilite, sel.impact, comment);
                                                                }
                                                            }}
                                                            disabled={!!isReadOnly}
                                                            className={`p-2 rounded-lg transition-colors ${sel.commentaire ? 'text-[#6b25f3] bg-indigo-50' : 'text-slate-300 hover:text-slate-500 hover:bg-slate-50'} disabled:opacity-60`}
                                                        >
                                                            <MessageSquare size={16} />
                                                        </button>
                                                    </td>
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
