"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
    Wrench,
    CheckCircle2,
    Circle,
    ChevronDown,
    ChevronRight,
    ShieldAlert,
    ArrowLeft,
    FileText,
    Loader2,
    BarChart3,
    TrendingUp,
    Upload,
    Paperclip,
    Clock,
    Check
} from "lucide-react";

export default function MiseEnConformitePage({ params }: { params: Promise<{ assetId: string }> }) {
    const { assetId } = React.use(params);
    const [loading, setLoading] = useState(true);
    const [initializing, setInitializing] = useState(false);
    const [plan, setPlan] = useState<any>(null);
    const [evaluationId, setEvaluationId] = useState<string | null>(null);
    const [expandedMesures, setExpandedMesures] = useState<Set<string>>(new Set());
    const [processingEtape, setProcessingEtape] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<{ etapeId: string; file: File } | null>(null);
    const fileInputRefs = React.useRef<Record<string, HTMLInputElement | null>>({});

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";

    useEffect(() => {
        const fetchData = async () => {
            try {
                const evalRes = await fetch(`${apiUrl}/evaluation-conformite/actif/${assetId}`);
                if (evalRes.ok) {
                    const evals = await evalRes.json();
                    const validated = evals.find((e: any) => e.statut === 'VALIDEE');
                    if (validated) {
                        setEvaluationId(validated.id);
                        const planRes = await fetch(`${apiUrl}/mise-en-conformite/evaluation/${validated.id}`);
                        if (planRes.ok) {
                            const planData = await planRes.json();
                            if (planData && planData.id) {
                                setPlan(planData);
                                const mesureIds = new Set<string>();
                                planData.etapes?.forEach((e: any) => {
                                    if (e.mesureDeConformiteId) mesureIds.add(e.mesureDeConformiteId);
                                });
                                setExpandedMesures(mesureIds);
                            }
                        }
                    }
                }
            } catch (error) {
                console.error("Erreur chargement mise en conformité:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [assetId, apiUrl]);

    const initPlan = async () => {
        if (!evaluationId) return;
        setInitializing(true);
        try {
            const res = await fetch(`${apiUrl}/mise-en-conformite/init/${evaluationId}/${assetId}`, { method: 'POST' });
            if (res.ok) {
                const planData = await res.json();
                setPlan(planData);
                const mesureIds = new Set<string>();
                planData.etapes?.forEach((e: any) => {
                    if (e.mesureDeConformiteId) mesureIds.add(e.mesureDeConformiteId);
                });
                setExpandedMesures(mesureIds);
            }
        } catch (error) {
            console.error("Erreur initialisation:", error);
        } finally {
            setInitializing(false);
        }
    };

    // Soumettre la preuve (EN_COURS → A_VALIDER)
    const soumettrePreuve = async (etapeId: string, file: File) => {
        setProcessingEtape(etapeId);
        try {
            const formData = new FormData();
            formData.append('preuve', file);
            const res = await fetch(`${apiUrl}/mise-en-conformite/etape/${etapeId}/soumettre`, {
                method: 'PATCH',
                body: formData,
            });
            if (res.ok) {
                setPlan(await res.json());
                setSelectedFile(null);
            }
        } catch (error) {
            console.error("Erreur soumission preuve:", error);
        } finally {
            setProcessingEtape(null);
        }
    };

    // Valider l'étape (A_VALIDER → VALIDEE)
    const validerEtape = async (etapeId: string) => {
        setProcessingEtape(etapeId);
        try {
            const res = await fetch(`${apiUrl}/mise-en-conformite/etape/${etapeId}/valider`, {
                method: 'PATCH',
            });
            if (res.ok) {
                setPlan(await res.json());
            }
        } catch (error) {
            console.error("Erreur validation étape:", error);
        } finally {
            setProcessingEtape(null);
        }
    };

    const toggleMesure = (mesureId: string) => {
        setExpandedMesures(prev => {
            const next = new Set(prev);
            if (next.has(mesureId)) next.delete(mesureId);
            else next.add(mesureId);
            return next;
        });
    };

    if (loading) return <div className="p-8 text-center text-slate-400 font-medium animate-pulse italic">Chargement...</div>;

    // Grouper les étapes par mesure
    const etapesParMesure: Record<string, { mesureNom: string; etapes: any[] }> = {};
    if (plan?.etapes) {
        for (const etape of plan.etapes) {
            const mesureId = etape.mesureDeConformiteId || 'sans-mesure';
            if (!etapesParMesure[mesureId]) {
                etapesParMesure[mesureId] = {
                    mesureNom: etape.mesureDeConformite?.name || 'Mesure inconnue',
                    etapes: [],
                };
            }
            etapesParMesure[mesureId].etapes.push(etape);
        }
        for (const key of Object.keys(etapesParMesure)) {
            etapesParMesure[key].etapes.sort((a: any, b: any) => (a.ordre || 0) - (b.ordre || 0));
        }
    }

    const totalEtapes = plan?.etapes?.length || 0;
    const etapesValidees = plan?.etapesValidees || plan?.etapes?.filter((e: any) => e.statut === 'VALIDEE').length || 0;
    const etapesAValider = plan?.etapesAValider || plan?.etapes?.filter((e: any) => e.statut === 'A_VALIDER').length || 0;
    const etapesEnCours = totalEtapes - etapesValidees - etapesAValider;
    const tauxMiseEnConformite = plan?.tauxMiseEnConformite || (totalEtapes > 0 ? Math.round((etapesValidees / totalEtapes) * 100) : 0);
    const nbMesures = Object.keys(etapesParMesure).length;

    const getTauxStyle = (taux: number) => {
        if (taux >= 100) return { color: "text-emerald-600", bg: "bg-emerald-50", barColor: "bg-emerald-500" };
        if (taux >= 50) return { color: "text-blue-600", bg: "bg-blue-50", barColor: "bg-blue-500" };
        if (taux >= 25) return { color: "text-amber-600", bg: "bg-amber-50", barColor: "bg-amber-500" };
        return { color: "text-rose-600", bg: "bg-rose-50", barColor: "bg-rose-500" };
    };

    const tauxStyle = getTauxStyle(tauxMiseEnConformite);

    const getEtapeStatutBadge = (statut: string) => {
        switch (statut) {
            case 'VALIDEE':
                return { label: "Validée", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200", icon: CheckCircle2 };
            case 'A_VALIDER':
                return { label: "En attente de validation", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", icon: Clock };
            default:
                return { label: "À réaliser", color: "text-slate-500", bg: "bg-slate-50", border: "border-slate-200", icon: Circle };
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10 px-1">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                    <Link href={`/mes-actifs/${assetId}/conformite`} className="p-2.5 bg-slate-100 rounded-xl border border-slate-200 hover:bg-slate-200 transition-all">
                        <ArrowLeft className="text-slate-600" size={20} />
                    </Link>
                    <div className="p-2.5 bg-rose-50 rounded-xl border border-rose-100/50">
                        <Wrench className="text-rose-600" size={20} />
                    </div>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Mise en Conformité</h3>
                </div>
            </div>

            {/* Pas encore de plan */}
            {!plan && evaluationId && (
                <div className="bg-white rounded-[2.5rem] p-12 shadow-sm border border-slate-100 text-center">
                    <ShieldAlert className="mx-auto text-amber-400 mb-4" size={48} />
                    <h4 className="text-lg font-black text-slate-900 mb-2">Des qualifications nécessitent une mise en conformité</h4>
                    <p className="text-slate-500 text-sm mb-8 max-w-md mx-auto">
                        Certaines qualifications n'ont pas atteint le score requis lors de l'évaluation.
                        Le plan de mise en conformité listera toutes les mesures concernées avec les étapes à suivre.
                    </p>
                    <button
                        onClick={initPlan}
                        disabled={initializing}
                        className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#6b25f3] hover:bg-[#5b1ce0] text-white font-extrabold rounded-2xl transition-all shadow-xl shadow-purple-500/20 active:scale-95 text-sm disabled:opacity-50"
                    >
                        {initializing ? <Loader2 size={18} className="animate-spin" /> : <Wrench size={18} />}
                        {initializing ? "Initialisation..." : "Lancer la mise en conformité"}
                    </button>
                </div>
            )}

            {!plan && !evaluationId && (
                <div className="bg-white rounded-[2.5rem] p-12 shadow-sm border border-slate-100 text-center">
                    <ShieldAlert className="mx-auto text-slate-300 mb-4" size={48} />
                    <h4 className="text-lg font-black text-slate-900 mb-2">Aucune évaluation validée</h4>
                    <p className="text-slate-500 text-sm">Veuillez d'abord compléter et valider une évaluation de conformité.</p>
                </div>
            )}

            {/* Plan actif */}
            {plan && (
                <>
                    {/* Bannière taux de mise en conformité */}
                    <div className={`p-6 rounded-[2rem] border flex items-center justify-between ${plan.statut === 'TERMINEE' ? 'bg-emerald-50 border-emerald-200' : tauxStyle.bg + ' border-slate-100'}`}>
                        <div className="flex items-center gap-4">
                            <div className={`w-14 h-14 rounded-2xl shadow-sm border border-white flex items-center justify-center ${plan.statut === 'TERMINEE' ? 'bg-emerald-100 text-emerald-600' : tauxStyle.bg + ' ' + tauxStyle.color}`}>
                                {plan.statut === 'TERMINEE' ? <CheckCircle2 size={28} /> : <TrendingUp size={28} />}
                            </div>
                            <div>
                                <h5 className="text-slate-400 font-extrabold text-xs uppercase tracking-widest mb-1">Taux de mise en conformité</h5>
                                <div className="flex items-center gap-3">
                                    <span className={`text-3xl font-black tracking-tighter ${plan.statut === 'TERMINEE' ? 'text-emerald-600' : tauxStyle.color}`}>
                                        {tauxMiseEnConformite}%
                                    </span>
                                    <div className="w-32 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-700 ${plan.statut === 'TERMINEE' ? 'bg-emerald-500' : tauxStyle.barColor}`}
                                            style={{ width: `${tauxMiseEnConformite}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className={`px-5 py-2.5 rounded-2xl text-sm font-black uppercase tracking-widest border ${plan.statut === 'TERMINEE' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-amber-50 text-amber-600 border-amber-200'}`}>
                                {plan.statut === 'TERMINEE' ? 'Terminée' : 'En cours'}
                            </span>
                            <p className="text-xs font-bold text-slate-400 mt-2">{nbMesures} mesure(s)</p>
                        </div>
                    </div>

                    {/* Résumé en cartes */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="p-5 rounded-[1.5rem] bg-white border border-slate-50 overflow-hidden relative">
                            <h5 className="text-slate-400 font-extrabold text-xs uppercase tracking-widest mb-2">À réaliser</h5>
                            <span className="text-2xl font-black tracking-tighter text-slate-600">{etapesEnCours}</span>
                        </div>
                        <div className="p-5 rounded-[1.5rem] bg-white border border-slate-50 overflow-hidden relative">
                            <h5 className="text-slate-400 font-extrabold text-xs uppercase tracking-widest mb-2">En attente de validation</h5>
                            <span className="text-2xl font-black tracking-tighter text-amber-600">{etapesAValider}</span>
                        </div>
                        <div className="p-5 rounded-[1.5rem] bg-white border border-slate-50 overflow-hidden relative">
                            <h5 className="text-slate-400 font-extrabold text-xs uppercase tracking-widest mb-2">Validées</h5>
                            <span className="text-2xl font-black tracking-tighter text-emerald-600">{etapesValidees}</span>
                        </div>
                        <div className="p-5 rounded-[1.5rem] bg-white border border-slate-50 overflow-hidden relative">
                            <h5 className="text-slate-400 font-extrabold text-xs uppercase tracking-widest mb-2">Taux de conformité</h5>
                            <span className={`text-2xl font-black tracking-tighter ${tauxStyle.color}`}>{tauxMiseEnConformite}%</span>
                        </div>
                    </div>

                    {/* Mesures et étapes */}
                    <div className="space-y-4">
                        {Object.entries(etapesParMesure).map(([mesureId, { mesureNom, etapes }]) => {
                            const isExpanded = expandedMesures.has(mesureId);
                            const mesureValidees = etapes.filter((e: any) => e.statut === 'VALIDEE').length;
                            const mesureTotal = etapes.length;
                            const mesureDone = mesureValidees === mesureTotal;
                            const mesurePct = mesureTotal > 0 ? Math.round((mesureValidees / mesureTotal) * 100) : 0;

                            return (
                                <div key={mesureId} className={`bg-white rounded-[2rem] shadow-sm border overflow-hidden transition-all ${mesureDone ? 'border-emerald-200' : 'border-slate-100'}`}>
                                    {/* Mesure Header */}
                                    <button
                                        onClick={() => toggleMesure(mesureId)}
                                        className="w-full p-6 flex items-center justify-between hover:bg-slate-50/50 transition-all"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${mesureDone ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                                                {mesureDone ? <CheckCircle2 size={22} /> : <ShieldAlert size={22} />}
                                            </div>
                                            <div className="text-left">
                                                <h4 className="text-sm font-black text-slate-900">{mesureNom}</h4>
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                                                    {mesureValidees}/{mesureTotal} étapes · {mesurePct}%
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${mesureDone ? 'bg-emerald-500' : 'bg-[#6b25f3]'}`}
                                                    style={{ width: `${mesurePct}%` }}
                                                ></div>
                                            </div>
                                            {isExpanded ? <ChevronDown size={18} className="text-slate-400" /> : <ChevronRight size={18} className="text-slate-400" />}
                                        </div>
                                    </button>

                                    {/* Étapes */}
                                    {isExpanded && (
                                        <div className="px-6 pb-6 space-y-3">
                                            <div className="border-t border-slate-50 pt-4"></div>
                                            {etapes.map((etape: any, idx: number) => {
                                                const statutBadge = getEtapeStatutBadge(etape.statut);
                                                const StatutIcon = statutBadge.icon;
                                                const isProcessing = processingEtape === etape.id;

                                                return (
                                                    <div key={etape.id} className={`p-4 rounded-2xl transition-all ${
                                                        etape.statut === 'VALIDEE' ? 'bg-emerald-50/50' :
                                                        etape.statut === 'A_VALIDER' ? 'bg-amber-50/30' :
                                                        'bg-slate-50/50 hover:bg-slate-100/50'
                                                    }`}>
                                                        <div className="flex items-start gap-4">
                                                            <div className="flex-shrink-0 mt-0.5">
                                                                <StatutIcon size={22} className={statutBadge.color} />
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <div className="flex items-start justify-between gap-3">
                                                                    <div className="flex-1">
                                                                        <p className={`text-sm font-bold ${etape.statut === 'VALIDEE' ? 'text-emerald-700 line-through' : 'text-slate-800'}`}>
                                                                            Étape {etape.ordre || idx + 1} — {etape.description}
                                                                        </p>
                                                                        {etape.etapeMesureDeConformite?.name && etape.etapeMesureDeConformite.name !== etape.description && (
                                                                            <p className="text-xs text-slate-400 mt-0.5">{etape.etapeMesureDeConformite.name}</p>
                                                                        )}

                                                                        {/* Badge statut */}
                                                                        <span className={`inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-lg text-xs font-black uppercase tracking-widest ${statutBadge.bg} ${statutBadge.color} border ${statutBadge.border}`}>
                                                                            <StatutIcon size={10} />
                                                                            {statutBadge.label}
                                                                        </span>

                                                                        {/* Preuve téléchargeable */}
                                                                        {etape.preuve && (
                                                                            <a
                                                                                href={`${apiUrl}/uploads/preuves/${etape.preuve}`}
                                                                                target="_blank"
                                                                                rel="noopener noreferrer"
                                                                                className="flex items-center gap-1 mt-2 text-xs text-blue-600 hover:underline font-bold"
                                                                            >
                                                                                <FileText size={12} /> Télécharger la preuve
                                                                            </a>
                                                                        )}

                                                                        {etape.statut === 'VALIDEE' && etape.dateRealisation && (
                                                                            <p className="text-xs text-slate-400 mt-1">
                                                                                Validée le {new Date(etape.dateRealisation).toLocaleDateString()}
                                                                            </p>
                                                                        )}
                                                                    </div>

                                                                    {/* Actions */}
                                                                    <div className="flex-shrink-0 flex items-center gap-2">
                                                                        {/* EN_COURS → Joindre la preuve */}
                                                                        {etape.statut === 'EN_COURS' && (
                                                                            <>
                                                                                <input
                                                                                    type="file"
                                                                                    ref={el => { fileInputRefs.current[etape.id] = el; }}
                                                                                    onChange={(e) => {
                                                                                        const file = e.target.files?.[0];
                                                                                        if (file) setSelectedFile({ etapeId: etape.id, file });
                                                                                    }}
                                                                                    className="hidden"
                                                                                    accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.zip"
                                                                                />
                                                                                {selectedFile?.etapeId === etape.id ? (
                                                                                    <>
                                                                                        <span className="text-xs font-bold text-slate-500 max-w-[120px] truncate" title={selectedFile.file.name}>
                                                                                            <Paperclip size={10} className="inline mr-1" />{selectedFile.file.name}
                                                                                        </span>
                                                                                        <button
                                                                                            onClick={() => soumettrePreuve(etape.id, selectedFile.file)}
                                                                                            disabled={isProcessing}
                                                                                            className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl transition-all text-xs active:scale-95 disabled:opacity-50"
                                                                                        >
                                                                                            {isProcessing ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                                                                                            Soumettre
                                                                                        </button>
                                                                                    </>
                                                                                ) : (
                                                                                    <button
                                                                                        onClick={() => fileInputRefs.current[etape.id]?.click()}
                                                                                        className="flex items-center gap-1.5 px-4 py-2 bg-[#6b25f3] hover:bg-[#5b1ce0] text-white font-bold rounded-xl transition-all text-xs active:scale-95"
                                                                                    >
                                                                                        <Upload size={14} />
                                                                                        Joindre la preuve
                                                                                    </button>
                                                                                )}
                                                                            </>
                                                                        )}

                                                                        {/* A_VALIDER → Valider */}
                                                                        {etape.statut === 'A_VALIDER' && (
                                                                            <button
                                                                                onClick={() => validerEtape(etape.id)}
                                                                                disabled={isProcessing}
                                                                                className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all text-xs active:scale-95 disabled:opacity-50"
                                                                            >
                                                                                {isProcessing ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
                                                                                Valider
                                                                            </button>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </>
            )}
        </div>
    );
}
