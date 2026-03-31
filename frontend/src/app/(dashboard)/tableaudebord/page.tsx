"use client";

import { useState, useEffect } from "react";
import {
    Shield, Activity, FileCheck, AlertCircle, BarChart3, TrendingUp,
    ClipboardCheck, Wrench, Target, CheckCircle2, Clock, AlertTriangle,
    Building2
} from "lucide-react";

export default function DashboardPage() {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalActifs: 0,
        totalOrganisations: 0,
        campagnesActives: 0,
        totalUtilisateurs: 0,
        // Criticité
        actifsCritiques: 0,
        actifsEleve: 0,
        actifsSignificatif: 0,
        actifsModere: 0,
        actifsFaible: 0,
        actifsNonEvaluesCrit: 0,
        // Conformité
        actifsConformeAvance: 0,
        actifsConforme: 0,
        actifsPartielConf: 0,
        actifsNonConforme: 0,
        actifsNonEvaluesConf: 0,
        tauxConformiteMoyen: 0,
        // Mise en conformité
        plansEnCours: 0,
        plansTermines: 0,
        etapesAValider: 0,
    });

    useEffect(() => {
        const fetchStats = async () => {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const [actifsRes, orgsRes, campRes, usersRes, evalCritRes, evalConfRes, miseConfRes] = await Promise.all([
                    fetch(`${apiUrl}/actif-informationnel`),
                    fetch(`${apiUrl}/organisation`),
                    fetch(`${apiUrl}/campagne-evaluation`),
                    fetch(`${apiUrl}/utilisateur`),
                    fetch(`${apiUrl}/evaluation-criticite`),
                    fetch(`${apiUrl}/evaluation-conformite`),
                    fetch(`${apiUrl}/mise-en-conformite`),
                ]);

                const actifs = actifsRes.ok ? await actifsRes.json() : [];
                const orgs = orgsRes.ok ? await orgsRes.json() : [];
                const camps = campRes.ok ? await campRes.json() : [];
                const users = usersRes.ok ? await usersRes.json() : [];
                const evalsCrit = evalCritRes.ok ? await evalCritRes.json() : [];
                const evalsConf = evalConfRes.ok ? await evalConfRes.json() : [];
                const misesConf = miseConfRes.ok ? await miseConfRes.json() : [];

                const campagnesActives = camps.filter((c: any) => c.statut === 'EN_COURS').length;

                // Criticité : dernière évaluation validée par actif
                const critByActif = new Map<string, any>();
                for (const e of evalsCrit) {
                    if (e.statut === 'VALIDEE' && e.niveauRisque) {
                        critByActif.set(e.actifId, e);
                    }
                }
                const actifIds = actifs.map((a: any) => a.id);

                let critiques = 0, eleve = 0, significatif = 0, modere = 0, faible = 0;
                for (const e of critByActif.values()) {
                    switch (e.niveauRisque) {
                        case 'Critique': critiques++; break;
                        case 'Élevé': eleve++; break;
                        case 'Significatif': significatif++; break;
                        case 'Modéré': modere++; break;
                        case 'Faible': faible++; break;
                    }
                }

                // Conformité : dernière évaluation validée par actif
                const confByActif = new Map<string, any>();
                for (const e of evalsConf) {
                    if (e.statut === 'VALIDEE' && e.niveauConformite) {
                        confByActif.set(e.actifId, e);
                    }
                }

                let confAvance = 0, conforme = 0, partiel = 0, nonConf = 0;
                let totalTaux = 0, countTaux = 0;
                for (const e of confByActif.values()) {
                    switch (e.niveauConformite) {
                        case 'Conforme Avancé': confAvance++; break;
                        case 'Conforme': conforme++; break;
                        case 'Partiellement Conforme': partiel++; break;
                        case 'Non Conforme': nonConf++; break;
                    }
                    if (e.tauxConformite != null) { totalTaux += e.tauxConformite; countTaux++; }
                }

                // Mise en conformité
                let plansEnCours = 0, plansTermines = 0, etapesAValider = 0;
                for (const m of misesConf) {
                    if (m.statut === 'TERMINEE') plansTermines++;
                    else plansEnCours++;
                    if (m.etapes) {
                        etapesAValider += m.etapes.filter((e: any) => e.statut === 'A_VALIDER').length;
                    }
                }

                setStats({
                    totalActifs: actifs.length,
                    totalOrganisations: orgs.length,
                    campagnesActives,
                    totalUtilisateurs: users.length,
                    actifsCritiques: critiques,
                    actifsEleve: eleve,
                    actifsSignificatif: significatif,
                    actifsModere: modere,
                    actifsFaible: faible,
                    actifsNonEvaluesCrit: actifIds.length - critByActif.size,
                    actifsConformeAvance: confAvance,
                    actifsConforme: conforme,
                    actifsPartielConf: partiel,
                    actifsNonConforme: nonConf,
                    actifsNonEvaluesConf: actifIds.length - confByActif.size,
                    tauxConformiteMoyen: countTaux > 0 ? Math.round(totalTaux / countTaux) : 0,
                    plansEnCours,
                    plansTermines,
                    etapesAValider,
                });
            } catch (error) {
                console.error("Erreur chargement dashboard:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="p-8 text-center text-slate-400 font-medium animate-pulse">Chargement du tableau de bord...</div>;

    const totalEvaluesCrit = stats.actifsCritiques + stats.actifsEleve + stats.actifsSignificatif + stats.actifsModere + stats.actifsFaible;
    const totalEvaluesConf = stats.actifsConformeAvance + stats.actifsConforme + stats.actifsPartielConf + stats.actifsNonConforme;

    const critDistribution = [
        { label: 'Critique', count: stats.actifsCritiques, color: 'bg-red-500', text: 'text-red-600' },
        { label: 'Élevé', count: stats.actifsEleve, color: 'bg-orange-500', text: 'text-orange-600' },
        { label: 'Significatif', count: stats.actifsSignificatif, color: 'bg-amber-500', text: 'text-amber-600' },
        { label: 'Modéré', count: stats.actifsModere, color: 'bg-blue-500', text: 'text-blue-600' },
        { label: 'Faible', count: stats.actifsFaible, color: 'bg-emerald-500', text: 'text-emerald-600' },
    ];

    const confDistribution = [
        { label: 'Conforme Avancé', count: stats.actifsConformeAvance, color: 'bg-emerald-500', text: 'text-emerald-600' },
        { label: 'Conforme', count: stats.actifsConforme, color: 'bg-blue-500', text: 'text-blue-600' },
        { label: 'Partiel. Conforme', count: stats.actifsPartielConf, color: 'bg-amber-500', text: 'text-amber-600' },
        { label: 'Non Conforme', count: stats.actifsNonConforme, color: 'bg-red-500', text: 'text-red-600' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: "Actifs informationnels", value: stats.totalActifs, icon: Shield, color: "text-[#6b25f3]", bg: "bg-[#f6edff]" },
                    { label: "Organisations", value: stats.totalOrganisations, icon: Building2, color: "text-blue-600", bg: "bg-blue-50" },
                    { label: "Taux de conformité moyen", value: `${stats.tauxConformiteMoyen}%`, icon: FileCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
                    { label: "Campagnes actives", value: stats.campagnesActives, icon: Activity, color: "text-amber-600", bg: "bg-amber-50" },
                ].map((card, idx) => (
                    <div key={idx} className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl ${card.bg} ${card.color}`}>
                                <card.icon size={22} />
                            </div>
                        </div>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">{card.label}</p>
                        <h4 className="text-2xl font-black text-slate-900 tracking-tight">{card.value}</h4>
                    </div>
                ))}
            </div>

            {/* Criticité + Conformité côte à côte */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Distribution Criticité */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2.5 bg-amber-50 rounded-xl">
                            <AlertTriangle className="text-amber-600" size={20} />
                        </div>
                        <div>
                            <h4 className="text-base font-black text-slate-900 tracking-tight">Criticité des actifs</h4>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{totalEvaluesCrit} évalué(s) · {stats.actifsNonEvaluesCrit} non évalué(s)</p>
                        </div>
                    </div>

                    {/* Barre de distribution */}
                    {totalEvaluesCrit > 0 && (
                        <div className="flex w-full h-3 rounded-full overflow-hidden mb-6">
                            {critDistribution.filter(d => d.count > 0).map((d, i) => (
                                <div key={i} className={`${d.color} transition-all`} style={{ width: `${(d.count / totalEvaluesCrit) * 100}%` }}></div>
                            ))}
                        </div>
                    )}

                    <div className="space-y-3">
                        {critDistribution.map((d, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`w-3 h-3 rounded-full ${d.color}`}></div>
                                    <span className="text-sm font-bold text-slate-600">{d.label}</span>
                                </div>
                                <span className={`text-sm font-black ${d.text}`}>{d.count}</span>
                            </div>
                        ))}
                        <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                                <span className="text-sm font-bold text-slate-400">Non évalué</span>
                            </div>
                            <span className="text-sm font-black text-slate-400">{stats.actifsNonEvaluesCrit}</span>
                        </div>
                    </div>
                </div>

                {/* Distribution Conformité */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2.5 bg-emerald-50 rounded-xl">
                            <ClipboardCheck className="text-emerald-600" size={20} />
                        </div>
                        <div>
                            <h4 className="text-base font-black text-slate-900 tracking-tight">Conformité des actifs</h4>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{totalEvaluesConf} évalué(s) · {stats.actifsNonEvaluesConf} non évalué(s)</p>
                        </div>
                    </div>

                    {totalEvaluesConf > 0 && (
                        <div className="flex w-full h-3 rounded-full overflow-hidden mb-6">
                            {confDistribution.filter(d => d.count > 0).map((d, i) => (
                                <div key={i} className={`${d.color} transition-all`} style={{ width: `${(d.count / totalEvaluesConf) * 100}%` }}></div>
                            ))}
                        </div>
                    )}

                    <div className="space-y-3">
                        {confDistribution.map((d, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`w-3 h-3 rounded-full ${d.color}`}></div>
                                    <span className="text-sm font-bold text-slate-600">{d.label}</span>
                                </div>
                                <span className={`text-sm font-black ${d.text}`}>{d.count}</span>
                            </div>
                        ))}
                        <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                                <span className="text-sm font-bold text-slate-400">Non évalué</span>
                            </div>
                            <span className="text-sm font-black text-slate-400">{stats.actifsNonEvaluesConf}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mise en conformité + Infos plateforme */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Mise en conformité */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2.5 bg-rose-50 rounded-xl">
                            <Wrench className="text-rose-600" size={20} />
                        </div>
                        <h4 className="text-base font-black text-slate-900 tracking-tight">Mise en Conformité</h4>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/50">
                            <div className="flex items-center gap-3">
                                <Clock size={18} className="text-amber-500" />
                                <span className="text-sm font-bold text-slate-600">Plans en cours</span>
                            </div>
                            <span className="text-xl font-black text-amber-600">{stats.plansEnCours}</span>
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/50">
                            <div className="flex items-center gap-3">
                                <CheckCircle2 size={18} className="text-emerald-500" />
                                <span className="text-sm font-bold text-slate-600">Plans terminés</span>
                            </div>
                            <span className="text-xl font-black text-emerald-600">{stats.plansTermines}</span>
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/50">
                            <div className="flex items-center gap-3">
                                <AlertCircle size={18} className="text-rose-500" />
                                <span className="text-sm font-bold text-slate-600">Étapes en attente de validation</span>
                            </div>
                            <span className="text-xl font-black text-rose-600">{stats.etapesAValider}</span>
                        </div>
                    </div>
                </div>

                {/* Vue d'ensemble plateforme */}
                <div className="lg:col-span-2 bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2.5 bg-indigo-50 rounded-xl">
                            <BarChart3 className="text-indigo-600" size={20} />
                        </div>
                        <h4 className="text-base font-black text-slate-900 tracking-tight">Vue d'ensemble</h4>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { label: "Actifs", value: stats.totalActifs, icon: Shield, color: "text-[#6b25f3]", bg: "bg-[#f8f5ff]" },
                            { label: "Utilisateurs", value: stats.totalUtilisateurs, icon: Target, color: "text-blue-600", bg: "bg-blue-50" },
                            { label: "Organisations", value: stats.totalOrganisations, icon: Building2, color: "text-emerald-600", bg: "bg-emerald-50" },
                            { label: "Campagnes", value: stats.campagnesActives, icon: Activity, color: "text-amber-600", bg: "bg-amber-50" },
                            { label: "Éval. criticité", value: totalEvaluesCrit, icon: AlertTriangle, color: "text-orange-600", bg: "bg-orange-50" },
                            { label: "Éval. conformité", value: totalEvaluesConf, icon: ClipboardCheck, color: "text-teal-600", bg: "bg-teal-50" },
                            { label: "Non évalués (crit.)", value: stats.actifsNonEvaluesCrit, icon: Clock, color: "text-slate-500", bg: "bg-slate-50" },
                            { label: "Non évalués (conf.)", value: stats.actifsNonEvaluesConf, icon: Clock, color: "text-slate-500", bg: "bg-slate-50" },
                        ].map((item, idx) => (
                            <div key={idx} className="p-4 rounded-2xl bg-slate-50/50 hover:bg-slate-100/50 transition-all">
                                <div className={`w-9 h-9 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mb-3`}>
                                    <item.icon size={18} />
                                </div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
                                <span className={`text-xl font-black ${item.color}`}>{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
