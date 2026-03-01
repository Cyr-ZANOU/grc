"use client";

import { useState, useEffect } from "react";
import { Search, ShieldAlert, KeyRound } from "lucide-react";

interface Permission {
    id: string;
    nom: string;
    code: string;
    description: string;
}

export default function PermissionsPage() {
    const [permissions, setPermissions] = useState<Permission[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const fetchPermissions = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const res = await fetch(`${apiUrl}/permission`);
            if (res.ok) {
                const data = await res.json();
                setPermissions(data);
            }
        } catch (error) {
            console.error("Erreur:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPermissions();
    }, []);

    const filteredPermissions = permissions.filter(perm =>
        perm.nom?.toLowerCase().includes(search.toLowerCase()) ||
        perm.code?.toLowerCase().includes(search.toLowerCase()) ||
        perm.description?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Permissions</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Liste des actions autorisées dans l'application (Lecture seule).</p>
                </div>

                <div className="bg-amber-100 text-amber-700 px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 font-bold shadow-sm border border-amber-200">
                    <ShieldAlert size={18} /> Les permissions sont gérées par le code système.
                </div>
            </div>

            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="relative w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher une permission..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm"
                        />
                    </div>
                    <div className="text-sm font-bold text-slate-400">
                        {filteredPermissions.length} permission{filteredPermissions.length !== 1 ? 's' : ''}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase w-1/4">Nom</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase w-1/4">Code Système</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase w-2/4">Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={3} className="py-12 text-center text-slate-400 font-medium">Chargement...</td></tr>
                            ) : filteredPermissions.length === 0 ? (
                                <tr><td colSpan={3} className="py-12 text-center text-slate-400 font-medium">Aucune permission trouvée.</td></tr>
                            ) : (
                                filteredPermissions.map((perm) => (
                                    <tr key={perm.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                                                    <KeyRound size={16} />
                                                </div>
                                                <span className="font-bold text-slate-800 text-[14.5px]">{perm.nom || '-'}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="inline-flex items-center px-2 py-1 rounded bg-slate-100 border border-slate-200 font-mono text-xs text-slate-600">
                                                {perm.code || '-'}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-sm text-slate-500 font-medium">
                                            {perm.description || '-'}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
