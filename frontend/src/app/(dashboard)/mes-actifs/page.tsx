"use client";

import { useState, useEffect } from "react";
import { Briefcase, Search, Activity, ShieldCheck, Calendar, Type, ClipboardList, Wrench, AlertTriangle, PlayCircle, MoreHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface AffectationActif {
    id: string;
    dateDebut: string;
    dateFin: string | null;
    utilisateur: {
        id: string;
        email: string;
        npi: string;
    };
    role: {
        id: string;
        nom: string;
    };
    actif: {
        id: string;
        nom: string;
        description: string;
        type: string;
    };
}

export default function MesActifsPage() {
    const router = useRouter();
    const [mesActifs, setMesActifs] = useState<AffectationActif[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);

    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const handleClickOutside = () => setOpenMenuId(null);
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (!storedUser) {
            router.push("/");
            return;
        }

        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);

        const fetchActifs = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
                const res = await fetch(`${apiUrl}/affectation-actif`);
                if (res.ok) {
                    const allAffectations: AffectationActif[] = await res.json();

                    // Filtrer pour ne garder que ceux de l'utilisateur connecté via son NPI ou Email
                    const myAssignments = allAffectations.filter(a =>
                        a.utilisateur?.npi === parsedUser.NPI ||
                        a.utilisateur?.email === parsedUser.Email
                    );

                    setMesActifs(myAssignments);
                }
            } catch (error) {
                console.error("Erreur lors de la récupération des actifs:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchActifs();
    }, [router]);

    const filteredList = mesActifs.filter(a =>
        a.actif?.nom?.toLowerCase().includes(search.toLowerCase()) ||
        a.actif?.type?.toLowerCase().includes(search.toLowerCase()) ||
        a.role?.nom?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Mes Actifs</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Consultez et gérez vos accès aux actifs du portail.</p>
                </div>
            </div>

            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="relative w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher dans mes actifs..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm"
                        />
                    </div>
                </div>

                <div>
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Actif Informationnel</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Rôle attribué</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Type</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Période d'accès</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase text-center">Statut</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions Rapides</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={6} className="py-12 text-center text-slate-400 font-medium">Chargement en cours...</td></tr>
                            ) : filteredList.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="py-12">
                                        <div className="flex flex-col items-center justify-center text-center">
                                            <div className="w-16 h-16 bg-[#f8f5ff] rounded-2xl flex items-center justify-center text-[#6b25f3] mb-4">
                                                <Briefcase size={32} />
                                            </div>
                                            <h3 className="text-lg font-bold text-slate-800 mb-2">Vous n'avez aucun actif assigné {search && 'correspondant à votre recherche'}</h3>
                                            <p className="text-slate-500 text-sm max-w-sm">
                                                Retrouvez ici tous les actifs informationnels sur lesquels vous êtes impliqués, ainsi que votre rôle et période d'accès.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredList.map((a) => {
                                    // Determines if access is active based on dates Let's assume active unless dateFin indicates otherwise
                                    const isActive = !a.dateFin || new Date(a.dateFin).getTime() > new Date().getTime();
                                    return (
                                        <tr
                                            key={a.id}
                                            onClick={() => router.push(`/mes-actifs/${a.actif?.id}`)}
                                            className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group cursor-pointer"
                                        >

                                            {/* Actif Informationnel */}
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-xl bg-[#eaf4ff] flex items-center justify-center text-[#6b25f3] shrink-0">
                                                        <Activity size={16} />
                                                    </div>
                                                    <div>
                                                        <span className="font-bold text-slate-800 text-[14.5px] block">{a.actif?.nom || '-'}</span>
                                                        {a.actif?.description && <span className="text-slate-400 text-[12px] truncate max-w-[200px] block">{a.actif.description}</span>}
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Rôle */}
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-2">
                                                    <ShieldCheck size={16} className="text-amber-500" />
                                                    <span className="text-slate-700 font-bold text-[13px]">{a.role?.nom || 'Sans rôle'}</span>
                                                </div>
                                            </td>

                                            {/* Type */}
                                            <td className="py-4 px-6">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-semibold text-[12px] bg-slate-100 text-slate-600">
                                                    <Type size={12} />
                                                    {a.actif?.type || 'Inconnu'}
                                                </span>
                                            </td>

                                            {/* Période */}
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-2 text-slate-600 font-medium text-[13px]">
                                                    <Calendar size={14} className="text-slate-400" />
                                                    {a.dateDebut ? new Date(a.dateDebut).toLocaleDateString("fr-FR") : 'N/A'}
                                                    {a.dateFin ? ` - ${new Date(a.dateFin).toLocaleDateString("fr-FR")}` : ' (Continu)'}
                                                </div>
                                            </td>

                                            {/* Statut */}
                                            <td className="py-4 px-6 text-center">
                                                {isActive ? (
                                                    <span className="inline-flex items-center gap-1 mt-1 px-2.5 py-1 rounded-full font-bold text-[11px] uppercase tracking-wide bg-green-50 text-green-600">
                                                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full shrink-0"></span> Actif
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center mt-1 px-2.5 py-1 rounded-full font-bold text-[11px] uppercase tracking-wide bg-slate-100 text-slate-500">
                                                        Expiré
                                                    </span>
                                                )}
                                            </td>

                                            {/* Actions */}
                                            <td className="py-4 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link href={`/mes-actifs/${a.actif?.id}/criticite`} title="Évaluer la criticité" className="p-2.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-colors shrink-0">
                                                        <AlertTriangle size={18} />
                                                    </Link>
                                                    <Link href={`/mes-actifs/${a.actif?.id}/conformite`} title="Évaluer la conformité" className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors shrink-0">
                                                        <ClipboardList size={18} />
                                                    </Link>
                                                    <button type="button" title="Plan de mise en conformité" className="p-2.5 text-slate-400 hover:text-[#6b25f3] hover:bg-[#f8f5ff] rounded-xl transition-colors shrink-0">
                                                        <Wrench size={18} />
                                                    </button>
                                                    <div className="w-[1px] h-5 bg-slate-200 mx-1 shrink-0"></div>
                                                    <button type="button" title="Étapes supplémentaires" className="p-2.5 text-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors shrink-0">
                                                        <PlayCircle size={18} />
                                                    </button>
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
