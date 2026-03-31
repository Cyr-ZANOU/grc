"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Eye, Trash2, AlertOctagon, ShieldAlert, ArrowUpRight, Filter } from "lucide-react";
import Link from "next/link";

interface Incident {
    id: string;
    titre: string;
    description: string;
    categorie: string;
    severite: string;
    statut: string;
    dateDeclaration: string;
    dateDetection: string;
    declarePar: string;
    responsable: string;
    actif?: { id: string; nom: string };
    menace?: { id: string; nom: string };
}

export default function IncidentsPage() {
    const [incidents, setIncidents] = useState<Incident[]>([]);
    const [actifs, setActifs] = useState<any[]>([]);
    const [menaces, setMenaces] = useState<any[]>([]);
    const [utilisateurs, setUtilisateurs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filterStatut, setFilterStatut] = useState("");
    const [filterSeverite, setFilterSeverite] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [formData, setFormData] = useState({
        titre: "", description: "", categorie: "", severite: "MODERE",
        dateDetection: "", actifId: "", menaceId: "", declarePar: "",
        responsable: "", impact: "", actionImmediate: "",
    });

    const fetchData = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const [incRes, actRes, menRes, usrRes] = await Promise.all([
                fetch(`${apiUrl}/incident`),
                fetch(`${apiUrl}/actif-informationnel`),
                fetch(`${apiUrl}/menace`),
                fetch(`${apiUrl}/utilisateur`),
            ]);
            if (incRes.ok) setIncidents(await incRes.json());
            if (actRes.ok) setActifs(await actRes.json());
            if (menRes.ok) setMenaces(await menRes.json());
            if (usrRes.ok) setUtilisateurs(await usrRes.json());
        } catch (error) { console.error("Erreur:", error); } finally { setLoading(false); }
    };

    useEffect(() => {
        fetchData();
        // Pre-fill declarePar from localStorage
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            const u = JSON.parse(storedUser);
            setFormData(prev => ({ ...prev, declarePar: `${u.Prenoms || ''} ${u.Nom || ''}`.trim() }));
        }
    }, []);

    const filteredList = incidents.filter(el => {
        const matchSearch = el.titre?.toLowerCase().includes(search.toLowerCase()) ||
            el.description?.toLowerCase().includes(search.toLowerCase());
        const matchStatut = !filterStatut || el.statut === filterStatut;
        const matchSeverite = !filterSeverite || el.severite === filterSeverite;
        return matchSearch && matchStatut && matchSeverite;
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        const payload = {
            ...formData,
            actifId: formData.actifId || null,
            menaceId: formData.menaceId || null,
            dateDetection: formData.dateDetection || null,
        };
        try {
            const res = await fetch(`${apiUrl}/incident`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            if (res.ok) { setIsModalOpen(false); fetchData(); resetForm(); }
        } catch (error) { console.error("Erreur:", error); }
    };

    const resetForm = () => {
        const storedUser = localStorage.getItem("user");
        const declarePar = storedUser ? `${JSON.parse(storedUser).Prenoms || ''} ${JSON.parse(storedUser).Nom || ''}`.trim() : "";
        setFormData({ titre: "", description: "", categorie: "", severite: "MODERE", dateDetection: "", actifId: "", menaceId: "", declarePar, responsable: "", impact: "", actionImmediate: "" });
    };

    const handleDelete = async (id: string) => {
        if (confirm("Supprimer cet incident ?")) {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try { const res = await fetch(`${apiUrl}/incident/${id}`, { method: 'DELETE' }); if (res.ok) fetchData(); } catch (error) { console.error(error); }
        }
    };

    const severiteStyle: Record<string, string> = {
        CRITIQUE: "bg-red-100 text-red-700 border-red-200",
        MAJEUR: "bg-orange-100 text-orange-700 border-orange-200",
        MODERE: "bg-amber-100 text-amber-700 border-amber-200",
        MINEUR: "bg-emerald-100 text-emerald-700 border-emerald-200",
    };

    const statutStyle: Record<string, string> = {
        DECLARE: "bg-blue-100 text-blue-700",
        EN_COURS: "bg-amber-100 text-amber-700",
        ESCALADE: "bg-red-100 text-red-700",
        RESOLU: "bg-emerald-100 text-emerald-700",
        CLOS: "bg-slate-100 text-slate-500",
    };

    const statutLabels: Record<string, string> = {
        DECLARE: "Déclaré",
        EN_COURS: "En cours",
        ESCALADE: "Escaladé",
        RESOLU: "Résolu",
        CLOS: "Clos",
    };

    // Stats
    const ouverts = incidents.filter(i => ['DECLARE', 'EN_COURS', 'ESCALADE'].includes(i.statut)).length;
    const critiques = incidents.filter(i => i.severite === 'CRITIQUE' && i.statut !== 'CLOS').length;

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Gestion des Incidents</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Déclarer, suivre et résoudre les incidents de sécurité.</p>
                </div>
                <button onClick={() => { resetForm(); setIsModalOpen(true); }} className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95">
                    <Plus size={18} /> Déclarer un incident
                </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total</p>
                    <p className="text-2xl font-black text-slate-900 mt-1">{incidents.length}</p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                    <p className="text-xs font-bold text-amber-500 uppercase tracking-wider">Ouverts</p>
                    <p className="text-2xl font-black text-amber-600 mt-1">{ouverts}</p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                    <p className="text-xs font-bold text-red-500 uppercase tracking-wider">Critiques actifs</p>
                    <p className="text-2xl font-black text-red-600 mt-1">{critiques}</p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                    <p className="text-xs font-bold text-emerald-500 uppercase tracking-wider">Résolus / Clos</p>
                    <p className="text-2xl font-black text-emerald-600 mt-1">{incidents.filter(i => ['RESOLU', 'CLOS'].includes(i.statut)).length}</p>
                </div>
            </div>

            {/* Filters + Table */}
            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex flex-wrap gap-3 items-center bg-slate-50/50">
                    <div className="relative w-72 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                        <input type="text" placeholder="Rechercher..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm" />
                    </div>
                    <select value={filterStatut} onChange={(e) => setFilterStatut(e.target.value)} className="px-3 py-2.5 bg-white rounded-lg text-sm font-medium border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20">
                        <option value="">Tous les statuts</option>
                        <option value="DECLARE">Déclaré</option>
                        <option value="EN_COURS">En cours</option>
                        <option value="ESCALADE">Escaladé</option>
                        <option value="RESOLU">Résolu</option>
                        <option value="CLOS">Clos</option>
                    </select>
                    <select value={filterSeverite} onChange={(e) => setFilterSeverite(e.target.value)} className="px-3 py-2.5 bg-white rounded-lg text-sm font-medium border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20">
                        <option value="">Toutes sévérités</option>
                        <option value="CRITIQUE">Critique</option>
                        <option value="MAJEUR">Majeur</option>
                        <option value="MODERE">Modéré</option>
                        <option value="MINEUR">Mineur</option>
                    </select>
                    <div className="ml-auto text-sm font-bold text-slate-400">{filteredList.length} incident{filteredList.length !== 1 ? 's' : ''}</div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Incident</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Sévérité</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Statut</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Actif</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Date</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={6} className="py-12 text-center text-slate-400 font-medium">Chargement...</td></tr>
                            ) : filteredList.length === 0 ? (
                                <tr><td colSpan={6} className="py-12 text-center text-slate-400 font-medium">Aucun incident.</td></tr>
                            ) : (
                                filteredList.map((inc) => (
                                    <tr key={inc.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${inc.severite === 'CRITIQUE' ? 'bg-red-50 text-red-500' : inc.severite === 'MAJEUR' ? 'bg-orange-50 text-orange-500' : 'bg-amber-50 text-amber-500'}`}>
                                                    <AlertOctagon size={18} />
                                                </div>
                                                <div>
                                                    <span className="font-bold text-slate-800 text-sm block">{inc.titre || '-'}</span>
                                                    <span className="text-xs text-slate-400">{inc.categorie || '-'}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-black border ${severiteStyle[inc.severite] || 'bg-slate-100 text-slate-600'}`}>
                                                {inc.severite}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-black ${statutStyle[inc.statut] || 'bg-slate-100 text-slate-500'}`}>
                                                {statutLabels[inc.statut] || inc.statut}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-sm text-slate-500">{inc.actif?.nom || '-'}</td>
                                        <td className="py-4 px-6 text-sm text-slate-500">{inc.dateDeclaration ? new Date(inc.dateDeclaration).toLocaleDateString() : '-'}</td>
                                        <td className="py-4 px-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link href={`/incidents/${inc.id}`} className="p-2 text-slate-400 hover:text-[#6b25f3] hover:bg-indigo-50 rounded-lg transition-colors">
                                                    <Eye size={16} />
                                                </Link>
                                                <button onClick={() => handleDelete(inc.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Declaration Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
                        <div className="px-6 py-5 border-b border-slate-100 sticky top-0 bg-white z-10">
                            <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                                <ShieldAlert size={20} className="text-red-500" />
                                Déclarer un incident
                            </h3>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="md:col-span-2 space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Titre de l'incident *</label>
                                    <input type="text" required value={formData.titre} onChange={(e) => setFormData({ ...formData, titre: e.target.value })} placeholder="Ex: Tentative d'intrusion sur le serveur web" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400" />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Catégorie</label>
                                    <select value={formData.categorie} onChange={(e) => setFormData({ ...formData, categorie: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent">
                                        <option value="">Sélectionner...</option>
                                        <option value="Cyberattaque">Cyberattaque</option>
                                        <option value="Fuite de données">Fuite de données</option>
                                        <option value="Panne système">Panne système</option>
                                        <option value="Erreur humaine">Erreur humaine</option>
                                        <option value="Violation de politique">Violation de politique</option>
                                        <option value="Accès non autorisé">Accès non autorisé</option>
                                        <option value="Autre">Autre</option>
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Sévérité *</label>
                                    <select required value={formData.severite} onChange={(e) => setFormData({ ...formData, severite: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent">
                                        <option value="MINEUR">Mineur</option>
                                        <option value="MODERE">Modéré</option>
                                        <option value="MAJEUR">Majeur</option>
                                        <option value="CRITIQUE">Critique</option>
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Actif concerné</label>
                                    <select value={formData.actifId} onChange={(e) => setFormData({ ...formData, actifId: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent">
                                        <option value="">Aucun / Non identifié</option>
                                        {actifs.map(a => <option key={a.id} value={a.id}>{a.nom}</option>)}
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Menace associée</label>
                                    <select value={formData.menaceId} onChange={(e) => setFormData({ ...formData, menaceId: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent">
                                        <option value="">Aucune</option>
                                        {menaces.map(m => <option key={m.id} value={m.id}>{m.nom} ({m.categorie})</option>)}
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Date de détection</label>
                                    <input type="datetime-local" value={formData.dateDetection} onChange={(e) => setFormData({ ...formData, dateDetection: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all" />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Responsable traitement</label>
                                    <select value={formData.responsable} onChange={(e) => setFormData({ ...formData, responsable: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent">
                                        <option value="">Selectionner un responsable...</option>
                                        {utilisateurs.map(u => <option key={u.id} value={u.email}>{u.email} ({u.npi})</option>)}
                                    </select>
                                </div>

                                <div className="md:col-span-2 space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Description détaillée *</label>
                                    <textarea required value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Décrivez l'incident en détail..." rows={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all placeholder:text-slate-400 resize-none"></textarea>
                                </div>

                                <div className="md:col-span-2 space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Impact observé</label>
                                    <textarea value={formData.impact} onChange={(e) => setFormData({ ...formData, impact: e.target.value })} placeholder="Impact sur les services, données, utilisateurs..." rows={2} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all placeholder:text-slate-400 resize-none"></textarea>
                                </div>

                                <div className="md:col-span-2 space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Action immédiate prise</label>
                                    <textarea value={formData.actionImmediate} onChange={(e) => setFormData({ ...formData, actionImmediate: e.target.value })} placeholder="Mesures prises immédiatement..." rows={2} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all placeholder:text-slate-400 resize-none"></textarea>
                                </div>
                            </div>

                            <div className="mt-8 flex gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm">Annuler</button>
                                <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/20 hover:-translate-y-0.5 transition-all text-sm">Déclarer l'incident</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
