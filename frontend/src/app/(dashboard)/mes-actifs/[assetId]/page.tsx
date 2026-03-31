"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
    TrendingUp,
    ShieldAlert,
    BarChart3,
    RefreshCw,
    History,
    ArrowUpRight,
    PlayCircle,
    Target,
    ClipboardCheck,
    Sword
} from "lucide-react";

export default function AssetDashboardPage({ params }: { params: Promise<{ assetId: string }> }) {
    const { assetId } = React.use(params);
    const [loading, setLoading] = useState(true);
    const [asset, setAsset] = useState<any>(null);
    const [evalsCriticite, setEvalsCriticite] = useState<any[]>([]);
    const [evalsConformite, setEvalsConformite] = useState<any[]>([]);
    const [lastCriticite, setLastCriticite] = useState<any>(null);
    const [lastConformite, setLastConformite] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";

                const [assetRes, critRes, confRes] = await Promise.all([
                    fetch(`${apiUrl}/actif-informationnel/${assetId}`),
                    fetch(`${apiUrl}/evaluation-criticite/actif/${assetId}`),
                    fetch(`${apiUrl}/evaluation-conformite/actif/${assetId}`),
                ]);

                if (assetRes.ok) setAsset(await assetRes.json());

                if (critRes.ok) {
                    const data = await critRes.json();
                    if (Array.isArray(data)) {
                        const mapped = data.map((item: any) => ({
                            id: item.id,
                            date: item.dateEvaluation ? new Date(item.dateEvaluation).toLocaleDateString() : "-",
                            campagne: item.campagne?.nom || (item.ordre ? `Évaluation #${item.ordre}` : "Évaluation"),
                            scoreGlobal: item.scoreGlobal,
                            niveauRisque: item.niveauRisque,
                            progression: item.progression || 0,
                            status: item.statut || "EN_COURS",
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
                            id: item.id,
                            date: item.dateEvaluation ? new Date(item.dateEvaluation).toLocaleDateString() : "-",
                            campagne: item.campagne?.nom || (item.ordre ? `Audit #${item.ordre}` : "Audit"),
                            tauxConformite: item.tauxConformite,
                            niveauConformite: item.niveauConformite,
                            nonConformites: item.nonConformites,
                            progression: item.progression || 0,
                            status: item.statut || "EN_COURS",
                        }));
                        setEvalsConformite(mapped);
                        const validated = mapped.find((e: any) => e.status === 'VALIDEE');
                        if (validated) setLastConformite(validated);
                    }
                }
            } catch (error) {
                console.error("Erreur chargement dashboard actif:", error);
            } finally {
                setLoading(false);
            }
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

    const confStyle = getConformiteStyle(lastConformite?.tauxConformite);
    const critStyle = getCriticiteStyle(lastCriticite?.scoreGlobal);

    // Dernière date d'évaluation (la plus récente entre criticité et conformité)
    const allDates = [...evalsCriticite, ...evalsConformite]
        .filter(e => e.status === 'VALIDEE' && e.date !== '-')
        .map(e => e.date);
    const lastDate = allDates.length > 0 ? allDates[0] : "-";

    const stats = [
        {
            label: "Niveau de Conformité",
            value: lastConformite ? `${Math.round(lastConformite.tauxConformite)}%` : "-",
            detail: lastConformite?.niveauConformite || "",
            icon: TrendingUp,
            color: lastConformite ? confStyle.color : "text-emerald-500",
            bg: lastConformite ? confStyle.bg : "bg-emerald-50",
        },
        {
            label: "Criticité",
            value: lastCriticite ? `${lastCriticite.scoreGlobal}/5` : "-",
            detail: lastCriticite?.niveauRisque || "",
            icon: ShieldAlert,
            color: lastCriticite ? critStyle.color : "text-amber-500",
            bg: lastCriticite ? critStyle.bg : "bg-amber-50",
        },
        {
            label: "Non-Conformités",
            value: lastConformite?.nonConformites != null ? `${lastConformite.nonConformites}` : "-",
            detail: lastConformite?.nonConformites > 0 ? "Éléments à corriger" : "Aucune",
            icon: BarChart3,
            color: lastConformite?.nonConformites > 0 ? "text-rose-500" : "text-blue-500",
            bg: lastConformite?.nonConformites > 0 ? "bg-rose-50" : "bg-blue-50",
        },
        {
            label: "Dernière évaluation",
            value: lastDate,
            detail: "",
            icon: RefreshCw,
            color: "text-indigo-500",
            bg: "bg-indigo-50",
        },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                                <stat.icon size={22} />
                            </div>
                        </div>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                        <h4 className={`text-2xl font-black tracking-tight mb-1 ${stat.value !== '-' ? stat.color : 'text-slate-900'}`}>{stat.value}</h4>
                        {stat.detail && <p className="text-xs font-bold text-slate-400">{stat.detail}</p>}
                    </div>
                ))}
            </div>

            {/* Historiques côte à côte */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Historique Conformité */}
                <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                        <h4 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-3">
                            <ClipboardCheck className="text-emerald-500" size={20} />
                            Historique Conformité
                        </h4>
                        <Link href={`/mes-actifs/${assetId}/conformite`} className="text-xs font-black text-[#6b25f3] uppercase tracking-widest hover:underline">
                            Voir tout
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-slate-50 text-xs font-black text-slate-400 uppercase tracking-widest">
                                    <th className="text-left pb-3 px-2">Date</th>
                                    <th className="text-left pb-3">Progression</th>
                                    <th className="text-left pb-3">Niveau</th>
                                    <th className="text-left pb-3">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50/50">
                                {evalsConformite.length > 0 ? (
                                    evalsConformite.map((evalItem) => {
                                        const rowStyle = getConformiteStyle(evalItem.tauxConformite);
                                        const hasScore = evalItem.niveauConformite && evalItem.tauxConformite != null;
                                        return (
                                            <tr key={evalItem.id} className="group hover:bg-slate-50/50 transition-colors">
                                                <td className="py-4 px-2">
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-black text-slate-800">{evalItem.date}</span>
                                                        <span className="text-xs font-bold text-slate-400">{evalItem.campagne}</span>
                                                    </div>
                                                </td>
                                                <td className="py-4">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${evalItem.progression}%` }}></div>
                                                        </div>
                                                        <span className="text-xs font-black text-emerald-600">{evalItem.progression}%</span>
                                                    </div>
                                                </td>
                                                <td className="py-4">
                                                    <div className="flex items-center gap-1.5">
                                                        <div className={`w-1.5 h-1.5 rounded-full ${hasScore ? rowStyle.color.replace('text-', 'bg-') : 'bg-slate-300'}`}></div>
                                                        <span className={`text-xs font-black uppercase tracking-tight ${hasScore ? rowStyle.color : 'text-slate-400'}`}>
                                                            {hasScore ? `${Math.round(evalItem.tauxConformite)}%` : 'À calculer'}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="py-4">
                                                    <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded-lg text-xs font-black uppercase tracking-widest border border-slate-200">
                                                        {evalItem.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="py-12 text-center">
                                            <div className="flex flex-col items-center">
                                                <Target className="text-slate-200 mb-2" size={28} />
                                                <p className="text-slate-400 text-xs">Aucune évaluation de conformité</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Historique Criticité */}
                <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                        <h4 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-3">
                            <Sword className="text-amber-500" size={20} />
                            Historique Criticité
                        </h4>
                        <Link href={`/mes-actifs/${assetId}/criticite`} className="text-xs font-black text-[#6b25f3] uppercase tracking-widest hover:underline">
                            Voir tout
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-slate-50 text-xs font-black text-slate-400 uppercase tracking-widest">
                                    <th className="text-left pb-3 px-2">Date</th>
                                    <th className="text-left pb-3">Progression</th>
                                    <th className="text-left pb-3">Niveau</th>
                                    <th className="text-left pb-3">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50/50">
                                {evalsCriticite.length > 0 ? (
                                    evalsCriticite.map((evalItem) => {
                                        const rowStyle = getCriticiteStyle(evalItem.scoreGlobal);
                                        const hasScore = evalItem.niveauRisque && evalItem.niveauRisque !== 'À calculer';
                                        return (
                                            <tr key={evalItem.id} className="group hover:bg-slate-50/50 transition-colors">
                                                <td className="py-4 px-2">
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-black text-slate-800">{evalItem.date}</span>
                                                        <span className="text-xs font-bold text-slate-400">{evalItem.campagne}</span>
                                                    </div>
                                                </td>
                                                <td className="py-4">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                            <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${evalItem.progression}%` }}></div>
                                                        </div>
                                                        <span className="text-xs font-black text-indigo-600">{evalItem.progression}%</span>
                                                    </div>
                                                </td>
                                                <td className="py-4">
                                                    <div className="flex items-center gap-1.5">
                                                        <div className={`w-1.5 h-1.5 rounded-full ${hasScore ? rowStyle.color.replace('text-', 'bg-') : 'bg-slate-300'}`}></div>
                                                        <span className={`text-xs font-black uppercase tracking-tight ${hasScore ? rowStyle.color : 'text-slate-400'}`}>
                                                            {hasScore ? `${evalItem.scoreGlobal}/5` : 'À calculer'}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="py-4">
                                                    <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded-lg text-xs font-black uppercase tracking-widest border border-slate-200">
                                                        {evalItem.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="py-12 text-center">
                                            <div className="flex flex-col items-center">
                                                <Target className="text-slate-200 mb-2" size={28} />
                                                <p className="text-slate-400 text-xs">Aucune évaluation de criticité</p>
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
