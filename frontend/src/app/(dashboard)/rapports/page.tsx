"use client";

import { useState, useEffect } from "react";
import {
    FileText, Download, BarChart3, Shield, ClipboardCheck, AlertTriangle,
    Wrench, Building2, TrendingUp, Calendar
} from "lucide-react";

export default function RapportsPage() {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState<any>({});
    const [generating, setGenerating] = useState<string | null>(null);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [actifsRes, orgsRes, evalCritRes, evalConfRes, miseConfRes] = await Promise.all([
                    fetch(`${apiUrl}/actif-informationnel`),
                    fetch(`${apiUrl}/organisation`),
                    fetch(`${apiUrl}/evaluation-criticite`),
                    fetch(`${apiUrl}/evaluation-conformite`),
                    fetch(`${apiUrl}/mise-en-conformite`),
                ]);

                const actifs = actifsRes.ok ? await actifsRes.json() : [];
                const orgs = orgsRes.ok ? await orgsRes.json() : [];
                const evalsCrit = evalCritRes.ok ? await evalCritRes.json() : [];
                const evalsConf = evalConfRes.ok ? await evalConfRes.json() : [];
                const misesConf = miseConfRes.ok ? await miseConfRes.json() : [];

                const critValidees = evalsCrit.filter((e: any) => e.statut === 'VALIDEE');
                const confValidees = evalsConf.filter((e: any) => e.statut === 'VALIDEE');

                setStats({
                    actifs, orgs, evalsCrit, evalsConf, misesConf,
                    critValidees, confValidees,
                });
            } catch { }
            setLoading(false);
        };
        fetchData();
    }, [apiUrl]);

    const generateCSV = (type: string) => {
        setGenerating(type);
        let csvContent = "";
        let filename = "";

        if (type === "criticite") {
            csvContent = "Actif,Score Global,Niveau Risque,Disponibilité,Intégrité,Confidentialité,Traçabilité,Date\n";
            for (const e of stats.critValidees || []) {
                const actif = stats.actifs?.find((a: any) => a.id === e.actifId);
                csvContent += `"${actif?.nom || '-'}",${e.scoreGlobal || '-'},${e.niveauRisque || '-'},${e.scoreDisponibilite || '-'},${e.scoreIntegrite || '-'},${e.scoreConfidentialite || '-'},${e.scoreTracabilite || '-'},${e.dateEvaluation || '-'}\n`;
            }
            filename = `rapport-criticite-${new Date().toISOString().split('T')[0]}.csv`;
        } else if (type === "conformite") {
            csvContent = "Actif,Taux Conformité,Niveau,Non-Conformités,Score Global,Date\n";
            for (const e of stats.confValidees || []) {
                const actif = stats.actifs?.find((a: any) => a.id === e.actifId);
                csvContent += `"${actif?.nom || '-'}",${e.tauxConformite || '-'}%,${e.niveauConformite || '-'},${e.nonConformites || 0},${e.scoreGlobal || '-'},${e.dateEvaluation || '-'}\n`;
            }
            filename = `rapport-conformite-${new Date().toISOString().split('T')[0]}.csv`;
        } else if (type === "mise-conformite") {
            csvContent = "Description,Statut,Actif,Date Cible,Date Réalisation,Nb Étapes\n";
            for (const m of stats.misesConf || []) {
                const actif = stats.actifs?.find((a: any) => a.id === m.actifId);
                csvContent += `"${m.description || '-'}",${m.statut || '-'},"${actif?.nom || '-'}",${m.dateCible || '-'},${m.dateRealisation || '-'},${m.etapes?.length || 0}\n`;
            }
            filename = `rapport-mise-en-conformite-${new Date().toISOString().split('T')[0]}.csv`;
        } else if (type === "actifs") {
            csvContent = "Nom,Type,Organisation,Description\n";
            for (const a of stats.actifs || []) {
                csvContent += `"${a.nom || '-'}","${a.type || '-'}","${a.organisation?.nom || '-'}","${a.description || '-'}"\n`;
            }
            filename = `rapport-actifs-${new Date().toISOString().split('T')[0]}.csv`;
        }

        // Télécharger
        const blob = new Blob(["\ufeff" + csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);

        setTimeout(() => setGenerating(null), 1000);
    };

    if (loading) return <div className="p-8 text-center text-slate-400 font-medium animate-pulse">Chargement des rapports...</div>;

    const rapports = [
        {
            title: "Rapport de Criticité",
            description: "Synthèse des évaluations de criticité (DICT) de tous les actifs évalués",
            icon: AlertTriangle,
            color: "text-amber-600",
            bg: "bg-amber-50",
            count: stats.critValidees?.length || 0,
            unit: "évaluation(s) validée(s)",
            type: "criticite",
        },
        {
            title: "Rapport de Conformité",
            description: "Synthèse des évaluations de conformité avec taux et niveaux par actif",
            icon: ClipboardCheck,
            color: "text-emerald-600",
            bg: "bg-emerald-50",
            count: stats.confValidees?.length || 0,
            unit: "évaluation(s) validée(s)",
            type: "conformite",
        },
        {
            title: "Rapport de Mise en Conformité",
            description: "État d'avancement des plans de mise en conformité et de leurs étapes",
            icon: Wrench,
            color: "text-rose-600",
            bg: "bg-rose-50",
            count: stats.misesConf?.length || 0,
            unit: "plan(s)",
            type: "mise-conformite",
        },
        {
            title: "Inventaire des Actifs",
            description: "Liste complète des actifs informationnels avec type et organisation",
            icon: Shield,
            color: "text-[#6b25f3]",
            bg: "bg-[#f8f5ff]",
            count: stats.actifs?.length || 0,
            unit: "actif(s)",
            type: "actifs",
        },
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Rapports</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Générez et téléchargez les rapports de la plateforme</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {rapports.map((rapport, idx) => {
                    const Icon = rapport.icon;
                    const isGenerating = generating === rapport.type;
                    return (
                        <div key={idx} className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
                            <Icon className={`absolute -right-6 -bottom-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700 ${rapport.color}`} size={140} />
                            <div className="relative z-10">
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`w-12 h-12 rounded-2xl ${rapport.bg} ${rapport.color} flex items-center justify-center`}>
                                        <Icon size={24} />
                                    </div>
                                    <span className="text-xs font-black text-slate-300 uppercase tracking-widest flex items-center gap-1">
                                        <Calendar size={10} />
                                        {new Date().toLocaleDateString('fr-FR')}
                                    </span>
                                </div>
                                <h4 className="text-lg font-black text-slate-900 tracking-tight mb-1">{rapport.title}</h4>
                                <p className="text-sm text-slate-500 mb-4">{rapport.description}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-slate-400">{rapport.count} {rapport.unit}</span>
                                    <button
                                        onClick={() => generateCSV(rapport.type)}
                                        disabled={isGenerating || rapport.count === 0}
                                        className="flex items-center gap-2 px-5 py-2.5 bg-[#6b25f3] hover:bg-[#5b1ce0] text-white font-bold rounded-xl transition-all text-xs active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                                    >
                                        <Download size={14} />
                                        {isGenerating ? "Génération..." : "Télécharger CSV"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
