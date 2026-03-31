"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
    ClipboardCheck,
    Target,
    History,
    ArrowUpRight,
    TrendingUp,
    PlayCircle,
    BarChart3,
    AlertTriangle,
    ShieldCheck,
    CheckCircle2,
    Wrench
} from "lucide-react";

export default function AssetConformitePage({ params }: { params: Promise<{ assetId: string }> }) {
    const { assetId } = React.use(params);
    const [loading, setLoading] = useState(true);
    const [evaluations, setEvaluations] = useState<any[]>([]);
    const [activeCampaign, setActiveCampaign] = useState<any>(null);
    const [validatedEval, setValidatedEval] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
                // Fetch active campaign
                const campRes = await fetch(`${apiUrl}/campagne-evaluation`);
                if (campRes.ok) {
                    const camps = await campRes.json();
                    const encours = camps.find((c: any) => c.statut === 'EN_COURS');
                    setActiveCampaign(encours || null);
                }

                // Fetch evaluations
                const res = await fetch(`${apiUrl}/evaluation-conformite/actif/${assetId}`);
                if (res.ok) {
                    const data = await res.json();
                    if (Array.isArray(data)) {
                        const mapped = data.map((item: any) => ({
                            id: item.id,
                            campagneId: item.campagneId,
                            date: item.dateEvaluation ? new Date(item.dateEvaluation).toLocaleDateString() : "-",
                            campagne: item.campagne?.nom || (item.ordre ? `Audit #${item.ordre}` : "Audit"),
                            progression: item.progression || 0,
                            status: item.statut || "EN_COURS",
                            scoreGlobal: item.scoreGlobal,
                            tauxConformite: item.tauxConformite,
                            niveauConformite: item.niveauConformite,
                            nonConformites: item.nonConformites,
                            scoresMesures: item.scoresMesures || [],
                        }));
                        setEvaluations(mapped);
                        const lastValidated = mapped.find((e: any) => e.status === 'VALIDEE');
                        if (lastValidated) setValidatedEval(lastValidated);
                    }
                }
            } catch (error) {
                console.error("Erreur chargement historique conformité:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [assetId]);

    if (loading) return <div className="p-8 text-center text-slate-400 font-medium animate-pulse italic text-sm uppercase tracking-widest">Initialisation de la conformité...</div>;

    const getConformiteStyle = (taux: number | null | undefined) => {
        if (taux === null || taux === undefined) return { color: "text-slate-500", bg: "bg-slate-100", label: "-" };
        if (taux >= 85) return { color: "text-emerald-600", bg: "bg-emerald-50", label: "Conforme Avancé" };
        if (taux >= 65) return { color: "text-blue-600", bg: "bg-blue-50", label: "Conforme" };
        if (taux >= 40) return { color: "text-amber-600", bg: "bg-amber-50", label: "Partiellement Conforme" };
        return { color: "text-red-600", bg: "bg-red-50", label: "Non Conforme" };
    };

    const globalStyle = getConformiteStyle(validatedEval?.tauxConformite);

    const summaryCards = [
        {
            label: "Taux de Conformité",
            val: validatedEval ? `${Math.round(validatedEval.tauxConformite)}%` : "-",
            color: globalStyle.color,
            bg: globalStyle.bg,
            icon: ClipboardCheck,
        },
        {
            label: "Score Global",
            val: validatedEval?.scoreGlobal != null ? `${validatedEval.scoreGlobal}` : "-",
            color: "text-indigo-600",
            bg: "bg-indigo-50",
            icon: Target,
        },
        {
            label: "Non-Conformités",
            val: validatedEval?.nonConformites != null ? `${validatedEval.nonConformites}` : "-",
            color: validatedEval?.nonConformites > 0 ? "text-rose-600" : "text-emerald-600",
            bg: validatedEval?.nonConformites > 0 ? "bg-rose-50" : "bg-emerald-50",
            icon: AlertTriangle,
        },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10 px-1">
            {/* Contextual Action Bar */}
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-100/50">
                        <TrendingUp className="text-emerald-600" size={20} />
                    </div>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Analyse de Conformité</h3>
                </div>
                <div className="flex items-center gap-3">
                    {validatedEval && validatedEval.tauxConformite != null && validatedEval.tauxConformite < 65 && (
                        <Link href={`/mes-actifs/${assetId}/conformite/mise-en-conformite`} className="flex items-center gap-2.5 px-6 py-3 bg-rose-500 hover:bg-rose-600 text-white font-extrabold rounded-2xl transition-all shadow-xl shadow-rose-500/20 active:scale-95 text-sm group">
                            <Wrench size={18} className="group-hover:scale-110 transition-transform" />
                            Mise en conformité
                        </Link>
                    )}
                    {activeCampaign && (() => {
                        const evalActive = evaluations.find(e => e.campagneId === activeCampaign.id);
                        let btnText = "Nouvelle Évaluation";
                        if (evalActive) {
                            if (evalActive.status === 'EN_COURS') btnText = "Reprendre l'évaluation";
                            else if (evalActive.status === 'A_VALIDER') btnText = "Consulter / Valider";
                            else if (evalActive.status === 'VALIDEE') btnText = "Voir les résultats";
                        }
                        return (
                            <Link href={`/mes-actifs/${assetId}/conformite/evaluer`} className="flex items-center gap-2.5 px-6 py-3 bg-[#6b25f3] hover:bg-[#5b1ce0] text-white font-extrabold rounded-2xl transition-all shadow-xl shadow-purple-500/20 active:scale-95 text-sm group">
                                <PlayCircle size={18} className="group-hover:scale-110 transition-transform" />
                                {btnText}
                            </Link>
                        )
                    })()}
                </div>
            </div>

            {/* Score Global Banner */}
            {validatedEval && (
                <div className={`p-6 rounded-[2rem] border ${globalStyle.bg} border-slate-100 flex items-center justify-between`}>
                    <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-2xl ${globalStyle.bg} ${globalStyle.color} shadow-sm border border-white flex items-center justify-center`}>
                            <BarChart3 size={28} />
                        </div>
                        <div>
                            <h5 className="text-slate-400 font-extrabold text-xs uppercase tracking-widest mb-1">Niveau de Conformité</h5>
                            <span className={`text-3xl font-black tracking-tighter ${globalStyle.color}`}>
                                {Math.round(validatedEval.tauxConformite)}%
                            </span>
                        </div>
                    </div>
                    <span className={`px-5 py-2.5 rounded-2xl text-sm font-black uppercase tracking-widest ${globalStyle.bg} ${globalStyle.color} border`}>
                        {validatedEval.niveauConformite}
                    </span>
                </div>
            )}

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {summaryCards.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                        <div key={idx} className="p-6 rounded-[2rem] bg-white border border-slate-50 hover:bg-slate-50/50 transition-all group overflow-hidden relative cursor-pointer min-h-[140px]">
                            <Icon className={`absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.1] transition-opacity duration-700 ${item.color}`} size={120} />
                            <div className="relative z-10 flex flex-col justify-between h-full">
                                <div className={`w-12 h-12 rounded-2xl ${item.bg} ${item.color} shadow-sm border border-white flex items-center justify-center mb-4`}>
                                    <Icon size={24} />
                                </div>
                                <div>
                                    <h5 className="text-slate-400 font-extrabold text-xs uppercase tracking-widest mb-1">{item.label}</h5>
                                    <span className={`text-2xl font-black tracking-tighter ${item.color}`}>{item.val}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Scores par Mesure */}
            {validatedEval?.scoresMesures?.length > 0 && (
                <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 overflow-hidden">
                    <div className="flex justify-between items-center mb-8">
                        <h4 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-3">
                            <ShieldCheck className="text-[#6b25f3]" size={20} />
                            Scores par Mesure de Conformité
                        </h4>
                    </div>
                    <div className="space-y-4">
                        {validatedEval.scoresMesures.map((mesure: any, idx: number) => {
                            const mesureStyle = getConformiteStyle(mesure.score != null ? (mesure.score / 5) * 100 : null);
                            const pct = mesure.score != null ? Math.round((mesure.score / 5) * 100) : 0;
                            return (
                                <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50/50 transition-all">
                                    <div className={`w-10 h-10 rounded-xl ${mesureStyle.bg} ${mesureStyle.color} flex items-center justify-center flex-shrink-0`}>
                                        <CheckCircle2 size={20} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm font-bold text-slate-700 truncate">{mesure.mesureNom}</span>
                                            <span className={`text-sm font-black ${mesureStyle.color} ml-3 flex-shrink-0`}>{mesure.score != null ? mesure.score.toFixed(1) : '-'}</span>
                                        </div>
                                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all duration-700 ${mesureStyle.color.replace('text-', 'bg-')}`}
                                                style={{ width: `${pct}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 gap-8">
                {/* Historical Table */}
                <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 overflow-hidden min-h-[400px]">
                    <div className="flex justify-between items-center mb-8">
                        <h4 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-3">
                            <History className="text-[#6b25f3]" size={20} />
                            Historique des évaluations
                        </h4>
                        <span className="text-xs font-black text-slate-300 uppercase tracking-widest italic">Activité récente</span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-slate-50 text-xs font-black text-slate-400 uppercase tracking-widest">
                                    <th className="text-left pb-4 px-2">Date / Campagne</th>
                                    <th className="text-left pb-4 whitespace-nowrap">Progression d'évaluation</th>
                                    <th className="text-left pb-4">Niveau Conformité</th>
                                    <th className="text-left pb-4">Statut</th>
                                    <th className="text-right pb-4 px-2">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50/50">
                                {evaluations.length > 0 ? (
                                    evaluations.map((evalItem) => {
                                        const rowStyle = getConformiteStyle(evalItem.tauxConformite);
                                        const hasScore = evalItem.niveauConformite && evalItem.tauxConformite != null;
                                        return (
                                            <tr key={evalItem.id} className="group hover:bg-slate-50/50 transition-colors">
                                                <td className="py-5 px-2">
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-black text-slate-800">{evalItem.date}</span>
                                                        <span className="text-xs font-bold text-slate-400">{evalItem.campagne}</span>
                                                    </div>
                                                </td>
                                                <td className="py-5">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                            <div
                                                                className="h-full bg-emerald-500 rounded-full"
                                                                style={{ width: `${evalItem.progression}%` }}
                                                            ></div>
                                                        </div>
                                                        <span className="text-xs font-black text-emerald-600">
                                                            {evalItem.progression}%
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="py-5">
                                                    <div className="flex items-center gap-2">
                                                        <div className={`w-1.5 h-1.5 rounded-full ${hasScore ? rowStyle.color.replace('text-', 'bg-') : 'bg-slate-300'}`}></div>
                                                        <span className={`text-xs font-black uppercase tracking-tight ${hasScore ? rowStyle.color : 'text-slate-400'}`}>
                                                            {hasScore ? `${Math.round(evalItem.tauxConformite)}% - ${evalItem.niveauConformite}` : 'À calculer'}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="py-5">
                                                    <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-xs font-black uppercase tracking-widest border border-slate-200">
                                                        {evalItem.status}
                                                    </span>
                                                </td>
                                                <td className="py-5 text-right px-2">
                                                    <button className="p-2.5 rounded-xl text-slate-300 hover:text-[#6b25f3] hover:bg-indigo-50 transition-all">
                                                        <ArrowUpRight size={18} />
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="py-16 text-center">
                                            <div className="flex flex-col items-center justify-center">
                                                <Target className="text-indigo-300 mb-3" size={32} />
                                                <p className="text-slate-500 text-sm mb-4">Aucun enregistrement de conformité trouvé.</p>
                                                {activeCampaign ? (
                                                    <Link href={`/mes-actifs/${assetId}/conformite/evaluer`} className="flex items-center gap-2 px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-[#6b25f3] font-bold rounded-xl transition-all text-xs uppercase tracking-widest">
                                                        <PlayCircle size={16} />
                                                        Lancer l'audit
                                                    </Link>
                                                ) : (
                                                    <span className="text-xs text-amber-600 font-medium bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100">Aucune campagne en cours</span>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
