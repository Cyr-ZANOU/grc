"use client";

import { useState, useEffect } from "react";
import { ClipboardCheck, HelpCircle, ArrowRight, CheckCircle2, Info, BarChart3, Wrench } from "lucide-react";

export default function GuideConformitePage() {
    const [standards, setStandards] = useState<any[]>([]);
    const [mesures, setMesures] = useState<any[]>([]);
    const [niveaux, setNiveaux] = useState<any[]>([]);
    const [qualifications, setQualifications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const [stdRes, mesRes, nivRes, qualRes] = await Promise.all([
                    fetch(`${apiUrl}/conformite`),
                    fetch(`${apiUrl}/mesure-de-conformite`),
                    fetch(`${apiUrl}/niveau-conformite`),
                    fetch(`${apiUrl}/qualification-conformite`),
                ]);
                if (stdRes.ok) setStandards(await stdRes.json());
                if (mesRes.ok) setMesures(await mesRes.json());
                if (nivRes.ok) setNiveaux((await nivRes.json()).sort((a: any, b: any) => a.valeur - b.valeur));
                if (qualRes.ok) setQualifications(await qualRes.json());
            } catch (e) { console.error(e); } finally { setLoading(false); }
        };
        fetchData();
    }, []);

    if (loading) return <div className="p-8 text-center text-slate-400 animate-pulse">Chargement...</div>;

    const seuils = [
        { label: "Conforme Avance", color: "bg-emerald-500 text-white", desc: "L'actif depasse les exigences. Processus d'amelioration continue en place." },
        { label: "Conforme", color: "bg-blue-500 text-white", desc: "L'actif respecte les exigences du referentiel. Aucune non-conformite." },
        { label: "Partiellement Conforme", color: "bg-amber-400 text-amber-900", desc: "Certaines exigences ne sont pas pleinement satisfaites. Actions correctives necessaires." },
        { label: "Non Conforme", color: "bg-red-500 text-white", desc: "L'actif ne respecte pas les exigences. Plan de mise en conformite obligatoire." },
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 pb-10 max-w-5xl mx-auto">
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-[2rem] p-8 border border-emerald-100">
                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-emerald-500 rounded-2xl text-white"><ClipboardCheck size={28} /></div>
                    <div>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Guide : Evaluation de la Conformite</h2>
                        <p className="text-sm font-medium text-slate-500 mt-1">Comprendre l'evaluation de conformite, le taux et le processus de mise en conformite</p>
                    </div>
                </div>
            </div>

            {/* Concept */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2"><Info size={20} className="text-emerald-500" /> Qu'est-ce que l'evaluation de conformite ?</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    L'evaluation de conformite verifie si un actif informationnel respecte les exigences d'un <strong>referentiel reglementaire</strong>
                    (loi, norme, politique interne). L'evaluation porte sur des <strong>mesures de conformite</strong>, chacune declinee en <strong>qualifications</strong> (questions).
                </p>
                <div className="p-5 bg-emerald-50 rounded-xl border border-emerald-100">
                    <span className="text-xs font-black text-emerald-700 uppercase tracking-wider">Structure du referentiel</span>
                    <div className="mt-3 flex items-center gap-2 flex-wrap text-xs">
                        <span className="px-3 py-1.5 bg-emerald-200 text-emerald-800 rounded-lg font-bold">Standard</span>
                        <ArrowRight size={14} className="text-emerald-400" />
                        <span className="px-3 py-1.5 bg-emerald-200 text-emerald-800 rounded-lg font-bold">Mesures</span>
                        <ArrowRight size={14} className="text-emerald-400" />
                        <span className="px-3 py-1.5 bg-emerald-200 text-emerald-800 rounded-lg font-bold">Qualifications (questions)</span>
                        <ArrowRight size={14} className="text-emerald-400" />
                        <span className="px-3 py-1.5 bg-emerald-200 text-emerald-800 rounded-lg font-bold">Niveaux de reponse</span>
                    </div>
                </div>
            </div>

            {/* Echelle */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2"><BarChart3 size={20} className="text-emerald-500" /> Echelle de notation</h3>
                <p className="text-sm text-slate-600 mb-6">Chaque qualification est evaluee sur une echelle de <strong>{niveaux.length} niveaux</strong> :</p>
                <div className="space-y-3">
                    {niveaux.map(niv => (
                        <div key={niv.id} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50/50">
                            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black text-lg">{niv.valeur}</div>
                            <span className="font-black text-sm text-slate-800">{niv.nom}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Calcul */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2"><HelpCircle size={20} className="text-emerald-500" /> Comment les scores sont-ils calcules ?</h3>

                <div className="space-y-6">
                    <div className="p-5 bg-slate-50 rounded-xl">
                        <p className="text-sm font-bold text-slate-700 mb-3">1. Score par mesure</p>
                        <div className="bg-white p-4 rounded-lg border border-slate-200 text-center">
                            <code className="text-sm font-black text-[#6b25f3]">Score mesure = Moyenne des notes des qualifications de la mesure</code>
                        </div>
                    </div>

                    <div className="p-5 bg-slate-50 rounded-xl">
                        <p className="text-sm font-bold text-slate-700 mb-3">2. Score global</p>
                        <div className="bg-white p-4 rounded-lg border border-slate-200 text-center">
                            <code className="text-sm font-black text-[#6b25f3]">Score global = Moyenne de tous les scores de mesures</code>
                        </div>
                    </div>

                    <div className="p-5 bg-slate-50 rounded-xl">
                        <p className="text-sm font-bold text-slate-700 mb-3">3. Taux de conformite</p>
                        <div className="bg-white p-4 rounded-lg border border-slate-200 text-center">
                            <code className="text-sm font-black text-[#6b25f3]">Taux = (Score global / Score maximum possible) x 100</code>
                        </div>
                        <p className="text-xs text-slate-500 mt-2">Le taux est exprime en pourcentage. Score max = valeur du niveau le plus eleve ({niveaux.length > 0 ? niveaux[niveaux.length - 1]?.valeur : 'N/A'}).</p>
                    </div>

                    <div className="p-5 bg-slate-50 rounded-xl">
                        <p className="text-sm font-bold text-slate-700 mb-3">4. Non-conformites</p>
                        <div className="bg-white p-4 rounded-lg border border-slate-200 text-center">
                            <code className="text-sm font-black text-[#6b25f3]">Non-conformites = Nombre de mesures avec score en dessous du seuil</code>
                        </div>
                    </div>

                    <div className="p-5 bg-slate-50 rounded-xl">
                        <p className="text-sm font-bold text-slate-700 mb-3">5. Niveau de conformite</p>
                        <div className="space-y-2 mt-3">
                            {seuils.map((s, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <span className={`px-3 py-1 rounded-lg text-xs font-black ${s.color} min-w-[150px] text-center`}>{s.label}</span>
                                    <span className="text-xs text-slate-500">{s.desc}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Mise en conformite */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2"><Wrench size={20} className="text-emerald-500" /> Mise en conformite</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    Lorsqu'un actif est juge non conforme ou partiellement conforme, un <strong>plan de mise en conformite</strong> est cree.
                    Ce plan contient des <strong>etapes</strong> (actions a mener), chacune avec :
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
                        <span className="font-black text-sm text-blue-700 block mb-1">Date cible</span>
                        <span className="text-xs text-blue-600">Echeance prevue pour completer l'action</span>
                    </div>
                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
                        <span className="font-black text-sm text-amber-700 block mb-1">Preuve / Evidence</span>
                        <span className="text-xs text-amber-600">Document ou capture prouvant la realisation</span>
                    </div>
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                        <span className="font-black text-sm text-emerald-700 block mb-1">Validation</span>
                        <span className="text-xs text-emerald-600">Verification par un responsable avant cloture</span>
                    </div>
                </div>
            </div>

            {/* Workflow */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2"><CheckCircle2 size={20} className="text-emerald-500" /> Workflow d'evaluation</h3>
                <div className="flex flex-wrap items-center gap-3">
                    {[
                        { label: "EN_COURS", desc: "L'evaluateur note chaque qualification", color: "bg-blue-100 text-blue-700" },
                        { label: "A_VALIDER", desc: "Soumis pour validation", color: "bg-amber-100 text-amber-700" },
                        { label: "VALIDEE", desc: "Taux et niveau calcules", color: "bg-emerald-100 text-emerald-700" },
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

            {/* Standards et mesures */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-slate-900 mb-4">Referentiels configures</h3>
                <div className="space-y-4">
                    {standards.map((std: any) => {
                        const stdMesures = mesures.filter((m: any) => m.conformite?.id === std.id || m.conformiteId === std.id);
                        return (
                            <div key={std.id} className="p-5 rounded-xl bg-slate-50/50 border border-slate-100">
                                <div className="flex items-center gap-2 mb-3">
                                    <ClipboardCheck size={16} className="text-emerald-500" />
                                    <span className="font-black text-sm text-slate-800">{std.name || std.nom}</span>
                                    <span className="text-xs text-slate-400 font-bold">({std.code})</span>
                                </div>
                                {stdMesures.length > 0 ? (
                                    <div className="space-y-2 ml-4">
                                        {stdMesures.map((m: any) => {
                                            const mQuals = qualifications.filter((q: any) => q.mesureDeConformite?.id === m.id || q.mesureDeConformiteId === m.id);
                                            return (
                                                <div key={m.id} className="border-l-2 border-emerald-200 pl-3">
                                                    <span className="text-xs font-bold text-slate-700">{m.name || m.nom}</span>
                                                    <span className="text-xs text-slate-400 ml-2">({mQuals.length} qualifications)</span>
                                                    {m.description && <p className="text-[10px] text-slate-400 mt-0.5">{m.description}</p>}
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <p className="text-xs text-slate-400 ml-4">Aucune mesure configuree</p>
                                )}
                            </div>
                        );
                    })}
                    {standards.length === 0 && <p className="text-sm text-slate-400 text-center py-4">Aucun referentiel configure</p>}
                </div>
            </div>
        </div>
    );
}
