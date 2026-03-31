"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
    ChevronRight, AlertOctagon, ShieldAlert, Clock, CheckCircle2, ArrowUp,
    XCircle, Plus, Edit2, Trash2, Calendar, User, Building2, Zap, FileText, MessageSquare
} from "lucide-react";

interface ActionIncident {
    id: string;
    description: string;
    type: string;
    responsable: string;
    dateCible: string;
    dateRealisation: string;
    statut: string;
    commentaire: string;
}

export default function IncidentDetailPage({ params }: { params: Promise<{ incidentId: string }> }) {
    const { incidentId } = React.use(params);
    const [incident, setIncident] = useState<any>(null);
    const [actions, setActions] = useState<ActionIncident[]>([]);
    const [loading, setLoading] = useState(true);
    const [isActionModal, setIsActionModal] = useState(false);
    const [isEditModal, setIsEditModal] = useState(false);
    const [editData, setEditData] = useState({ causeRacine: "", leconsTirees: "" });

    const [actionForm, setActionForm] = useState({
        description: "", type: "CORRECTIVE", responsable: "", dateCible: "", commentaire: "",
    });

    const fetchData = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const [incRes, actRes] = await Promise.all([
                fetch(`${apiUrl}/incident/${incidentId}`),
                fetch(`${apiUrl}/action-incident/incident/${incidentId}`),
            ]);
            if (incRes.ok) {
                const data = await incRes.json();
                setIncident(data);
                setEditData({ causeRacine: data.causeRacine || "", leconsTirees: data.leconsTirees || "" });
            }
            if (actRes.ok) setActions(await actRes.json());
        } catch (error) { console.error(error); } finally { setLoading(false); }
    };

    useEffect(() => { fetchData(); }, [incidentId]);

    const changeStatut = async (newStatut: string, msg: string) => {
        if (!confirm(msg)) return;
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        try {
            const res = await fetch(`${apiUrl}/incident/${incidentId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ statut: newStatut }),
            });
            if (res.ok) fetchData();
            else { const err = await res.json(); alert(err.message || "Erreur"); }
        } catch (e) { alert("Erreur serveur"); }
    };

    const saveEdit = async () => {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        try {
            const res = await fetch(`${apiUrl}/incident/${incidentId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editData),
            });
            if (res.ok) { setIsEditModal(false); fetchData(); }
        } catch (e) { alert("Erreur"); }
    };

    const submitAction = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        try {
            const res = await fetch(`${apiUrl}/action-incident`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...actionForm, incidentId, dateCible: actionForm.dateCible || null }),
            });
            if (res.ok) { setIsActionModal(false); setActionForm({ description: "", type: "CORRECTIVE", responsable: "", dateCible: "", commentaire: "" }); fetchData(); }
        } catch (e) { alert("Erreur"); }
    };

    const updateActionStatut = async (actionId: string, statut: string) => {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        try {
            await fetch(`${apiUrl}/action-incident/${actionId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ statut }),
            });
            fetchData();
        } catch (e) { console.error(e); }
    };

    const deleteAction = async (actionId: string) => {
        if (!confirm("Supprimer cette action ?")) return;
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        try { await fetch(`${apiUrl}/action-incident/${actionId}`, { method: 'DELETE' }); fetchData(); } catch (e) { console.error(e); }
    };

    if (loading) return <div className="p-8 text-center text-slate-400 animate-pulse">Chargement...</div>;
    if (!incident) return <div className="p-8 text-center text-red-500">Incident introuvable</div>;

    const severiteStyle: Record<string, string> = {
        CRITIQUE: "bg-red-100 text-red-700 border-red-200",
        MAJEUR: "bg-orange-100 text-orange-700 border-orange-200",
        MODERE: "bg-amber-100 text-amber-700 border-amber-200",
        MINEUR: "bg-emerald-100 text-emerald-700 border-emerald-200",
    };

    const statutConfig: Record<string, { label: string; color: string; icon: any }> = {
        DECLARE: { label: "Déclaré", color: "bg-blue-500", icon: AlertOctagon },
        EN_COURS: { label: "En cours de traitement", color: "bg-amber-500", icon: Clock },
        ESCALADE: { label: "Escaladé", color: "bg-red-500", icon: ArrowUp },
        RESOLU: { label: "Résolu", color: "bg-emerald-500", icon: CheckCircle2 },
        CLOS: { label: "Clos", color: "bg-slate-400", icon: XCircle },
    };

    const workflowSteps = ['DECLARE', 'EN_COURS', 'ESCALADE', 'RESOLU', 'CLOS'];
    const currentIdx = workflowSteps.indexOf(incident.statut);

    const typeActionStyle: Record<string, string> = {
        CORRECTIVE: "bg-blue-100 text-blue-700",
        PREVENTIVE: "bg-purple-100 text-purple-700",
        AMELIORATION: "bg-emerald-100 text-emerald-700",
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-6 pb-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                <Link href="/incidents" className="hover:text-indigo-600 transition-colors">Incidents</Link>
                <ChevronRight size={12} className="opacity-40" />
                <span className="text-slate-700">{incident.titre}</span>
            </div>

            {/* Header */}
            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                    <div className="flex items-start gap-5">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${incident.severite === 'CRITIQUE' ? 'bg-red-50 text-red-500' : incident.severite === 'MAJEUR' ? 'bg-orange-50 text-orange-500' : 'bg-amber-50 text-amber-500'}`}>
                            <AlertOctagon size={28} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight">{incident.titre}</h2>
                            <div className="flex items-center gap-3 mt-2 flex-wrap">
                                <span className={`px-3 py-1 rounded-lg text-xs font-black border ${severiteStyle[incident.severite] || ''}`}>{incident.severite}</span>
                                <span className="text-xs text-slate-400">{incident.categorie}</span>
                                {incident.actif && (
                                    <span className="flex items-center gap-1 text-xs text-slate-400"><Building2 size={12} />{incident.actif.nom}</span>
                                )}
                                {incident.menace && (
                                    <span className="flex items-center gap-1 text-xs text-slate-400"><Zap size={12} />{incident.menace.nom}</span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Status Actions */}
                    <div className="flex gap-2 flex-wrap">
                        {incident.statut === 'DECLARE' && (
                            <>
                                <button onClick={() => changeStatut('EN_COURS', "Prendre en charge cet incident ?")} className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg">
                                    <Clock size={14} /> Prendre en charge
                                </button>
                                <button onClick={() => changeStatut('ESCALADE', "Escalader cet incident ?")} className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg">
                                    <ArrowUp size={14} /> Escalader
                                </button>
                            </>
                        )}
                        {incident.statut === 'EN_COURS' && (
                            <>
                                <button onClick={() => changeStatut('ESCALADE', "Escalader cet incident ?")} className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg">
                                    <ArrowUp size={14} /> Escalader
                                </button>
                                <button onClick={() => changeStatut('RESOLU', "Marquer comme résolu ?")} className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg">
                                    <CheckCircle2 size={14} /> Résoudre
                                </button>
                            </>
                        )}
                        {incident.statut === 'ESCALADE' && (
                            <button onClick={() => changeStatut('RESOLU', "Marquer comme résolu ?")} className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg">
                                <CheckCircle2 size={14} /> Résoudre
                            </button>
                        )}
                        {incident.statut === 'RESOLU' && (
                            <button onClick={() => changeStatut('CLOS', "Clore définitivement cet incident ?")} className="px-4 py-2 bg-slate-500 hover:bg-slate-600 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg">
                                <XCircle size={14} /> Clore
                            </button>
                        )}
                    </div>
                </div>

                {/* Workflow Timeline */}
                <div className="mt-8 flex items-center gap-1">
                    {workflowSteps.map((step, idx) => {
                        const config = statutConfig[step];
                        const Icon = config.icon;
                        const isActive = idx <= currentIdx;
                        const isCurrent = step === incident.statut;
                        return (
                            <React.Fragment key={step}>
                                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${isCurrent ? `${config.color} text-white shadow-lg` : isActive ? 'bg-slate-100 text-slate-600' : 'bg-slate-50 text-slate-300'}`}>
                                    <Icon size={14} />
                                    {config.label}
                                </div>
                                {idx < workflowSteps.length - 1 && (
                                    <div className={`h-0.5 w-6 ${isActive ? 'bg-slate-300' : 'bg-slate-100'}`}></div>
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Details */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Description */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                        <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-4">Description</h4>
                        <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{incident.description || '-'}</p>

                        {incident.impact && (
                            <div className="mt-4 p-4 bg-red-50/50 rounded-xl border border-red-100">
                                <p className="text-xs font-bold text-red-600 uppercase tracking-wider mb-1">Impact</p>
                                <p className="text-sm text-red-700">{incident.impact}</p>
                            </div>
                        )}

                        {incident.actionImmediate && (
                            <div className="mt-4 p-4 bg-amber-50/50 rounded-xl border border-amber-100">
                                <p className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">Action immédiate</p>
                                <p className="text-sm text-amber-700">{incident.actionImmediate}</p>
                            </div>
                        )}

                        {(incident.causeRacine || incident.leconsTirees) && (
                            <div className="mt-4 space-y-3">
                                {incident.causeRacine && (
                                    <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-100">
                                        <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">Cause racine</p>
                                        <p className="text-sm text-blue-700">{incident.causeRacine}</p>
                                    </div>
                                )}
                                {incident.leconsTirees && (
                                    <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-100">
                                        <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">Leçons tirées</p>
                                        <p className="text-sm text-emerald-700">{incident.leconsTirees}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        <button onClick={() => setIsEditModal(true)} className="mt-4 text-xs font-bold text-[#6b25f3] hover:text-[#5b1ce0] flex items-center gap-1.5 transition-colors">
                            <Edit2 size={12} /> Renseigner cause racine / leçons tirées
                        </button>
                    </div>

                    {/* Actions correctives */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-6">
                            <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">Actions correctives & préventives</h4>
                            <button onClick={() => setIsActionModal(true)} className="px-4 py-2 bg-[#6b25f3] hover:bg-[#5b1ce0] text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg shadow-purple-500/20">
                                <Plus size={14} /> Nouvelle action
                            </button>
                        </div>

                        {actions.length === 0 ? (
                            <p className="text-sm text-slate-400 text-center py-8">Aucune action définie.</p>
                        ) : (
                            <div className="space-y-3">
                                {actions.map((action) => (
                                    <div key={action.id} className="p-4 rounded-xl border border-slate-100 hover:border-slate-200 transition-all">
                                        <div className="flex justify-between items-start gap-3">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${typeActionStyle[action.type] || 'bg-slate-100 text-slate-600'}`}>{action.type}</span>
                                                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${action.statut === 'TERMINEE' ? 'bg-emerald-100 text-emerald-700' : action.statut === 'EN_COURS' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>{action.statut}</span>
                                                </div>
                                                <p className="text-sm font-medium text-slate-700">{action.description}</p>
                                                <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                                                    {action.responsable && <span className="flex items-center gap-1"><User size={11} />{action.responsable}</span>}
                                                    {action.dateCible && <span className="flex items-center gap-1"><Calendar size={11} />{new Date(action.dateCible).toLocaleDateString()}</span>}
                                                </div>
                                            </div>
                                            <div className="flex gap-1">
                                                {action.statut === 'A_FAIRE' && (
                                                    <button onClick={() => updateActionStatut(action.id, 'EN_COURS')} className="p-1.5 text-amber-500 hover:bg-amber-50 rounded-lg text-xs font-bold" title="Démarrer"><Clock size={14} /></button>
                                                )}
                                                {action.statut === 'EN_COURS' && (
                                                    <button onClick={() => updateActionStatut(action.id, 'TERMINEE')} className="p-1.5 text-emerald-500 hover:bg-emerald-50 rounded-lg text-xs font-bold" title="Terminer"><CheckCircle2 size={14} /></button>
                                                )}
                                                <button onClick={() => deleteAction(action.id)} className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-4">
                        <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">Informations</h4>

                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between"><span className="text-slate-400 font-bold">Déclaré par</span><span className="text-slate-700 font-medium">{incident.declarePar || '-'}</span></div>
                            <div className="flex justify-between"><span className="text-slate-400 font-bold">Responsable</span><span className="text-slate-700 font-medium">{incident.responsable || '-'}</span></div>
                            <hr className="border-slate-50" />
                            <div className="flex justify-between"><span className="text-slate-400 font-bold">Déclaration</span><span className="text-slate-700 font-medium">{incident.dateDeclaration ? new Date(incident.dateDeclaration).toLocaleString() : '-'}</span></div>
                            <div className="flex justify-between"><span className="text-slate-400 font-bold">Détection</span><span className="text-slate-700 font-medium">{incident.dateDetection ? new Date(incident.dateDetection).toLocaleString() : '-'}</span></div>
                            <div className="flex justify-between"><span className="text-slate-400 font-bold">Résolution</span><span className="text-slate-700 font-medium">{incident.dateResolution ? new Date(incident.dateResolution).toLocaleString() : '-'}</span></div>
                            <div className="flex justify-between"><span className="text-slate-400 font-bold">Clôture</span><span className="text-slate-700 font-medium">{incident.dateCloture ? new Date(incident.dateCloture).toLocaleString() : '-'}</span></div>
                            <hr className="border-slate-50" />
                            <div className="flex justify-between"><span className="text-slate-400 font-bold">Actif</span><span className="text-slate-700 font-medium">{incident.actif?.nom || '-'}</span></div>
                            <div className="flex justify-between"><span className="text-slate-400 font-bold">Menace</span><span className="text-slate-700 font-medium">{incident.menace?.nom || '-'}</span></div>
                        </div>
                    </div>

                    {/* Actions stats */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                        <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-4">Suivi des actions</h4>
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <span className="text-xs font-bold text-slate-400">À faire</span>
                                <span className="text-sm font-black text-slate-600">{actions.filter(a => a.statut === 'A_FAIRE').length}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs font-bold text-amber-500">En cours</span>
                                <span className="text-sm font-black text-amber-600">{actions.filter(a => a.statut === 'EN_COURS').length}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs font-bold text-emerald-500">Terminées</span>
                                <span className="text-sm font-black text-emerald-600">{actions.filter(a => a.statut === 'TERMINEE').length}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Action Modal */}
            {isActionModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsActionModal(false)}></div>
                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-slate-100">
                            <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                                <Plus size={20} className="text-[#6b25f3]" /> Nouvelle action
                            </h3>
                        </div>
                        <form onSubmit={submitAction} className="p-6 space-y-5">
                            <div className="space-y-1.5">
                                <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Description *</label>
                                <textarea required value={actionForm.description} onChange={(e) => setActionForm({ ...actionForm, description: e.target.value })} rows={3} placeholder="Décrivez l'action à mener..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all placeholder:text-slate-400 resize-none"></textarea>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Type</label>
                                    <select value={actionForm.type} onChange={(e) => setActionForm({ ...actionForm, type: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent">
                                        <option value="CORRECTIVE">Corrective</option>
                                        <option value="PREVENTIVE">Préventive</option>
                                        <option value="AMELIORATION">Amélioration</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Responsable</label>
                                    <input type="text" value={actionForm.responsable} onChange={(e) => setActionForm({ ...actionForm, responsable: e.target.value })} placeholder="Nom" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all placeholder:text-slate-400" />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Date cible</label>
                                <input type="date" value={actionForm.dateCible} onChange={(e) => setActionForm({ ...actionForm, dateCible: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all" />
                            </div>
                            <div className="flex gap-3">
                                <button type="button" onClick={() => setIsActionModal(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm">Annuler</button>
                                <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 transition-all text-sm">Créer</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit cause/lecons Modal */}
            {isEditModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsEditModal(false)}></div>
                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-slate-100">
                            <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                                <FileText size={20} className="text-[#6b25f3]" /> Analyse post-incident
                            </h3>
                        </div>
                        <div className="p-6 space-y-5">
                            <div className="space-y-1.5">
                                <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Cause racine</label>
                                <textarea value={editData.causeRacine} onChange={(e) => setEditData({ ...editData, causeRacine: e.target.value })} rows={3} placeholder="Quelle est la cause profonde de cet incident ?" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all placeholder:text-slate-400 resize-none"></textarea>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Leçons tirées</label>
                                <textarea value={editData.leconsTirees} onChange={(e) => setEditData({ ...editData, leconsTirees: e.target.value })} rows={3} placeholder="Que retenir pour éviter la récurrence ?" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all placeholder:text-slate-400 resize-none"></textarea>
                            </div>
                            <div className="flex gap-3">
                                <button onClick={() => setIsEditModal(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm">Annuler</button>
                                <button onClick={saveEdit} className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 transition-all text-sm">Enregistrer</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
