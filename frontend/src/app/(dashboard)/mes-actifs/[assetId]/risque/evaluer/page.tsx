"use client";

import React, { useState, useEffect } from "react";
import { Check, Save, HelpCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Menace {
    id: string;
    nom: string;
    categorie: string;
    description: string;
    categorieMenace?: { id: string; nom: string; couleur: string };
}

interface EchelleProbabilite {
    id: string;
    nom: string;
    valeur: number;
}

interface NiveauImpact {
    id: string;
    nom: string;
    valeur: number;
}

interface MenaceEchelle {
    id: string;
    description: string;
    menace?: { id: string };
    echelleProbabilite?: { id: string };
}

export default function EvaluerRisquePage({ params }: { params: Promise<{ assetId: string }> }) {
    const { assetId } = React.use(params);
    const router = useRouter();

    const [menaces, setMenaces] = useState<Menace[]>([]);
    const [echelles, setEchelles] = useState<EchelleProbabilite[]>([]);
    const [niveauxImpact, setNiveauxImpact] = useState<NiveauImpact[]>([]);
    const [grilleElements, setGrilleElements] = useState<MenaceEchelle[]>([]);
    const [loading, setLoading] = useState(true);

    const [activeCampaign, setActiveCampaign] = useState<any>(null);
    const [evaluation, setEvaluation] = useState<any>(null);
    const [savingStatus, setSavingStatus] = useState<string>("");

    // menaceId -> { probabilite, impact }
    const [selections, setSelections] = useState<Record<string, { probabilite: number; impact: number }>>({});

    const fetchData = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const [menaceRes, echRes, nivRes, campRes, grilleRes] = await Promise.all([
                fetch(`${apiUrl}/menace`),
                fetch(`${apiUrl}/echelle-probabilite`),
                fetch(`${apiUrl}/echelle-impact`),
                fetch(`${apiUrl}/campagne-evaluation`),
                fetch(`${apiUrl}/menace-echelle-probabilite`),
            ]);

            if (menaceRes.ok) setMenaces(await menaceRes.json());
            if (echRes.ok) {
                const data = await echRes.json();
                setEchelles(data.sort((a: EchelleProbabilite, b: EchelleProbabilite) => a.valeur - b.valeur));
            }
            if (nivRes.ok) {
                const data = await nivRes.json();
                setNiveauxImpact(data.sort((a: NiveauImpact, b: NiveauImpact) => a.valeur - b.valeur));
            }
            if (grilleRes.ok) setGrilleElements(await grilleRes.json());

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
                            const initial: Record<string, any> = {};
                            notes.forEach((n: any) => {
                                if (n.menaceId) {
                                    initial[n.menaceId] = { probabilite: n.probabilite || 0, impact: n.impact || 0 };
                                }
                            });
                            setSelections(initial);
                        }
                    }
                }
            }
        } catch (error) { console.error("Erreur:", error); } finally { setLoading(false); }
    };

    useEffect(() => { fetchData(); }, []);

    // When user selects an impact in a probability column, we know both values
    const handleCellSelect = async (menaceId: string, probValeur: number, impactValeur: number) => {
        if (!activeCampaign) { alert("Aucune campagne en cours."); return; }
        if (evaluation && evaluation.statut !== 'EN_COURS') return;

        setSelections(prev => ({ ...prev, [menaceId]: { probabilite: probValeur, impact: impactValeur } }));

        setSavingStatus("Enregistrement...");
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const res = await fetch(`${apiUrl}/evaluation-risque/save-note`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ actifId: assetId, campagneId: activeCampaign.id, menaceId, probabilite: probValeur, impact: impactValeur }),
            });
            if (res.ok) {
                const updatedEval = await res.json();
                if (!evaluation) setEvaluation(updatedEval);
                setSavingStatus("Enregistre");
                setTimeout(() => setSavingStatus(""), 2000);
            } else { setSavingStatus("Erreur"); }
        } catch (error) { console.error(error); setSavingStatus("Erreur"); }
    };

    const changeStatus = async (newStatus: string, actionMsg: string) => {
        if (!evaluation) return;
        if (confirm(actionMsg)) {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
                const res = await fetch(`${apiUrl}/evaluation-risque/${evaluation.id}`, {
                    method: 'PATCH', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ statut: newStatus }),
                });
                if (res.ok) { setEvaluation({ ...evaluation, statut: newStatus }); alert("Statut mis a jour !"); router.push(`/mes-actifs/${assetId}/risque`); }
                else { const err = await res.json(); alert(err.message || "Action impossible"); }
            } catch (e) { alert("Erreur serveur"); }
        }
    };

    const getCellContent = (menaceId: string, echelleId: string) => {
        return grilleElements.find(e => e.menace?.id === menaceId && e.echelleProbabilite?.id === echelleId);
    };

    const completedCount = Object.keys(selections).filter(k => selections[k].probabilite > 0 && selections[k].impact > 0).length;
    const isReadOnly = evaluation && evaluation.statut !== 'EN_COURS';

    const getCatColor = (m: Menace) => m.categorieMenace?.couleur || ({ "Cyberattaque": "bg-red-500", "Erreur humaine": "bg-amber-500", "Panne technique": "bg-blue-500", "Catastrophe naturelle": "bg-emerald-500", "Malveillance interne": "bg-purple-500" }[m.categorie] || "bg-slate-400");
    const getCatName = (m: Menace) => m.categorieMenace?.nom || m.categorie || "Autres";

    const menacesByCategorie = menaces.reduce((acc, m) => {
        const cat = getCatName(m);
        if (!acc[cat]) acc[cat] = { menaces: [], couleur: getCatColor(m) };
        acc[cat].menaces.push(m);
        return acc;
    }, {} as Record<string, { menaces: Menace[]; couleur: string }>);

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Evaluation des Risques</h2>
                        <Link href="/guide-risque" className="p-1.5 text-slate-400 hover:text-[#6b25f3] hover:bg-indigo-50 rounded-lg transition-colors" title="Guide des risques">
                            <HelpCircle size={20} />
                        </Link>
                    </div>
                    <p className="text-sm font-medium text-slate-500 mt-1">
                        {isReadOnly ? "Cette evaluation est en mode lecture seule."
                            : "Pour chaque menace, selectionnez l'impact dans la colonne de probabilite correspondante."}
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex flex-col items-end mr-2">
                        {savingStatus && <span className="text-xs font-black uppercase tracking-widest text-[#6b25f3] animate-pulse">{savingStatus}</span>}
                        <span className="text-xs font-bold text-slate-400">{completedCount} / {menaces.length} complete</span>
                    </div>

                    {(!evaluation || evaluation.statut === 'EN_COURS') && (
                        <button onClick={() => changeStatus('A_VALIDER', "Soumettre pour validation ?")}
                            disabled={completedCount < menaces.length}
                            className={`px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg active:scale-95 ${completedCount < menaces.length ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-[#6b25f3] hover:bg-[#5b1ce0] text-white shadow-purple-500/20'}`}>
                            <Check size={18} /> Soumettre pour validation
                        </button>
                    )}

                    {evaluation?.statut === 'A_VALIDER' && (
                        <>
                            <button onClick={() => changeStatus('EN_COURS', "Annuler la soumission et reprendre ?")}
                                className="bg-slate-400 hover:bg-slate-500 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg active:scale-95">
                                <Save size={18} /> Reprendre
                            </button>
                            <button onClick={() => changeStatus('VALIDEE', "Valider definitivement ?")}
                                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-green-500/20 active:scale-95">
                                <Check size={18} /> Valider
                            </button>
                        </>
                    )}

                    {evaluation?.statut === 'VALIDEE' && (
                        <button onClick={() => changeStatus('EN_COURS', "Rouvrir l'evaluation ?")}
                            className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20 active:scale-95">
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
                            <span className="text-xs font-black uppercase tracking-[0.15em] text-slate-400">Progression de l'evaluation</span>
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
                                <Check size={16} /> Pret pour soumission
                            </div>
                        ) : (
                            <div className="text-xs font-bold text-slate-400 italic">Selectionnez l'impact dans la colonne de probabilite pour chaque menace</div>
                        )}
                    </div>
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#6b25f3] to-[#9d66ff] transition-all duration-700 ease-out rounded-full shadow-[0_0_12px_rgba(107,37,243,0.3)]"
                            style={{ width: `${(completedCount / (menaces.length || 1)) * 100}%` }}></div>
                    </div>
                </div>
            )}

            {loading ? (
                <div className="flex justify-center p-12"><div className="text-slate-400 font-medium animate-pulse">Chargement de la grille d'evaluation...</div></div>
            ) : (
                Object.entries(menacesByCategorie).map(([catName, { menaces: catMenaces, couleur }]) => (
                    <div key={catName} className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden mb-8">
                        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full ${couleur}`}></div>
                            <h3 className="text-lg font-black uppercase tracking-wide text-slate-900">{catName}</h3>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50/50 border-b border-slate-100">
                                        <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider">#</th>
                                        <th className="py-4 px-6 text-xs font-extrabold text-slate-800 w-[15%]">Menace</th>
                                        <th className="py-4 px-6 text-xs font-extrabold text-slate-800 w-[20%]">Description / Objectif</th>
                                        {echelles.map((ech) => (
                                            <th key={ech.id} className="py-4 px-4 text-xs font-extrabold text-slate-800 whitespace-nowrap text-center">
                                                {ech.nom}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {catMenaces.map((menace, idx) => {
                                        const sel = selections[menace.id] || { probabilite: 0, impact: 0 };

                                        return (
                                            <tr key={menace.id} className="hover:bg-slate-50/30 transition-colors group">
                                                <td className="py-4 px-6 text-sm font-medium text-slate-400">{idx + 1}</td>
                                                <td className="py-4 px-6 text-sm font-medium text-slate-700 leading-snug">{menace.nom}</td>
                                                <td className="py-4 px-6 text-sm text-slate-500 leading-snug">{menace.description || "-"}</td>

                                                {echelles.map((ech) => {
                                                    const cellContent = getCellContent(menace.id, ech.id);
                                                    const isThisColumn = sel.probabilite === ech.valeur && sel.impact > 0;

                                                    return (
                                                        <td key={ech.id}
                                                            className={`py-3 px-3 transition-all duration-200 ${isThisColumn ? 'bg-indigo-50/60' : ''}`}>
                                                            <div className="min-h-[60px] flex flex-col items-center justify-center gap-1.5">
                                                                {cellContent?.description && (
                                                                    <span className={`text-[10px] font-medium leading-tight text-center ${isThisColumn ? 'text-indigo-800' : 'text-slate-400'}`}>
                                                                        {cellContent.description}
                                                                    </span>
                                                                )}
                                                                <select
                                                                    value={isThisColumn ? sel.impact : 0}
                                                                    onChange={(e) => {
                                                                        const impactVal = parseFloat(e.target.value);
                                                                        if (impactVal > 0) {
                                                                            handleCellSelect(menace.id, ech.valeur, impactVal);
                                                                        }
                                                                    }}
                                                                    disabled={!!isReadOnly}
                                                                    className={`w-full px-1.5 py-1.5 border rounded-lg text-[11px] font-bold focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all disabled:opacity-60 ${isThisColumn ? 'bg-indigo-100 border-indigo-300 text-indigo-800' : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'}`}>
                                                                    <option value={0}>-</option>
                                                                    {niveauxImpact.map(niv => (
                                                                        <option key={niv.id} value={niv.valeur}>{niv.nom}</option>
                                                                    ))}
                                                                </select>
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
                ))
            )}
        </div>
    );
}
