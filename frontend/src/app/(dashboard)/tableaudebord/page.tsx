"use client";

import { useState, useEffect } from "react";
import {
    Shield, Activity, FileCheck, AlertCircle, BarChart3, TrendingUp, TrendingDown,
    ClipboardCheck, Wrench, Target, CheckCircle2, Clock, AlertTriangle,
    Building2, ShieldAlert, Zap, AlertOctagon, XCircle, ArrowUpRight
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalActifs: 0, totalOrganisations: 0, campagnesActives: 0, totalUtilisateurs: 0,
        actifsCritiques: 0, actifsEleve: 0, actifsSignificatif: 0, actifsModere: 0, actifsFaible: 0, actifsNonEvaluesCrit: 0,
        actifsConformeAvance: 0, actifsConforme: 0, actifsPartielConf: 0, actifsNonConforme: 0, actifsNonEvaluesConf: 0, tauxConformiteMoyen: 0,
        plansEnCours: 0, plansTermines: 0, etapesAValider: 0,
        risquesCritiques: 0, risquesEleves: 0, risquesModeres: 0, risquesFaibles: 0, actifsNonEvaluesRisque: 0, scoreMoyenRisque: 0, totalMenaces: 0, totalEvaluesRisque: 0,
        incidentsOuverts: 0, incidentsCritiques: 0, incidentsResolus: 0, incidentsTotal: 0,
        nonConformitesOuvertes: 0, scoresCritByActif: [] as any[], scoresConfByActif: [] as any[], scoresRisqueByActif: [] as any[],
    });

    useEffect(() => {
        const fetchStats = async () => {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const [actifsRes, orgsRes, campRes, usersRes, evalCritRes, evalConfRes, miseConfRes, evalRisqueRes, menacesRes, incidentStatsRes] = await Promise.all([
                    fetch(`${apiUrl}/actif-informationnel`), fetch(`${apiUrl}/organisation`), fetch(`${apiUrl}/campagne-evaluation`),
                    fetch(`${apiUrl}/utilisateur`), fetch(`${apiUrl}/evaluation-criticite`), fetch(`${apiUrl}/evaluation-conformite`),
                    fetch(`${apiUrl}/mise-en-conformite`), fetch(`${apiUrl}/evaluation-risque`), fetch(`${apiUrl}/menace`), fetch(`${apiUrl}/incident/stats`),
                ]);

                const actifs = actifsRes.ok ? await actifsRes.json() : [];
                const orgs = orgsRes.ok ? await orgsRes.json() : [];
                const camps = campRes.ok ? await campRes.json() : [];
                const users = usersRes.ok ? await usersRes.json() : [];
                const evalsCrit = evalCritRes.ok ? await evalCritRes.json() : [];
                const evalsConf = evalConfRes.ok ? await evalConfRes.json() : [];
                const misesConf = miseConfRes.ok ? await miseConfRes.json() : [];
                const evalsRisque = evalRisqueRes.ok ? await evalRisqueRes.json() : [];
                const menacesData = menacesRes.ok ? await menacesRes.json() : [];
                const incidentStats = incidentStatsRes.ok ? await incidentStatsRes.json() : {};

                const campagnesActives = camps.filter((c: any) => c.statut === 'EN_COURS').length;
                const actifIds = actifs.map((a: any) => a.id);

                // Criticité
                const critByActif = new Map<string, any>();
                for (const e of evalsCrit) { if (e.statut === 'VALIDEE' && e.niveauRisque) critByActif.set(e.actifId, e); }
                let critiques = 0, eleve = 0, significatif = 0, modere = 0, faible = 0;
                const scoresCritByActif: any[] = [];
                for (const e of critByActif.values()) {
                    switch (e.niveauRisque) { case 'Critique': critiques++; break; case 'Élevé': eleve++; break; case 'Significatif': significatif++; break; case 'Modéré': modere++; break; case 'Faible': faible++; break; }
                    if (e.scoreGlobal != null) {
                        const actif = actifs.find((a: any) => a.id === e.actifId);
                        scoresCritByActif.push({ nom: actif?.nom || 'Actif', score: e.scoreGlobal, niveau: e.niveauRisque });
                    }
                }

                // Conformité
                const confByActif = new Map<string, any>();
                for (const e of evalsConf) { if (e.statut === 'VALIDEE' && e.niveauConformite) confByActif.set(e.actifId, e); }
                let confAvance = 0, conforme = 0, partiel = 0, nonConf = 0;
                let totalTaux = 0, countTaux = 0;
                const scoresConfByActif: any[] = [];
                for (const e of confByActif.values()) {
                    switch (e.niveauConformite) { case 'Conforme Avancé': confAvance++; break; case 'Conforme': conforme++; break; case 'Partiellement Conforme': partiel++; break; case 'Non Conforme': nonConf++; break; }
                    if (e.tauxConformite != null) { totalTaux += e.tauxConformite; countTaux++; }
                    const actif = actifs.find((a: any) => a.id === e.actifId);
                    scoresConfByActif.push({ nom: actif?.nom || 'Actif', taux: e.tauxConformite || 0, niveau: e.niveauConformite });
                }

                // Non-conformités ouvertes = plans en cours + étapes non terminées
                let nonConfOuvertes = 0;
                for (const m of misesConf) {
                    if (m.statut !== 'TERMINEE') nonConfOuvertes++;
                }

                // Mise en conformité
                let plansEnCours = 0, plansTermines = 0, etapesAValider = 0;
                for (const m of misesConf) {
                    if (m.statut === 'TERMINEE') plansTermines++; else plansEnCours++;
                    if (m.etapes) etapesAValider += m.etapes.filter((e: any) => e.statut === 'A_VALIDER').length;
                }

                // Risques
                const risqueByActif = new Map<string, any>();
                for (const e of evalsRisque) { if (e.statut === 'VALIDEE' && e.niveauRisque) risqueByActif.set(e.actifId, e); }
                let rCritiques = 0, rEleves = 0, rModeres = 0, rFaibles = 0;
                let totalScoreRisque = 0, countScoreRisque = 0;
                const scoresRisqueByActif: any[] = [];
                for (const e of risqueByActif.values()) {
                    switch (e.niveauRisque) { case 'Critique': rCritiques++; break; case 'Élevé': rEleves++; break; case 'Modéré': rModeres++; break; case 'Faible': rFaibles++; break; }
                    if (e.scoreGlobal != null) { totalScoreRisque += e.scoreGlobal; countScoreRisque++; }
                    const actif = actifs.find((a: any) => a.id === e.actifId);
                    scoresRisqueByActif.push({ nom: actif?.nom || 'Actif', score: e.scoreGlobal || 0, niveau: e.niveauRisque });
                }

                setStats({
                    totalActifs: actifs.length, totalOrganisations: orgs.length, campagnesActives, totalUtilisateurs: users.length,
                    actifsCritiques: critiques, actifsEleve: eleve, actifsSignificatif: significatif, actifsModere: modere, actifsFaible: faible,
                    actifsNonEvaluesCrit: actifIds.length - critByActif.size,
                    actifsConformeAvance: confAvance, actifsConforme: conforme, actifsPartielConf: partiel, actifsNonConforme: nonConf,
                    actifsNonEvaluesConf: actifIds.length - confByActif.size,
                    tauxConformiteMoyen: countTaux > 0 ? Math.round(totalTaux / countTaux) : 0,
                    plansEnCours, plansTermines, etapesAValider,
                    risquesCritiques: rCritiques, risquesEleves: rEleves, risquesModeres: rModeres, risquesFaibles: rFaibles,
                    actifsNonEvaluesRisque: actifIds.length - risqueByActif.size,
                    scoreMoyenRisque: countScoreRisque > 0 ? Math.round(totalScoreRisque / countScoreRisque * 10) / 10 : 0,
                    totalMenaces: menacesData.length, totalEvaluesRisque: risqueByActif.size,
                    incidentsOuverts: incidentStats.ouverts || 0, incidentsCritiques: incidentStats.critiques || 0,
                    incidentsResolus: (incidentStats.resolus || 0) + (incidentStats.clos || 0), incidentsTotal: incidentStats.total || 0,
                    nonConformitesOuvertes: nonConfOuvertes,
                    scoresCritByActif: scoresCritByActif.sort((a, b) => b.score - a.score).slice(0, 8),
                    scoresConfByActif: scoresConfByActif.sort((a, b) => a.taux - b.taux).slice(0, 8),
                    scoresRisqueByActif: scoresRisqueByActif.sort((a, b) => b.score - a.score).slice(0, 8),
                });
            } catch (error) { console.error("Erreur chargement dashboard:", error); } finally { setLoading(false); }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="p-8 text-center text-slate-400 font-medium animate-pulse">Chargement du tableau de bord...</div>;

    const totalEvaluesCrit = stats.actifsCritiques + stats.actifsEleve + stats.actifsSignificatif + stats.actifsModere + stats.actifsFaible;
    const totalEvaluesConf = stats.actifsConformeAvance + stats.actifsConforme + stats.actifsPartielConf + stats.actifsNonConforme;
    const totalEvaluesRisque = stats.risquesCritiques + stats.risquesEleves + stats.risquesModeres + stats.risquesFaibles;

    const critDistribution = [
        { label: 'Critique', count: stats.actifsCritiques, color: 'bg-red-500', text: 'text-red-600' },
        { label: 'Élevé', count: stats.actifsEleve, color: 'bg-orange-500', text: 'text-orange-600' },
        { label: 'Significatif', count: stats.actifsSignificatif, color: 'bg-amber-500', text: 'text-amber-600' },
        { label: 'Modéré', count: stats.actifsModere, color: 'bg-blue-500', text: 'text-blue-600' },
        { label: 'Faible', count: stats.actifsFaible, color: 'bg-emerald-500', text: 'text-emerald-600' },
    ];
    const risqueDistribution = [
        { label: 'Critique', count: stats.risquesCritiques, color: 'bg-red-500', text: 'text-red-600' },
        { label: 'Élevé', count: stats.risquesEleves, color: 'bg-orange-500', text: 'text-orange-600' },
        { label: 'Modéré', count: stats.risquesModeres, color: 'bg-amber-500', text: 'text-amber-600' },
        { label: 'Faible', count: stats.risquesFaibles, color: 'bg-emerald-500', text: 'text-emerald-600' },
    ];
    const confDistribution = [
        { label: 'Conforme Avancé', count: stats.actifsConformeAvance, color: 'bg-emerald-500', text: 'text-emerald-600' },
        { label: 'Conforme', count: stats.actifsConforme, color: 'bg-blue-500', text: 'text-blue-600' },
        { label: 'Partiel. Conforme', count: stats.actifsPartielConf, color: 'bg-amber-500', text: 'text-amber-600' },
        { label: 'Non Conforme', count: stats.actifsNonConforme, color: 'bg-red-500', text: 'text-red-600' },
    ];

    const tauxColor = stats.tauxConformiteMoyen >= 75 ? 'text-emerald-600' : stats.tauxConformiteMoyen >= 50 ? 'text-amber-600' : 'text-red-600';
    const tauxBg = stats.tauxConformiteMoyen >= 75 ? 'stroke-emerald-500' : stats.tauxConformiteMoyen >= 50 ? 'stroke-amber-500' : 'stroke-red-500';

    const getBarColor = (score: number, max: number) => {
        const ratio = score / max;
        if (ratio >= 0.8) return 'bg-red-500';
        if (ratio >= 0.6) return 'bg-orange-400';
        if (ratio >= 0.4) return 'bg-amber-400';
        return 'bg-emerald-400';
    };

    // Mini heatmap data: risk distribution grid
    const heatmapData = [
        [stats.risquesFaibles, stats.risquesModeres],
        [stats.risquesEleves, stats.risquesCritiques],
    ];
    const heatmapLabels = [['Faible', 'Modéré'], ['Élevé', 'Critique']];
    const heatmapColors = [['bg-emerald-200', 'bg-amber-300'], ['bg-orange-400', 'bg-red-500']];
    const heatmapText = [['text-emerald-800', 'text-amber-900'], ['text-white', 'text-white']];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
            {/* KPI Cards Row 1 - Principaux indicateurs */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                    { label: "Actifs", value: stats.totalActifs, icon: Shield, color: "text-[#6b25f3]", bg: "bg-[#f6edff]" },
                    { label: "Taux conformité", value: `${stats.tauxConformiteMoyen}%`, icon: FileCheck, color: tauxColor, bg: stats.tauxConformiteMoyen >= 75 ? "bg-emerald-50" : stats.tauxConformiteMoyen >= 50 ? "bg-amber-50" : "bg-red-50" },
                    { label: "Non-conformités", value: stats.nonConformitesOuvertes, icon: XCircle, color: stats.nonConformitesOuvertes > 0 ? "text-red-600" : "text-emerald-600", bg: stats.nonConformitesOuvertes > 0 ? "bg-red-50" : "bg-emerald-50" },
                    { label: "Score risque moy.", value: stats.scoreMoyenRisque || "-", icon: ShieldAlert, color: "text-red-600", bg: "bg-red-50" },
                    { label: "Incidents ouverts", value: stats.incidentsOuverts, icon: AlertOctagon, color: stats.incidentsOuverts > 0 ? "text-amber-600" : "text-emerald-600", bg: stats.incidentsOuverts > 0 ? "bg-amber-50" : "bg-emerald-50" },
                    { label: "Campagnes actives", value: stats.campagnesActives, icon: Target, color: "text-blue-600", bg: "bg-blue-50" },
                ].map((card, idx) => (
                    <div key={idx} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                        <div className={`p-2.5 rounded-xl ${card.bg} ${card.color} w-fit mb-3`}>
                            <card.icon size={18} />
                        </div>
                        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-0.5">{card.label}</p>
                        <h4 className={`text-2xl font-black tracking-tight ${card.color}`}>{card.value}</h4>
                    </div>
                ))}
            </div>

            {/* Row 2: Jauge Conformité + Heatmap Risques + Incidents rapide */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Jauge circulaire Conformité */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 flex flex-col items-center justify-center">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Taux de Conformité Global</h4>
                    <div className="relative w-40 h-40">
                        <svg className="w-40 h-40 -rotate-90" viewBox="0 0 120 120">
                            <circle cx="60" cy="60" r="52" fill="none" stroke="#f1f5f9" strokeWidth="12" />
                            <circle cx="60" cy="60" r="52" fill="none" className={tauxBg} strokeWidth="12" strokeLinecap="round"
                                strokeDasharray={`${(stats.tauxConformiteMoyen / 100) * 327} 327`} />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className={`text-3xl font-black ${tauxColor}`}>{stats.tauxConformiteMoyen}%</span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase">Conforme</span>
                        </div>
                    </div>
                    <div className="flex gap-4 mt-6 text-xs">
                        <span className="text-emerald-600 font-bold">{stats.actifsConformeAvance + stats.actifsConforme} conformes</span>
                        <span className="text-red-500 font-bold">{stats.actifsNonConforme} non conformes</span>
                    </div>
                </div>

                {/* Heatmap Risques 2x2 */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                        <ShieldAlert size={14} /> Carte des Risques
                    </h4>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                        {heatmapData.map((row, ri) => row.map((val, ci) => (
                            <div key={`${ri}-${ci}`} className={`${heatmapColors[ri][ci]} ${heatmapText[ri][ci]} rounded-2xl p-5 flex flex-col items-center justify-center text-center transition-all hover:scale-105`}>
                                <span className="text-3xl font-black">{val}</span>
                                <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">{heatmapLabels[ri][ci]}</span>
                            </div>
                        )))}
                    </div>
                    <div className="text-center">
                        <Link href="/grille-risque" className="text-xs font-bold text-[#6b25f3] hover:underline flex items-center justify-center gap-1">
                            Voir la matrice complète <ArrowUpRight size={12} />
                        </Link>
                    </div>
                </div>

                {/* Incidents & Mise en conformité */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                        <AlertOctagon size={14} /> Incidents
                    </h4>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 rounded-xl bg-amber-50/50">
                            <span className="text-xs font-bold text-slate-600">Ouverts</span>
                            <span className="text-lg font-black text-amber-600">{stats.incidentsOuverts}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-xl bg-red-50/50">
                            <span className="text-xs font-bold text-slate-600">Critiques</span>
                            <span className="text-lg font-black text-red-600">{stats.incidentsCritiques}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/50">
                            <span className="text-xs font-bold text-slate-600">Résolus / Clos</span>
                            <span className="text-lg font-black text-emerald-600">{stats.incidentsResolus}</span>
                        </div>
                    </div>
                    <Link href="/incidents" className="mt-4 text-xs font-bold text-[#6b25f3] hover:underline flex items-center gap-1">
                        Gérer les incidents <ArrowUpRight size={12} />
                    </Link>
                </div>

                {/* Mise en conformité */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                        <Wrench size={14} /> Mise en Conformité
                    </h4>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 rounded-xl bg-amber-50/50">
                            <span className="text-xs font-bold text-slate-600">Plans en cours</span>
                            <span className="text-lg font-black text-amber-600">{stats.plansEnCours}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/50">
                            <span className="text-xs font-bold text-slate-600">Plans terminés</span>
                            <span className="text-lg font-black text-emerald-600">{stats.plansTermines}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-xl bg-rose-50/50">
                            <span className="text-xs font-bold text-slate-600">Étapes à valider</span>
                            <span className="text-lg font-black text-rose-600">{stats.etapesAValider}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Row 3: Distribution bars Criticité + Risques + Conformité */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Criticité Distribution */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-6">
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <AlertTriangle size={14} className="text-amber-500" /> Criticité
                        </h4>
                        <span className="text-xs font-bold text-slate-300">{totalEvaluesCrit} évalué(s)</span>
                    </div>
                    {totalEvaluesCrit > 0 && (
                        <div className="flex w-full h-2.5 rounded-full overflow-hidden mb-5">
                            {critDistribution.filter(d => d.count > 0).map((d, i) => (
                                <div key={i} className={`${d.color}`} style={{ width: `${(d.count / totalEvaluesCrit) * 100}%` }}></div>
                            ))}
                        </div>
                    )}
                    <div className="space-y-2.5">
                        {critDistribution.map((d, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                    <div className={`w-2.5 h-2.5 rounded-full ${d.color}`}></div>
                                    <span className="text-xs font-bold text-slate-600">{d.label}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div className={`h-full ${d.color} rounded-full`} style={{ width: `${totalEvaluesCrit > 0 ? (d.count / totalEvaluesCrit) * 100 : 0}%` }}></div>
                                    </div>
                                    <span className={`text-xs font-black ${d.text} w-4 text-right`}>{d.count}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Risques Distribution */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-6">
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <ShieldAlert size={14} className="text-red-500" /> Risques
                        </h4>
                        <span className="text-xs font-bold text-slate-300">{totalEvaluesRisque} évalué(s)</span>
                    </div>
                    {totalEvaluesRisque > 0 && (
                        <div className="flex w-full h-2.5 rounded-full overflow-hidden mb-5">
                            {risqueDistribution.filter(d => d.count > 0).map((d, i) => (
                                <div key={i} className={`${d.color}`} style={{ width: `${(d.count / totalEvaluesRisque) * 100}%` }}></div>
                            ))}
                        </div>
                    )}
                    <div className="space-y-2.5">
                        {risqueDistribution.map((d, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                    <div className={`w-2.5 h-2.5 rounded-full ${d.color}`}></div>
                                    <span className="text-xs font-bold text-slate-600">{d.label}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div className={`h-full ${d.color} rounded-full`} style={{ width: `${totalEvaluesRisque > 0 ? (d.count / totalEvaluesRisque) * 100 : 0}%` }}></div>
                                    </div>
                                    <span className={`text-xs font-black ${d.text} w-4 text-right`}>{d.count}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Conformité Distribution */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-6">
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <ClipboardCheck size={14} className="text-emerald-500" /> Conformité
                        </h4>
                        <span className="text-xs font-bold text-slate-300">{totalEvaluesConf} évalué(s)</span>
                    </div>
                    {totalEvaluesConf > 0 && (
                        <div className="flex w-full h-2.5 rounded-full overflow-hidden mb-5">
                            {confDistribution.filter(d => d.count > 0).map((d, i) => (
                                <div key={i} className={`${d.color}`} style={{ width: `${(d.count / totalEvaluesConf) * 100}%` }}></div>
                            ))}
                        </div>
                    )}
                    <div className="space-y-2.5">
                        {confDistribution.map((d, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                    <div className={`w-2.5 h-2.5 rounded-full ${d.color}`}></div>
                                    <span className="text-xs font-bold text-slate-600">{d.label}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div className={`h-full ${d.color} rounded-full`} style={{ width: `${totalEvaluesConf > 0 ? (d.count / totalEvaluesConf) * 100 : 0}%` }}></div>
                                    </div>
                                    <span className={`text-xs font-black ${d.text} w-4 text-right`}>{d.count}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Row 4: Bar Charts - Scores par actif */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Top actifs par criticité */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                        <BarChart3 size={14} className="text-amber-500" /> Scores Criticité par Actif
                    </h4>
                    {stats.scoresCritByActif.length > 0 ? (
                        <div className="space-y-3">
                            {stats.scoresCritByActif.map((item: any, idx: number) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <span className="text-[11px] font-bold text-slate-500 w-20 truncate" title={item.nom}>{item.nom}</span>
                                    <div className="flex-1 h-5 bg-slate-50 rounded-lg overflow-hidden relative">
                                        <div className={`h-full ${getBarColor(item.score, 5)} rounded-lg transition-all duration-700`} style={{ width: `${(item.score / 5) * 100}%` }}></div>
                                        <span className="absolute right-2 top-0.5 text-[10px] font-black text-slate-600">{item.score}/5</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : <p className="text-xs text-slate-400 text-center py-4">Aucune évaluation validée</p>}
                </div>

                {/* Top actifs par risque */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                        <BarChart3 size={14} className="text-red-500" /> Scores Risque par Actif
                    </h4>
                    {stats.scoresRisqueByActif.length > 0 ? (
                        <div className="space-y-3">
                            {stats.scoresRisqueByActif.map((item: any, idx: number) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <span className="text-[11px] font-bold text-slate-500 w-20 truncate" title={item.nom}>{item.nom}</span>
                                    <div className="flex-1 h-5 bg-slate-50 rounded-lg overflow-hidden relative">
                                        <div className={`h-full ${getBarColor(item.score, 25)} rounded-lg transition-all duration-700`} style={{ width: `${Math.min((item.score / 25) * 100, 100)}%` }}></div>
                                        <span className="absolute right-2 top-0.5 text-[10px] font-black text-slate-600">{item.score}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : <p className="text-xs text-slate-400 text-center py-4">Aucune évaluation validée</p>}
                </div>

                {/* Taux conformité par actif */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                        <BarChart3 size={14} className="text-emerald-500" /> Taux Conformité par Actif
                    </h4>
                    {stats.scoresConfByActif.length > 0 ? (
                        <div className="space-y-3">
                            {stats.scoresConfByActif.map((item: any, idx: number) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <span className="text-[11px] font-bold text-slate-500 w-20 truncate" title={item.nom}>{item.nom}</span>
                                    <div className="flex-1 h-5 bg-slate-50 rounded-lg overflow-hidden relative">
                                        <div className={`h-full ${item.taux >= 75 ? 'bg-emerald-400' : item.taux >= 50 ? 'bg-amber-400' : 'bg-red-400'} rounded-lg transition-all duration-700`} style={{ width: `${item.taux}%` }}></div>
                                        <span className="absolute right-2 top-0.5 text-[10px] font-black text-slate-600">{item.taux}%</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : <p className="text-xs text-slate-400 text-center py-4">Aucune évaluation validée</p>}
                </div>
            </div>

            {/* Row 5: Vue d'ensemble plateforme */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 bg-indigo-50 rounded-xl"><BarChart3 className="text-indigo-600" size={20} /></div>
                    <h4 className="text-base font-black text-slate-900 tracking-tight">Vue d'ensemble de la plateforme</h4>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                    {[
                        { label: "Actifs", value: stats.totalActifs, icon: Shield, color: "text-[#6b25f3]", bg: "bg-[#f8f5ff]" },
                        { label: "Utilisateurs", value: stats.totalUtilisateurs, icon: Target, color: "text-blue-600", bg: "bg-blue-50" },
                        { label: "Organisations", value: stats.totalOrganisations, icon: Building2, color: "text-emerald-600", bg: "bg-emerald-50" },
                        { label: "Campagnes", value: stats.campagnesActives, icon: Activity, color: "text-amber-600", bg: "bg-amber-50" },
                        { label: "Éval. criticité", value: totalEvaluesCrit, icon: AlertTriangle, color: "text-orange-600", bg: "bg-orange-50" },
                        { label: "Éval. risques", value: totalEvaluesRisque, icon: ShieldAlert, color: "text-red-600", bg: "bg-red-50" },
                        { label: "Éval. conformité", value: totalEvaluesConf, icon: ClipboardCheck, color: "text-teal-600", bg: "bg-teal-50" },
                        { label: "Incidents", value: stats.incidentsTotal, icon: AlertOctagon, color: "text-rose-600", bg: "bg-rose-50" },
                    ].map((item, idx) => (
                        <div key={idx} className="p-4 rounded-2xl bg-slate-50/50 hover:bg-slate-100/50 transition-all text-center">
                            <div className={`w-9 h-9 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mx-auto mb-2`}>
                                <item.icon size={16} />
                            </div>
                            <span className={`text-xl font-black ${item.color} block`}>{item.value}</span>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">{item.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
