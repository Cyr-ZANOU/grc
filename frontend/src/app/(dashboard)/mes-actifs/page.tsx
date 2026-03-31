"use client";

import { useState, useEffect } from "react";
import { Briefcase, Search, Activity, ShieldCheck, Calendar, Type, ClipboardList, Wrench, AlertTriangle, PlayCircle, ChevronDown, BarChart3, TrendingUp, Filter, X, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface AffectationActif {
    id: string;
    dateDebut: string;
    dateFin: string | null;
    utilisateur: { id: string; email: string; npi: string };
    role: { id: string; nom: string };
    actif: { id: string; nom: string; description: string; type: string; organisation?: { id: string; nom: string } };
}

interface AssetEvalData {
    actifId: string;
    criticite: { scoreGlobal: number | null; niveauRisque: string | null; statut: string } | null;
    conformite: { tauxConformite: number | null; niveauConformite: string | null; statut: string } | null;
    risque: { scoreGlobal: number | null; niveauRisque: string | null; statut: string } | null;
}

export default function MesActifsPage() {
    const router = useRouter();
    const [mesActifs, setMesActifs] = useState<AffectationActif[]>([]);
    const [evalData, setEvalData] = useState<Record<string, AssetEvalData>>({});
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("");
    const [filterCriticite, setFilterCriticite] = useState("");
    const [filterConformite, setFilterConformite] = useState("");
    const [showFilters, setShowFilters] = useState(false);
    const [user, setUser] = useState<any>(null);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (!storedUser) { router.push("/"); return; }
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);

        const fetchData = async () => {
            try {
                const res = await fetch(`${apiUrl}/affectation-actif`);
                if (!res.ok) return;
                const allAffectations: AffectationActif[] = await res.json();
                const myAssignments = allAffectations.filter(a =>
                    a.utilisateur?.npi === parsedUser.NPI || a.utilisateur?.email === parsedUser.Email
                );
                setMesActifs(myAssignments);

                // Fetch eval data for each unique asset
                const uniqueActifIds = [...new Set(myAssignments.map(a => a.actif?.id).filter(Boolean))];
                const evalResults: Record<string, AssetEvalData> = {};

                await Promise.all(uniqueActifIds.map(async (actifId) => {
                    const entry: AssetEvalData = { actifId, criticite: null, conformite: null, risque: null };
                    try {
                        const [critRes, confRes, risqueRes] = await Promise.all([
                            fetch(`${apiUrl}/evaluation-criticite/actif/${actifId}`),
                            fetch(`${apiUrl}/evaluation-conformite/actif/${actifId}`),
                            fetch(`${apiUrl}/evaluation-risque/actif/${actifId}`),
                        ]);
                        if (critRes.ok) {
                            const crits = await critRes.json();
                            const validated = crits.find((e: any) => e.statut === 'VALIDEE');
                            if (validated) entry.criticite = { scoreGlobal: validated.scoreGlobal, niveauRisque: validated.niveauRisque, statut: validated.statut };
                            else if (crits.length > 0) entry.criticite = { scoreGlobal: null, niveauRisque: null, statut: crits[0].statut };
                        }
                        if (confRes.ok) {
                            const confs = await confRes.json();
                            const validated = confs.find((e: any) => e.statut === 'VALIDEE');
                            if (validated) entry.conformite = { tauxConformite: validated.tauxConformite, niveauConformite: validated.niveauConformite, statut: validated.statut };
                            else if (confs.length > 0) entry.conformite = { tauxConformite: null, niveauConformite: null, statut: confs[0].statut };
                        }
                        if (risqueRes.ok) {
                            const risques = await risqueRes.json();
                            const validated = risques.find((e: any) => e.statut === 'VALIDEE');
                            if (validated) entry.risque = { scoreGlobal: validated.scoreGlobal, niveauRisque: validated.niveauRisque, statut: validated.statut };
                            else if (risques.length > 0) entry.risque = { scoreGlobal: null, niveauRisque: null, statut: risques[0].statut };
                        }
                    } catch { }
                    evalResults[actifId] = entry;
                }));
                setEvalData(evalResults);
            } catch (error) {
                console.error("Erreur:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [router, apiUrl]);

    const getCriticiteStyle = (niveau: string | null) => {
        switch (niveau) {
            case 'Critique': return { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' };
            case 'Élevé': return { color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' };
            case 'Significatif': return { color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' };
            case 'Modéré': return { color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' };
            case 'Faible': return { color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' };
            default: return { color: 'text-slate-400', bg: 'bg-slate-50', border: 'border-slate-200' };
        }
    };

    const getConformiteStyle = (niveau: string | null) => {
        switch (niveau) {
            case 'Conforme Avancé': return { color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' };
            case 'Conforme': return { color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' };
            case 'Partiellement Conforme': return { color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' };
            case 'Non Conforme': return { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' };
            default: return { color: 'text-slate-400', bg: 'bg-slate-50', border: 'border-slate-200' };
        }
    };

    const getRisqueStyle = (niveau: string | null) => {
        switch (niveau) {
            case 'Critique': return { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' };
            case 'Élevé': return { color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' };
            case 'Modéré': return { color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' };
            case 'Faible': return { color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' };
            default: return { color: 'text-slate-400', bg: 'bg-slate-50', border: 'border-slate-200' };
        }
    };

    // Extraire les types uniques pour le filtre
    const typesUniques = [...new Set(mesActifs.map(a => a.actif?.type).filter(Boolean))];

    const filteredList = mesActifs.filter(a => {
        const matchSearch = !search ||
            a.actif?.nom?.toLowerCase().includes(search.toLowerCase()) ||
            a.actif?.type?.toLowerCase().includes(search.toLowerCase()) ||
            a.role?.nom?.toLowerCase().includes(search.toLowerCase()) ||
            a.actif?.organisation?.nom?.toLowerCase().includes(search.toLowerCase());
        const matchType = !filterType || a.actif?.type === filterType;
        const evalInfo = evalData[a.actif?.id];
        const matchCriticite = !filterCriticite || evalInfo?.criticite?.niveauRisque === filterCriticite;
        const matchConformite = !filterConformite || evalInfo?.conformite?.niveauConformite === filterConformite;
        return matchSearch && matchType && matchCriticite && matchConformite;
    });

    const hasActiveFilters = filterType || filterCriticite || filterConformite;

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Mes Actifs</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">{filteredList.length} actif(s) assigné(s)</p>
                </div>
            </div>

            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50">
                {/* Barre de recherche et filtres */}
                <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                    <div className="flex items-center gap-3">
                        <div className="relative flex-1 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Rechercher par nom, type, rôle, organisation..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm"
                            />
                        </div>
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold border transition-all ${showFilters || hasActiveFilters ? 'bg-[#6b25f3] text-white border-[#6b25f3]' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                        >
                            <Filter size={16} />
                            Filtres
                            {hasActiveFilters && <span className="w-2 h-2 bg-white rounded-full"></span>}
                        </button>
                    </div>

                    {/* Filtres dépliables */}
                    {showFilters && (
                        <div className="mt-4 flex flex-wrap gap-3 items-center animate-in fade-in slide-in-from-top-2 duration-300">
                            <select value={filterType} onChange={e => setFilterType(e.target.value)} className="px-3 py-2 rounded-lg text-sm font-medium border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20">
                                <option value="">Tous les types</option>
                                {typesUniques.map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                            <select value={filterCriticite} onChange={e => setFilterCriticite(e.target.value)} className="px-3 py-2 rounded-lg text-sm font-medium border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20">
                                <option value="">Toutes criticités</option>
                                <option value="Critique">Critique</option>
                                <option value="Élevé">Élevé</option>
                                <option value="Significatif">Significatif</option>
                                <option value="Modéré">Modéré</option>
                                <option value="Faible">Faible</option>
                            </select>
                            <select value={filterConformite} onChange={e => setFilterConformite(e.target.value)} className="px-3 py-2 rounded-lg text-sm font-medium border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20">
                                <option value="">Toutes conformités</option>
                                <option value="Conforme Avancé">Conforme Avancé</option>
                                <option value="Conforme">Conforme</option>
                                <option value="Partiellement Conforme">Partiellement Conforme</option>
                                <option value="Non Conforme">Non Conforme</option>
                            </select>
                            {hasActiveFilters && (
                                <button onClick={() => { setFilterType(""); setFilterCriticite(""); setFilterConformite(""); }} className="flex items-center gap-1 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg transition-all">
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
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Actif</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Type</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Rôle</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase text-center">Criticite</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase text-center">Risque</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase text-center">Conformite</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase text-center">Statut</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={8} className="py-12 text-center text-slate-400 font-medium animate-pulse">Chargement en cours...</td></tr>
                            ) : filteredList.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="py-12">
                                        <div className="flex flex-col items-center justify-center text-center">
                                            <div className="w-16 h-16 bg-[#f8f5ff] rounded-2xl flex items-center justify-center text-[#6b25f3] mb-4">
                                                <Briefcase size={32} />
                                            </div>
                                            <h3 className="text-lg font-bold text-slate-800 mb-2">
                                                {search || hasActiveFilters ? "Aucun actif correspondant" : "Aucun actif assigné"}
                                            </h3>
                                            <p className="text-slate-500 text-sm max-w-sm">
                                                {search || hasActiveFilters ? "Modifiez vos critères de recherche ou réinitialisez les filtres." : "Retrouvez ici tous les actifs informationnels sur lesquels vous êtes impliqués."}
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredList.map((a) => {
                                    const isActive = !a.dateFin || new Date(a.dateFin).getTime() > Date.now();
                                    const evalInfo = evalData[a.actif?.id];
                                    const critStyle = getCriticiteStyle(evalInfo?.criticite?.niveauRisque || null);
                                    const riskStyle = getRisqueStyle(evalInfo?.risque?.niveauRisque || null);
                                    const confStyle = getConformiteStyle(evalInfo?.conformite?.niveauConformite || null);

                                    return (
                                        <tr
                                            key={a.id}
                                            onClick={() => router.push(`/mes-actifs/${a.actif?.id}`)}
                                            className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group cursor-pointer"
                                        >
                                            {/* Actif */}
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-xl bg-[#eaf4ff] flex items-center justify-center text-[#6b25f3] shrink-0">
                                                        <Activity size={16} />
                                                    </div>
                                                    <div>
                                                        <span className="font-bold text-slate-800 text-sm block">{a.actif?.nom || '-'}</span>
                                                        {a.actif?.organisation?.nom && <span className="text-slate-400 text-xs block">{a.actif.organisation.nom}</span>}
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Type */}
                                            <td className="py-4 px-6">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-semibold text-xs bg-slate-100 text-slate-600">
                                                    {a.actif?.type || 'Inconnu'}
                                                </span>
                                            </td>

                                            {/* Rôle */}
                                            <td className="py-4 px-6">
                                                <span className="text-slate-700 font-bold text-sm">{a.role?.nom || 'Sans rôle'}</span>
                                            </td>

                                            {/* Criticité */}
                                            <td className="py-4 px-6 text-center">
                                                {evalInfo?.criticite?.niveauRisque ? (
                                                    <div className="flex flex-col items-center gap-1">
                                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-black uppercase tracking-wide ${critStyle.bg} ${critStyle.color} border ${critStyle.border}`}>
                                                            {evalInfo.criticite.niveauRisque}
                                                        </span>
                                                        <span className="text-xs font-bold text-slate-400">{evalInfo.criticite.scoreGlobal}/5</span>
                                                    </div>
                                                ) : (
                                                    <span className="text-xs font-bold text-slate-300 uppercase">
                                                        {evalInfo?.criticite ? 'En cours' : 'Non évalué'}
                                                    </span>
                                                )}
                                            </td>

                                            {/* Risque */}
                                            <td className="py-4 px-6 text-center">
                                                {evalInfo?.risque?.niveauRisque ? (
                                                    <div className="flex flex-col items-center gap-1">
                                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-black uppercase tracking-wide ${riskStyle.bg} ${riskStyle.color} border ${riskStyle.border}`}>
                                                            {evalInfo.risque.niveauRisque}
                                                        </span>
                                                        <span className="text-xs font-bold text-slate-400">{evalInfo.risque.scoreGlobal}</span>
                                                    </div>
                                                ) : (
                                                    <span className="text-xs font-bold text-slate-300 uppercase">
                                                        {evalInfo?.risque ? 'En cours' : 'Non evalue'}
                                                    </span>
                                                )}
                                            </td>

                                            {/* Conformite */}
                                            <td className="py-4 px-6 text-center">
                                                {evalInfo?.conformite?.niveauConformite ? (
                                                    <div className="flex flex-col items-center gap-1">
                                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-black uppercase tracking-wide ${confStyle.bg} ${confStyle.color} border ${confStyle.border}`}>
                                                            {evalInfo.conformite.niveauConformite}
                                                        </span>
                                                        <span className="text-xs font-bold text-slate-400">{Math.round(evalInfo.conformite.tauxConformite!)}%</span>
                                                    </div>
                                                ) : (
                                                    <span className="text-xs font-bold text-slate-300 uppercase">
                                                        {evalInfo?.conformite ? 'En cours' : 'Non évalué'}
                                                    </span>
                                                )}
                                            </td>

                                            {/* Statut */}
                                            <td className="py-4 px-6 text-center">
                                                {isActive ? (
                                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold text-xs uppercase tracking-wide bg-green-50 text-green-600">
                                                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Actif
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center px-2.5 py-1 rounded-full font-bold text-xs uppercase tracking-wide bg-slate-100 text-slate-500">Expiré</span>
                                                )}
                                            </td>

                                            {/* Actions */}
                                            <td className="py-4 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                                                <div className="flex items-center justify-end gap-1.5">
                                                    <Link href={`/mes-actifs/${a.actif?.id}/criticite`} title="Criticite" className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors">
                                                        <AlertTriangle size={16} />
                                                    </Link>
                                                    <Link href={`/mes-actifs/${a.actif?.id}/risque`} title="Risques" className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                                        <ShieldAlert size={16} />
                                                    </Link>
                                                    <Link href={`/mes-actifs/${a.actif?.id}/conformite`} title="Conformite" className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                                        <ClipboardList size={16} />
                                                    </Link>
                                                    <Link href={`/mes-actifs/${a.actif?.id}/conformite/mise-en-conformite`} title="Mise en conformite" className="p-2 text-slate-400 hover:text-[#6b25f3] hover:bg-[#f8f5ff] rounded-lg transition-colors">
                                                        <Wrench size={16} />
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
