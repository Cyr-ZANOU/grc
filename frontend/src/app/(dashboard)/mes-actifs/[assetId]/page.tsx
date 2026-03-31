"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
    TrendingUp, ShieldAlert, BarChart3, RefreshCw, History, ArrowUpRight,
    PlayCircle, Target, ClipboardCheck, Sword, AlertOctagon, AlertTriangle,
    Zap, CheckCircle2
} from "lucide-react";

export default function AssetDashboardPage({ params }: { params: Promise<{ assetId: string }> }) {
    const { assetId } = React.use(params);
    const [loading, setLoading] = useState(true);
    const [asset, setAsset] = useState<any>(null);
    const [evalsCriticite, setEvalsCriticite] = useState<any[]>([]);
    const [evalsConformite, setEvalsConformite] = useState<any[]>([]);
    const [evalsRisque, setEvalsRisque] = useState<any[]>([]);
    const [incidents, setIncidents] = useState<any[]>([]);
    const [lastCriticite, setLastCriticite] = useState<any>(null);
    const [lastConformite, setLastConformite] = useState<any>(null);
    const [lastRisque, setLastRisque] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";

                const [assetRes, critRes, confRes, risqueRes, incRes] = await Promise.all([
                    fetch(`${apiUrl}/actif-informationnel/${assetId}`),
                    fetch(`${apiUrl}/evaluation-criticite/actif/${assetId}`),
                    fetch(`${apiUrl}/evaluation-conformite/actif/${assetId}`),
                    fetch(`${apiUrl}/evaluation-risque/actif/${assetId}`),
                    fetch(`${apiUrl}/incident/actif/${assetId}`),
                ]);

                if (assetRes.ok) setAsset(await assetRes.json());

                if (critRes.ok) {
                    const data = await critRes.json();
                    if (Array.isArray(data)) {
                        const mapped = data.map((item: any) => ({
                            id: item.id, date: item.dateEvaluation ? new Date(item.dateEvaluation).toLocaleDateString() : "-",
                            campagne: item.campagne?.nom || "Evaluation", scoreGlobal: item.scoreGlobal,
                            niveauRisque: item.niveauRisque, progression: item.progression || 0, status: item.statut || "EN_COURS",
                        }));
                        setEvalsCriticite(mapped);
                        const validated = mapped.find((e: any) => e.status === 'VALIDEE');
                        if (validated) setLastCriticite(validated);
                    }
                }

                if (confRes.ok) {
                    const data = await confRes.json();
                    if (Array.isArray(data)) {
                        const mapped = data.map((item: any) => ({
                            id: item.id, date: item.dateEvaluation ? new Date(item.dateEvaluation).toLocaleDateString() : "-",
                            campagne: item.campagne?.nom || "Audit", tauxConformite: item.tauxConformite,
                            niveauConformite: item.niveauConformite, nonConformites: item.nonConformites,
                            progression: item.progression || 0, status: item.statut || "EN_COURS",
                        }));
                        setEvalsConformite(mapped);
                        const validated = mapped.find((e: any) => e.status === 'VALIDEE');
                        if (validated) setLastConformite(validated);
                    }
                }

                if (risqueRes.ok) {
                    const data = await risqueRes.json();
                    if (Array.isArray(data)) {
                        const mapped = data.map((item: any) => ({
                            id: item.id, date: item.dateEvaluation ? new Date(item.dateEvaluation).toLocaleDateString() : "-",
                            campagne: item.campagne?.nom || "Evaluation", scoreGlobal: item.scoreGlobal,
                            niveauRisque: item.niveauRisque, progression: item.progression || 0, status: item.statut || "EN_COURS",
                            nombreRisquesCritiques: item.nombreRisquesCritiques || 0, nombreRisquesEleves: item.nombreRisquesEleves || 0,
                            nombreRisquesModeres: item.nombreRisquesModeres || 0, nombreRisquesFaibles: item.nombreRisquesFaibles || 0,
                        }));
                        setEvalsRisque(mapped);
                        const validated = mapped.find((e: any) => e.status === 'VALIDEE');
                        if (validated) setLastRisque(validated);
                    }
                }

                if (incRes.ok) {
                    const data = await incRes.json();
                    if (Array.isArray(data)) setIncidents(data);
                }
            } catch (error) { console.error("Erreur:", error); } finally { setLoading(false); }
        };
        fetchData();
    }, [assetId]);

    if (loading) return <div className="p-8 text-center text-slate-400 font-medium animate-pulse">Chargement du tableau de bord...</div>;

    const getCriticiteStyle = (score: number | null | undefined) => {
        if (score === null || score === undefined) return { color: "text-slate-500", bg: "bg-slate-100" };
        if (score >= 4.5) return { color: "text-red-600", bg: "bg-red-50" };
        if (score >= 3.5) return { color: "text-orange-600", bg: "bg-orange-50" };
        if (score >= 2.5) return { color: "text-amber-600", bg: "bg-amber-50" };
        if (score >= 1.5) return { color: "text-blue-600", bg: "bg-blue-50" };
        return { color: "text-emerald-600", bg: "bg-emerald-50" };
    };

    const getConformiteStyle = (taux: number | null | undefined) => {
        if (taux === null || taux === undefined) return { color: "text-slate-500", bg: "bg-slate-100" };
        if (taux >= 85) return { color: "text-emerald-600", bg: "bg-emerald-50" };
        if (taux >= 65) return { color: "text-blue-600", bg: "bg-blue-50" };
        if (taux >= 40) return { color: "text-amber-600", bg: "bg-amber-50" };
        return { color: "text-red-600", bg: "bg-red-50" };
    };

    const getRisqueStyle = (score: number | null | undefined) => {
        if (score === null || score === undefined) return { color: "text-slate-500", bg: "bg-slate-100" };
        if (score >= 20) return { color: "text-red-600", bg: "bg-red-50" };
        if (score >= 12) return { color: "text-orange-600", bg: "bg-orange-50" };
        if (score >= 6) return { color: "text-amber-600", bg: "bg-amber-50" };
        return { color: "text-emerald-600", bg: "bg-emerald-50" };
    };

    const confStyle = getConformiteStyle(lastConformite?.tauxConformite);
    const critStyle = getCriticiteStyle(lastCriticite?.scoreGlobal);
    const risqueStyle = getRisqueStyle(lastRisque?.scoreGlobal);

    const incidentsOuverts = incidents.filter(i => ['DECLARE', 'EN_COURS', 'ESCALADE'].includes(i.statut)).length;
    const incidentsCritiques = incidents.filter(i => i.severite === 'CRITIQUE' && !['RESOLU', 'CLOS'].includes(i.statut)).length;

    const stats = [
        {
            label: "Conformite", value: lastConformite ? `${Math.round(lastConformite.tauxConformite)}%` : "-",
            detail: lastConformite?.niveauConformite || "", icon: TrendingUp,
            color: lastConformite ? confStyle.color : "text-emerald-500", bg: lastConformite ? confStyle.bg : "bg-emerald-50",
        },
        {
            label: "Criticite", value: lastCriticite ? `${lastCriticite.scoreGlobal}/5` : "-",
            detail: lastCriticite?.niveauRisque || "", icon: Sword,
            color: lastCriticite ? critStyle.color : "text-amber-500", bg: lastCriticite ? critStyle.bg : "bg-amber-50",
        },
        {
            label: "Risque moyen", value: lastRisque ? `${lastRisque.scoreGlobal}` : "-",
            detail: lastRisque?.niveauRisque || "", icon: ShieldAlert,
            color: lastRisque ? risqueStyle.color : "text-red-500", bg: lastRisque ? risqueStyle.bg : "bg-red-50",
        },
        {
            label: "Incidents ouverts", value: `${incidentsOuverts}`,
            detail: incidentsCritiques > 0 ? `${incidentsCritiques} critique(s)` : "Aucun critique", icon: AlertOctagon,
            color: incidentsOuverts > 0 ? "text-amber-600" : "text-emerald-600",
            bg: incidentsOuverts > 0 ? "bg-amber-50" : "bg-emerald-50",
        },
        {
            label: "Non-Conformites", value: lastConformite?.nonConformites != null ? `${lastConformite.nonConformites}` : "-",
            detail: lastConformite?.nonConformites > 0 ? "A corriger" : "Aucune", icon: BarChart3,
            color: lastConformite?.nonConformites > 0 ? "text-rose-500" : "text-blue-500",
            bg: lastConformite?.nonConformites > 0 ? "bg-rose-50" : "bg-blue-50",
        },
        {
            label: "Evaluations", value: `${evalsCriticite.length + evalsConformite.length + evalsRisque.length}`,
            detail: `${evalsCriticite.filter(e => e.status === 'VALIDEE').length + evalsConformite.filter(e => e.status === 'VALIDEE').length + evalsRisque.filter(e => e.status === 'VALIDEE').length} validee(s)`,
            icon: RefreshCw, color: "text-indigo-500", bg: "bg-indigo-50",
        },
    ];

    // Helper for history table row
    const HistoryRow = ({ evalItem, styleGetter, scoreField, scoreLabel }: any) => {
        const rowStyle = styleGetter(evalItem[scoreField]);
        const hasScore = evalItem[scoreField] != null;
        return (
            <tr className="group hover:bg-slate-50/50 transition-colors">
                <td className="py-3 px-2">
                    <span className="text-sm font-black text-slate-800">{evalItem.date}</span>
                    <span className="text-xs font-bold text-slate-400 block">{evalItem.campagne}</span>
                </td>
                <td className="py-3">
                    <div className="flex items-center gap-2">
                        <div className="w-14 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${evalItem.progression}%` }}></div>
                        </div>
                        <span className="text-xs font-black text-indigo-600">{evalItem.progression}%</span>
                    </div>
                </td>
                <td className="py-3">
                    <span className={`text-xs font-black ${hasScore ? rowStyle.color : 'text-slate-400'}`}>
                        {hasScore ? scoreLabel(evalItem) : 'A calculer'}
                    </span>
                </td>
                <td className="py-3">
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded-lg text-[10px] font-black uppercase border border-slate-200">{evalItem.status}</span>
                </td>
            </tr>
        );
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                        <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color} w-fit mb-3`}>
                            <stat.icon size={18} />
                        </div>
                        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-0.5">{stat.label}</p>
                        <h4 className={`text-xl font-black tracking-tight mb-0.5 ${stat.value !== '-' ? stat.color : 'text-slate-900'}`}>{stat.value}</h4>
                        {stat.detail && <p className="text-[10px] font-bold text-slate-400">{stat.detail}</p>}
                    </div>
                ))}
            </div>

            {/* Risque details if evaluated */}
            {lastRisque && (
                <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                            <ShieldAlert className="text-red-500" size={18} /> Repartition des Risques
                        </h4>
                        <Link href={`/mes-actifs/${assetId}/risque`} className="text-xs font-bold text-[#6b25f3] hover:underline">Voir detail</Link>
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                        {[
                            { label: "Critiques", count: lastRisque.nombreRisquesCritiques, color: "text-red-600", bg: "bg-red-50" },
                            { label: "Eleves", count: lastRisque.nombreRisquesEleves, color: "text-orange-600", bg: "bg-orange-50" },
                            { label: "Moderes", count: lastRisque.nombreRisquesModeres, color: "text-amber-600", bg: "bg-amber-50" },
                            { label: "Faibles", count: lastRisque.nombreRisquesFaibles, color: "text-emerald-600", bg: "bg-emerald-50" },
                        ].map((r, i) => (
                            <div key={i} className={`${r.bg} rounded-xl p-4 text-center`}>
                                <span className={`text-2xl font-black ${r.color}`}>{r.count}</span>
                                <p className={`text-[10px] font-bold ${r.color} uppercase tracking-wider mt-1`}>{r.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 3 historiques */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Conformite */}
                <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 overflow-hidden">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                            <ClipboardCheck className="text-emerald-500" size={16} /> Conformite
                        </h4>
                        <Link href={`/mes-actifs/${assetId}/conformite`} className="text-[10px] font-black text-[#6b25f3] uppercase hover:underline">Voir tout</Link>
                    </div>
                    <table className="w-full">
                        <thead><tr className="border-b border-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <th className="text-left pb-2 px-2">Date</th><th className="text-left pb-2">Prog.</th><th className="text-left pb-2">Niveau</th><th className="text-left pb-2">Statut</th>
                        </tr></thead>
                        <tbody className="divide-y divide-slate-50/50">
                            {evalsConformite.length > 0 ? evalsConformite.slice(0, 3).map(e => (
                                <HistoryRow key={e.id} evalItem={e} styleGetter={getConformiteStyle} scoreField="tauxConformite" scoreLabel={(e: any) => `${Math.round(e.tauxConformite)}%`} />
                            )) : <tr><td colSpan={4} className="py-8 text-center text-xs text-slate-300">Aucune evaluation</td></tr>}
                        </tbody>
                    </table>
                </div>

                {/* Risques */}
                <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 overflow-hidden">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                            <ShieldAlert className="text-red-500" size={16} /> Risques
                        </h4>
                        <Link href={`/mes-actifs/${assetId}/risque`} className="text-[10px] font-black text-[#6b25f3] uppercase hover:underline">Voir tout</Link>
                    </div>
                    <table className="w-full">
                        <thead><tr className="border-b border-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <th className="text-left pb-2 px-2">Date</th><th className="text-left pb-2">Prog.</th><th className="text-left pb-2">Niveau</th><th className="text-left pb-2">Statut</th>
                        </tr></thead>
                        <tbody className="divide-y divide-slate-50/50">
                            {evalsRisque.length > 0 ? evalsRisque.slice(0, 3).map(e => (
                                <HistoryRow key={e.id} evalItem={e} styleGetter={getRisqueStyle} scoreField="scoreGlobal" scoreLabel={(e: any) => `${e.scoreGlobal} - ${e.niveauRisque}`} />
                            )) : <tr><td colSpan={4} className="py-8 text-center text-xs text-slate-300">Aucune evaluation</td></tr>}
                        </tbody>
                    </table>
                </div>

                {/* Criticite */}
                <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 overflow-hidden">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                            <Sword className="text-amber-500" size={16} /> Criticite
                        </h4>
                        <Link href={`/mes-actifs/${assetId}/criticite`} className="text-[10px] font-black text-[#6b25f3] uppercase hover:underline">Voir tout</Link>
                    </div>
                    <table className="w-full">
                        <thead><tr className="border-b border-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <th className="text-left pb-2 px-2">Date</th><th className="text-left pb-2">Prog.</th><th className="text-left pb-2">Niveau</th><th className="text-left pb-2">Statut</th>
                        </tr></thead>
                        <tbody className="divide-y divide-slate-50/50">
                            {evalsCriticite.length > 0 ? evalsCriticite.slice(0, 3).map(e => (
                                <HistoryRow key={e.id} evalItem={e} styleGetter={getCriticiteStyle} scoreField="scoreGlobal" scoreLabel={(e: any) => `${e.scoreGlobal}/5`} />
                            )) : <tr><td colSpan={4} className="py-8 text-center text-xs text-slate-300">Aucune evaluation</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Incidents lies a cet actif */}
            {incidents.length > 0 && (
                <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 overflow-hidden">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                            <AlertOctagon className="text-red-500" size={18} /> Incidents lies a cet actif
                        </h4>
                        <Link href="/incidents" className="text-xs font-bold text-[#6b25f3] hover:underline">Voir tous</Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead><tr className="border-b border-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <th className="text-left pb-2 px-2">Incident</th>
                                <th className="text-left pb-2">Severite</th>
                                <th className="text-left pb-2">Statut</th>
                                <th className="text-left pb-2">Date</th>
                            </tr></thead>
                            <tbody className="divide-y divide-slate-50/50">
                                {incidents.slice(0, 5).map((inc: any) => (
                                    <tr key={inc.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="py-3 px-2">
                                            <Link href={`/incidents/${inc.id}`} className="text-sm font-bold text-slate-800 hover:text-[#6b25f3] transition-colors">{inc.titre}</Link>
                                        </td>
                                        <td className="py-3">
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-black border ${inc.severite === 'CRITIQUE' ? 'bg-red-100 text-red-700 border-red-200' : inc.severite === 'MAJEUR' ? 'bg-orange-100 text-orange-700 border-orange-200' : inc.severite === 'MODERE' ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-emerald-100 text-emerald-700 border-emerald-200'}`}>
                                                {inc.severite}
                                            </span>
                                        </td>
                                        <td className="py-3">
                                            <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-black uppercase border border-slate-200">{inc.statut}</span>
                                        </td>
                                        <td className="py-3 text-xs text-slate-500">{inc.dateDeclaration ? new Date(inc.dateDeclaration).toLocaleDateString() : '-'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
