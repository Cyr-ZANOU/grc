"use client";

import { useState, useEffect } from "react";
import { ShieldAlert, HelpCircle, ArrowRight, CheckCircle2, Info, BarChart3, Zap, Target } from "lucide-react";

export default function GuideRisquePage() {
    const [echelles, setEchelles] = useState<any[]>([]);
    const [impacts, setImpacts] = useState<any[]>([]);
    const [menaces, setMenaces] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const [echRes, impRes, menRes, catRes] = await Promise.all([
                    fetch(`${apiUrl}/echelle-probabilite`),
                    fetch(`${apiUrl}/echelle-impact`),
                    fetch(`${apiUrl}/menace`),
                    fetch(`${apiUrl}/categorie-menace`),
                ]);
                if (echRes.ok) setEchelles((await echRes.json()).sort((a: any, b: any) => a.valeur - b.valeur));
                if (impRes.ok) setImpacts((await impRes.json()).sort((a: any, b: any) => a.valeur - b.valeur));
                if (menRes.ok) setMenaces(await menRes.json());
                if (catRes.ok) setCategories(await catRes.json());
            } catch (e) { console.error(e); } finally { setLoading(false); }
        };
        fetchData();
    }, []);

    if (loading) return <div className="p-8 text-center text-slate-400 animate-pulse">Chargement...</div>;

    const seuils = [
        { min: 20, label: "Critique", color: "bg-red-500 text-white", desc: "Risque inacceptable. Action immediate requise. Escalade a la direction." },
        { min: 12, label: "Eleve", color: "bg-orange-400 text-white", desc: "Risque important. Plan de traitement prioritaire a mettre en oeuvre." },
        { min: 6, label: "Modere", color: "bg-amber-400 text-amber-900", desc: "Risque acceptable sous conditions. Surveillance et mesures preventives." },
        { min: 0, label: "Faible", color: "bg-emerald-300 text-emerald-900", desc: "Risque acceptable. Surveillance standard suffisante." },
    ];

    const traitements = [
        { type: "ACCEPTER", desc: "Accepter le risque tel quel (si le cout de traitement depasse l'impact)", color: "bg-blue-100 text-blue-700" },
        { type: "ATTENUER", desc: "Reduire la probabilite ou l'impact par des mesures de securite", color: "bg-emerald-100 text-emerald-700" },
        { type: "TRANSFERER", desc: "Transferer le risque a un tiers (assurance, sous-traitance)", color: "bg-amber-100 text-amber-700" },
        { type: "EVITER", desc: "Eliminer l'activite ou l'actif qui genere le risque", color: "bg-red-100 text-red-700" },
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 pb-10 max-w-5xl mx-auto">
            {/* Header */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-[2rem] p-8 border border-red-100">
                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-red-500 rounded-2xl text-white"><ShieldAlert size={28} /></div>
                    <div>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Guide : Evaluation des Risques</h2>
                        <p className="text-sm font-medium text-slate-500 mt-1">Comprendre l'analyse de risque Probabilite x Impact et les plans de traitement</p>
                    </div>
                </div>
            </div>

            {/* Concept */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2"><Info size={20} className="text-red-500" /> Qu'est-ce que l'evaluation des risques ?</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    L'evaluation des risques mesure le <strong>niveau de danger</strong> que represente chaque menace pour un actif informationnel.
                    Elle se base sur deux axes :
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl bg-indigo-50 border border-indigo-200">
                        <div className="flex items-center gap-2 mb-2">
                            <BarChart3 size={18} className="text-indigo-600" />
                            <span className="font-black text-sm text-indigo-700">Probabilite</span>
                        </div>
                        <p className="text-xs text-indigo-600 leading-relaxed">Quelle est la chance que cette menace se realise ? Basee sur l'historique, le contexte et les vulnerabilites connues.</p>
                    </div>
                    <div className="p-5 rounded-xl bg-amber-50 border border-amber-200">
                        <div className="flex items-center gap-2 mb-2">
                            <Target size={18} className="text-amber-600" />
                            <span className="font-black text-sm text-amber-700">Impact</span>
                        </div>
                        <p className="text-xs text-amber-600 leading-relaxed">Quelles seraient les consequences si cette menace se realise ? Evalue les dommages operationnels, financiers et reputationnels.</p>
                    </div>
                </div>
            </div>

            {/* Echelles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <h3 className="text-sm font-black text-slate-900 mb-4 flex items-center gap-2"><BarChart3 size={16} className="text-indigo-500" /> Echelle de Probabilite ({echelles.length} niveaux)</h3>
                    <div className="space-y-2">
                        {echelles.map(ech => (
                            <div key={ech.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/50">
                                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-black text-sm">{ech.valeur}</div>
                                <div className="flex-1">
                                    <span className="font-bold text-sm text-slate-800">{ech.nom}</span>
                                    {ech.description && <p className="text-[10px] text-slate-400 mt-0.5">{ech.description}</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <h3 className="text-sm font-black text-slate-900 mb-4 flex items-center gap-2"><Target size={16} className="text-amber-500" /> Echelle d'Impact ({impacts.length} niveaux)</h3>
                    <div className="space-y-2">
                        {impacts.map(imp => (
                            <div key={imp.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/50">
                                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-black text-sm">{imp.valeur}</div>
                                <div className="flex-1">
                                    <span className="font-bold text-sm text-slate-800">{imp.nom}</span>
                                    {imp.description && <p className="text-[10px] text-slate-400 mt-0.5">{imp.description}</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Calcul */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2"><HelpCircle size={20} className="text-red-500" /> Comment le score est-il calcule ?</h3>

                <div className="space-y-6">
                    <div className="p-5 bg-slate-50 rounded-xl">
                        <p className="text-sm font-bold text-slate-700 mb-3">1. Score par menace</p>
                        <div className="bg-white p-4 rounded-lg border border-slate-200 text-center">
                            <code className="text-sm font-black text-[#6b25f3]">Score = Probabilite x Impact</code>
                        </div>
                        <p className="text-xs text-slate-500 mt-2">
                            Pour chaque menace, l'evaluateur selectionne l'impact dans la colonne de probabilite correspondante.
                            Le score est le produit des deux valeurs (de 1 a 25).
                        </p>
                    </div>

                    <div className="p-5 bg-slate-50 rounded-xl">
                        <p className="text-sm font-bold text-slate-700 mb-3">2. Matrice de risque (exemple)</p>
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-center">
                                <thead>
                                    <tr>
                                        <th className="p-2 text-[10px] font-bold text-slate-400">Prob \ Impact</th>
                                        {impacts.map(imp => <th key={imp.id} className="p-2 text-[10px] font-bold text-slate-700">{imp.nom} ({imp.valeur})</th>)}
                                    </tr>
                                </thead>
                                <tbody>
                                    {[...echelles].reverse().map(ech => (
                                        <tr key={ech.id}>
                                            <td className="p-2 text-[10px] font-bold text-slate-700">{ech.nom} ({ech.valeur})</td>
                                            {impacts.map(imp => {
                                                const score = ech.valeur * imp.valeur;
                                                const bg = score >= 20 ? 'bg-red-500 text-white' : score >= 12 ? 'bg-orange-400 text-white' : score >= 6 ? 'bg-amber-300 text-amber-900' : 'bg-emerald-200 text-emerald-800';
                                                return <td key={imp.id} className="p-1"><div className={`${bg} rounded-lg py-1.5 text-xs font-black`}>{score}</div></td>;
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="p-5 bg-slate-50 rounded-xl">
                        <p className="text-sm font-bold text-slate-700 mb-3">3. Niveaux de risque</p>
                        <div className="space-y-2">
                            {seuils.map((s, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <span className={`px-3 py-1 rounded-lg text-xs font-black ${s.color} min-w-[90px] text-center`}>{s.label}</span>
                                    <span className="text-xs font-bold text-slate-400 min-w-[80px]">Score {s.min > 0 ? `>= ${s.min}` : `< 6`}</span>
                                    <span className="text-xs text-slate-500">{s.desc}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="p-5 bg-slate-50 rounded-xl">
                        <p className="text-sm font-bold text-slate-700 mb-3">4. Score global de l'actif</p>
                        <div className="bg-white p-4 rounded-lg border border-slate-200 text-center">
                            <code className="text-sm font-black text-[#6b25f3]">Score global = Moyenne des scores de toutes les menaces</code>
                        </div>
                    </div>
                </div>
            </div>

            {/* Plans de traitement */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2"><Zap size={20} className="text-red-500" /> Plans de traitement</h3>
                <p className="text-sm text-slate-600 mb-4">Pour chaque risque identifie, 4 strategies de traitement sont possibles :</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {traitements.map((t, i) => (
                        <div key={i} className={`p-4 rounded-xl ${t.color}`}>
                            <span className="font-black text-sm block mb-1">{t.type}</span>
                            <span className="text-xs leading-relaxed">{t.desc}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Workflow */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2"><CheckCircle2 size={20} className="text-red-500" /> Workflow d'evaluation</h3>
                <div className="flex flex-wrap items-center gap-3">
                    {[
                        { label: "EN_COURS", desc: "Selection probabilite x impact par menace", color: "bg-blue-100 text-blue-700" },
                        { label: "A_VALIDER", desc: "Soumis pour validation", color: "bg-amber-100 text-amber-700" },
                        { label: "VALIDEE", desc: "Scores calcules et distribution figee", color: "bg-emerald-100 text-emerald-700" },
                    ].map((step, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className={`px-4 py-3 rounded-xl ${step.color}`}>
                                <span className="text-xs font-black block">{step.label}</span>
                                <span className="text-[10px] font-medium">{step.desc}</span>
                            </div>
                            {i < 2 && <ArrowRight size={16} className="text-slate-300" />}
                        </div>
                    ))}
                </div>
            </div>

            {/* Catalogue menaces */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4">Catalogue des menaces ({menaces.length})</h3>
                <div className="space-y-2">
                    {categories.map((cat: any) => {
                        const catMenaces = menaces.filter((m: any) => m.categorieMenace?.id === cat.id || m.categorie === cat.nom);
                        if (catMenaces.length === 0) return null;
                        return (
                            <div key={cat.id} className="p-4 rounded-xl bg-slate-50/50">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className={`w-3 h-3 rounded-full ${cat.couleur || 'bg-slate-400'}`}></div>
                                    <span className="text-xs font-black text-slate-600 uppercase tracking-wider">{cat.nom} ({catMenaces.length})</span>
                                </div>
                                <ul className="space-y-1">
                                    {catMenaces.map((m: any) => (
                                        <li key={m.id} className="text-xs text-slate-500 pl-3 border-l-2 border-slate-200">
                                            <strong>{m.nom}</strong> {m.description && `- ${m.description}`}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
