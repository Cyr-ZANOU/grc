"use client";

import { useState, useEffect, useCallback } from "react";
import {
    Search, Filter, X, History, Plus, Pencil, Trash2, ChevronDown, ChevronRight, Clock,
    ChevronLeft, ChevronsLeft, ChevronsRight, User
} from "lucide-react";

interface AuditLog {
    _id: string;
    entityName: string;
    action: string;
    userName: string;
    before?: any;
    after?: any;
    createdAt: string;
}

interface PaginatedResponse {
    data: AuditLog[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export default function JournalAuditPage() {
    const [response, setResponse] = useState<PaginatedResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filterAction, setFilterAction] = useState("");
    const [filterEntity, setFilterEntity] = useState("");
    const [showFilters, setShowFilters] = useState(false);
    const [expandedLog, setExpandedLog] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [entities, setEntities] = useState<string[]>([]);
    const limit = 15;

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";

    const fetchLogs = useCallback(async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams({ page: String(page), limit: String(limit) });
            if (filterAction) params.set('action', filterAction);
            if (filterEntity) params.set('entityName', filterEntity);
            if (search) params.set('search', search);

            const res = await fetch(`${apiUrl}/audit-log?${params}`);
            if (res.ok) {
                const data = await res.json();
                setResponse(data);

                // Charger les entités uniques au premier chargement
                if (entities.length === 0 && data.data?.length > 0) {
                    const allRes = await fetch(`${apiUrl}/audit-log?limit=1000`);
                    if (allRes.ok) {
                        const allData = await allRes.json();
                        const unique = [...new Set(allData.data?.map((l: any) => l.entityName).filter(Boolean))] as string[];
                        setEntities(unique.sort());
                    }
                }
            }
        } catch (error) {
            console.error("Erreur chargement journal:", error);
        } finally {
            setLoading(false);
        }
    }, [apiUrl, page, filterAction, filterEntity, search, entities.length]);

    useEffect(() => { fetchLogs(); }, [fetchLogs]);

    // Debounce search
    const [searchTimeout, setSearchTimeout] = useState<any>(null);
    const handleSearch = (value: string) => {
        setSearch(value);
        if (searchTimeout) clearTimeout(searchTimeout);
        setSearchTimeout(setTimeout(() => { setPage(1); }, 400));
    };

    const getActionStyle = (action: string) => {
        switch (action) {
            case 'INSERT': return { label: 'Création', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', icon: Plus };
            case 'UPDATE': return { label: 'Modification', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', icon: Pencil };
            case 'DELETE': return { label: 'Suppression', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', icon: Trash2 };
            default: return { label: action, color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200', icon: History };
        }
    };

    const logs = response?.data || [];
    const totalPages = response?.totalPages || 1;
    const total = response?.total || 0;
    const hasActiveFilters = filterAction || filterEntity;

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Journal d'audit</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">{total} entrée(s) au total</p>
                </div>
            </div>

            <div className="bg-white rounded-[1.25rem] shadow-sm border border-slate-100/50">
                {/* Barre de recherche */}
                <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                    <div className="flex items-center gap-3">
                        <div className="relative flex-1 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Rechercher par entité, utilisateur, nom..."
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 shadow-sm"
                            />
                        </div>
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold border transition-all ${showFilters || hasActiveFilters ? 'bg-[#6b25f3] text-white border-[#6b25f3]' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                        >
                            <Filter size={16} /> Filtres
                        </button>
                    </div>

                    {showFilters && (
                        <div className="mt-4 flex flex-wrap gap-3 items-center animate-in fade-in slide-in-from-top-2 duration-300">
                            <select value={filterAction} onChange={e => { setFilterAction(e.target.value); setPage(1); }} className="px-3 py-2 rounded-lg text-sm font-medium border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20">
                                <option value="">Toutes les actions</option>
                                <option value="INSERT">Création</option>
                                <option value="UPDATE">Modification</option>
                                <option value="DELETE">Suppression</option>
                            </select>
                            <select value={filterEntity} onChange={e => { setFilterEntity(e.target.value); setPage(1); }} className="px-3 py-2 rounded-lg text-sm font-medium border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20">
                                <option value="">Toutes les entités</option>
                                {entities.map(e => <option key={e} value={e}>{e}</option>)}
                            </select>
                            {hasActiveFilters && (
                                <button onClick={() => { setFilterAction(""); setFilterEntity(""); setPage(1); }} className="flex items-center gap-1 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg">
                                    <X size={14} /> Réinitialiser
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* Tableau */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Date</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Utilisateur</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Action</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Entité</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Détail</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase text-right">Voir</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={6} className="py-12 text-center text-slate-400 font-medium animate-pulse">Chargement...</td></tr>
                            ) : logs.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="py-12 text-center">
                                        <History className="mx-auto text-slate-200 mb-3" size={40} />
                                        <p className="text-slate-400 text-sm">Aucune entrée trouvée</p>
                                    </td>
                                </tr>
                            ) : (
                                logs.map((log) => {
                                    const style = getActionStyle(log.action);
                                    const ActionIcon = style.icon;
                                    const isExpanded = expandedLog === log._id;
                                    const displayName = log.after?.nom || log.after?.name || log.after?.email || log.after?.questions || '';

                                    return (
                                        <tr key={log._id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                                                    <Clock size={12} className="text-slate-400" />
                                                    {new Date(log.createdAt).toLocaleString('fr-FR')}
                                                </div>
                                            </td>
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-7 h-7 rounded-lg bg-[#f8f5ff] flex items-center justify-center text-[#6b25f3]">
                                                        <User size={14} />
                                                    </div>
                                                    <span className="text-sm font-bold text-slate-700">{log.userName || 'Système'}</span>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-black uppercase tracking-wide ${style.bg} ${style.color} border ${style.border}`}>
                                                    <ActionIcon size={10} /> {style.label}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className="text-sm font-bold text-slate-800">{log.entityName}</span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className="text-xs text-slate-400 truncate max-w-[200px] block">{displayName}</span>
                                            </td>
                                            <td className="py-4 px-6 text-right">
                                                <button
                                                    onClick={() => setExpandedLog(isExpanded ? null : log._id)}
                                                    className="p-2 rounded-lg text-slate-400 hover:text-[#6b25f3] hover:bg-[#f8f5ff] transition-all"
                                                >
                                                    {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>

                    {/* Détail expandé */}
                    {logs.map((log) => {
                        if (expandedLog !== log._id) return null;
                        return (
                            <div key={`detail-${log._id}`} className="px-6 pb-4 bg-slate-50/30 border-b border-slate-100 animate-in fade-in duration-200">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
                                    {log.before && (
                                        <div className="p-4 rounded-xl bg-red-50/50 border border-red-100">
                                            <p className="text-xs font-black text-red-400 uppercase tracking-widest mb-2">Avant</p>
                                            <pre className="text-xs text-slate-600 overflow-auto max-h-48 whitespace-pre-wrap font-mono">
                                                {JSON.stringify(log.before, null, 2)}
                                            </pre>
                                        </div>
                                    )}
                                    {log.after && (
                                        <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100">
                                            <p className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-2">
                                                {log.action === 'DELETE' ? 'Supprimé' : 'Après'}
                                            </p>
                                            <pre className="text-xs text-slate-600 overflow-auto max-h-48 whitespace-pre-wrap font-mono">
                                                {JSON.stringify(log.after, null, 2)}
                                            </pre>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/30">
                        <p className="text-xs font-bold text-slate-400">
                            Page {page} sur {totalPages} ({total} entrées)
                        </p>
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => setPage(1)}
                                disabled={page === 1}
                                className="p-2 rounded-lg text-slate-400 hover:text-[#6b25f3] hover:bg-[#f8f5ff] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                <ChevronsLeft size={16} />
                            </button>
                            <button
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="p-2 rounded-lg text-slate-400 hover:text-[#6b25f3] hover:bg-[#f8f5ff] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                <ChevronLeft size={16} />
                            </button>

                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                let pageNum: number;
                                if (totalPages <= 5) {
                                    pageNum = i + 1;
                                } else if (page <= 3) {
                                    pageNum = i + 1;
                                } else if (page >= totalPages - 2) {
                                    pageNum = totalPages - 4 + i;
                                } else {
                                    pageNum = page - 2 + i;
                                }
                                return (
                                    <button
                                        key={pageNum}
                                        onClick={() => setPage(pageNum)}
                                        className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${page === pageNum ? 'bg-[#6b25f3] text-white shadow-sm' : 'text-slate-500 hover:bg-slate-100'}`}
                                    >
                                        {pageNum}
                                    </button>
                                );
                            })}

                            <button
                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="p-2 rounded-lg text-slate-400 hover:text-[#6b25f3] hover:bg-[#f8f5ff] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                <ChevronRight size={16} />
                            </button>
                            <button
                                onClick={() => setPage(totalPages)}
                                disabled={page === totalPages}
                                className="p-2 rounded-lg text-slate-400 hover:text-[#6b25f3] hover:bg-[#f8f5ff] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                <ChevronsRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
