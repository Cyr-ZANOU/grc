"use client";

import { useState, useEffect } from "react";
import { Activity, HelpCircle, ArrowRight, CheckCircle2, Info, BarChart3 } from "lucide-react";

export default function GuideCriticitePage() {
    const [dimensions, setDimensions] = useState<any[]>([]);
    const [niveaux, setNiveaux] = useState<any[]>([]);
    const [qualifications, setQualifications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const [dimRes, nivRes, qualRes] = await Promise.all([
                    fetch(`${apiUrl}/criticite`),
                    fetch(`${apiUrl}/niveau-de-criticite`),
                    fetch(`${apiUrl}/qualification-criticite`),
                ]);
                if (dimRes.ok) setDimensions(await dimRes.json());
                if (nivRes.ok) setNiveaux((await nivRes.json()).sort((a: any, b: any) => a.valeur - b.valeur));
                if (qualRes.ok) setQualifications(await qualRes.json());
            } catch (e) { console.error(e); } finally { setLoading(false); }
        };
        fetchData();
    }, []);

    if (loading) return <div className="p-8 text-center text-slate-400 animate-pulse">Chargement...</div>;

    const seuils = [
        { min: 4.5, label: "Critique", color: "bg-red-500 text-white", desc: "L'actif est extremement sensible. Toute atteinte aurait des consequences majeures." },
        { min: 3.5, label: "Eleve", color: "bg-orange-400 text-white", desc: "L'actif est tres sensible. Une atteinte entrainerait des dommages importants." },
        { min: 2.5, label: "Significatif", color: "bg-amber-400 text-amber-900", desc: "L'actif presente une sensibilite notable. Impact modere sur l'organisation." },
        { min: 1.5, label: "Modere", color: "bg-blue-300 text-blue-900", desc: "Sensibilite limitee. Les consequences seraient gerees sans difficulte majeure." },
        { min: 0, label: "Faible", color: "bg-emerald-300 text-emerald-900", desc: "Actif peu sensible. Impact negligeable en cas d'atteinte." },
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 pb-10 max-w-5xl mx-auto">
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-[2rem] p-8 border border-amber-100">
                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-amber-500 rounded-2xl text-white"><Activity size={28} /></div>
                    <div>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Guide : Evaluation de la Criticite</h2>
                        <p className="text-sm font-medium text-slate-500 mt-1">Comprendre le processus d'evaluation DICT et le calcul des scores</p>
                    </div>
                </div>
            </div>

            {/* Concept */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2"><Info size={20} className="text-amber-500" /> Qu'est-ce que la Criticite ?</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    L'evaluation de la criticite permet de mesurer la <strong>sensibilite intrinseque</strong> d'un actif informationnel
                    selon 4 dimensions fondamentales de la securite de l'information, connues sous l'acronyme <strong>DICT</strong> :
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {dimensions.map((dim, i) => {
                        const colors = ["bg-green-50 border-green-200 text-green-700", "bg-blue-50 border-blue-200 text-blue-700", "bg-red-50 border-red-200 text-red-700", "bg-purple-50 border-purple-200 text-purple-700"];
                        return (
                            <div key={dim.id} className={`p-5 rounded-xl border ${colors[i % 4]}`}>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-lg font-black">{dim.nom?.charAt(0)}</span>
                                    <span className="font-black text-sm">{dim.nom}</span>
                                    {dim.coef !== 1 && <span className="text-xs font-bold opacity-60">coef. {dim.coef}</span>}
                                </div>
                                <p className="text-xs leading-relaxed opacity-80">
                                    {dim.nom?.toUpperCase().includes('DISPONIBILITE') && "Que se passe-t-il si l'actif devient indisponible ? Mesure l'impact d'une interruption de service."}
                                    {dim.nom?.toUpperCase().includes('INTEGRITE') && "Que se passe-t-il si les donnees sont alterees ? Mesure l'impact d'une corruption de donnees."}
                                    {dim.nom?.toUpperCase().includes('CONFIDENTIALITE') && "Que se passe-t-il si l'information fuit ? Mesure l'impact d'une divulgation non autorisee."}
                                    {dim.nom?.toUpperCase().includes('TRACABILITE') && "Peut-on retracer les actions ? Mesure la capacite a identifier qui a fait quoi et quand."}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Echelle */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2"><BarChart3 size={20} className="text-amber-500" /> Echelle de notation</h3>
                <p className="text-sm text-slate-600 mb-6">Chaque dimension est evaluee sur une echelle de <strong>{niveaux.length} niveaux</strong> :</p>
                <div className="space-y-3">
                    {niveaux.map(niv => (
                        <div key={niv.id} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50/50">
                            <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-black text-lg">{niv.valeur}</div>
                            <div>
                                <span className="font-black text-sm text-slate-800">{niv.nom}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Calcul */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2"><HelpCircle size={20} className="text-amber-500" /> Comment le score est-il calcule ?</h3>

                <div className="space-y-6">
                    <div className="p-5 bg-slate-50 rounded-xl">
                        <p className="text-sm font-bold text-slate-700 mb-3">1. Score par dimension</p>
                        <div className="bg-white p-4 rounded-lg border border-slate-200 text-center">
                            <code className="text-sm font-black text-[#6b25f3]">Score dimension = Moyenne des notes de la dimension</code>
                        </div>
                        <p className="text-xs text-slate-500 mt-2">Pour chaque dimension (D, I, C, T), on calcule la moyenne des notes attribuees aux qualifications de cette dimension.</p>
                    </div>

                    <div className="p-5 bg-slate-50 rounded-xl">
                        <p className="text-sm font-bold text-slate-700 mb-3">2. Score global</p>
                        <div className="bg-white p-4 rounded-lg border border-slate-200 text-center">
                            <code className="text-sm font-black text-[#6b25f3]">Score global = Somme(Score dimension x Coefficient) / Somme(Coefficients)</code>
                        </div>
                        <p className="text-xs text-slate-500 mt-2">Le score global est la moyenne ponderee des scores de chaque dimension par leur coefficient.</p>
                    </div>

                    <div className="p-5 bg-slate-50 rounded-xl">
                        <p className="text-sm font-bold text-slate-700 mb-3">3. Niveau de criticite</p>
                        <div className="space-y-2 mt-3">
                            {seuils.map((s, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <span className={`px-3 py-1 rounded-lg text-xs font-black ${s.color} min-w-[100px] text-center`}>{s.label}</span>
                                    <span className="text-xs font-bold text-slate-400">Score {s.min > 0 ? `>= ${s.min}` : `< 1.5`}</span>
                                    <span className="text-xs text-slate-500">{s.desc}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Workflow */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2"><CheckCircle2 size={20} className="text-amber-500" /> Workflow d'evaluation</h3>
                <div className="flex flex-wrap items-center gap-3">
                    {[
                        { label: "EN_COURS", desc: "L'evaluateur remplit la grille", color: "bg-blue-100 text-blue-700" },
                        { label: "A_VALIDER", desc: "Soumis pour validation", color: "bg-amber-100 text-amber-700" },
                        { label: "VALIDEE", desc: "Scores calcules et figes", color: "bg-emerald-100 text-emerald-700" },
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
                <p className="text-xs text-slate-500 mt-4">
                    Les scores ne sont calcules qu'a la validation finale. L'evaluateur peut reprendre l'evaluation a tout moment tant qu'elle n'est pas validee.
                </p>
            </div>

            {/* Qualifications */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4">Qualifications actuelles ({qualifications.length})</h3>
                <div className="space-y-2">
                    {dimensions.map(dim => {
                        const dimQuals = qualifications.filter((q: any) => q.criticite?.id === dim.id);
                        if (dimQuals.length === 0) return null;
                        return (
                            <div key={dim.id} className="p-4 rounded-xl bg-slate-50/50">
                                <span className="text-xs font-black text-slate-600 uppercase tracking-wider">{dim.nom} ({dimQuals.length} questions)</span>
                                <ul className="mt-2 space-y-1">
                                    {dimQuals.map((q: any) => (
                                        <li key={q.id} className="text-xs text-slate-500 pl-3 border-l-2 border-slate-200">{q.question}</li>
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
