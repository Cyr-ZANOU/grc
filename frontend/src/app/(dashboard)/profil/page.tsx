"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
    User, Mail, Hash, Shield, Briefcase, Building2, Calendar, Activity
} from "lucide-react";

export default function ProfilPage() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [affectations, setAffectations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (!storedUser) { router.push("/"); return; }
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);

        const fetchData = async () => {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const res = await fetch(`${apiUrl}/affectation-actif`);
                if (res.ok) {
                    const all = await res.json();
                    const mine = all.filter((a: any) =>
                        a.utilisateur?.npi === parsedUser.NPI || a.utilisateur?.email === parsedUser.Email
                    );
                    setAffectations(mine);
                }
            } catch { }
            setLoading(false);
        };
        fetchData();
    }, [router]);

    if (loading || !user) return <div className="p-8 text-center text-slate-400 font-medium animate-pulse">Chargement du profil...</div>;

    const initials = `${user.Prenoms?.[0] || ''}${user.Nom?.[0] || ''}`.toUpperCase();
    const activeAffectations = affectations.filter(a => !a.dateFin || new Date(a.dateFin) > new Date());
    const roles = [...new Set(affectations.map(a => a.role?.nom).filter(Boolean))];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
            {/* Header profil */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl bg-[#6b25f3] flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-purple-500/20">
                        {initials}
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight">{user.Prenoms} {user.Nom}</h2>
                        <div className="flex items-center gap-4 mt-2">
                            <span className="flex items-center gap-1.5 text-sm text-slate-500 font-medium">
                                <Mail size={14} className="text-slate-400" /> {user.Email}
                            </span>
                            <span className="flex items-center gap-1.5 text-sm text-slate-500 font-medium">
                                <Hash size={14} className="text-slate-400" /> NPI: {user.NPI}
                            </span>
                        </div>
                        {roles.length > 0 && (
                            <div className="flex items-center gap-2 mt-3">
                                {roles.map((role, i) => (
                                    <span key={i} className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wide bg-[#f8f5ff] text-[#6b25f3] border border-[#6b25f3]/10">
                                        <Shield size={10} /> {role}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Infos et actifs */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Informations personnelles */}
                <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <h4 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-3 mb-6">
                        <User className="text-[#6b25f3]" size={20} />
                        Informations
                    </h4>
                    <div className="space-y-4">
                        {[
                            { label: "Nom", value: user.Nom },
                            { label: "Prénoms", value: user.Prenoms },
                            { label: "Email", value: user.Email },
                            { label: "NPI", value: user.NPI },
                            { label: "Actifs assignés", value: activeAffectations.length },
                            { label: "Rôles", value: roles.join(", ") || "Aucun" },
                        ].map((item, i) => (
                            <div key={i} className="flex justify-between items-center py-3 border-b border-slate-50 last:border-0">
                                <span className="text-sm font-bold text-slate-400">{item.label}</span>
                                <span className="text-sm font-bold text-slate-800">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Actifs assignés */}
                <div className="lg:col-span-2 bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                    <h4 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-3 mb-6">
                        <Briefcase className="text-[#6b25f3]" size={20} />
                        Mes affectations ({activeAffectations.length})
                    </h4>

                    {activeAffectations.length === 0 ? (
                        <div className="py-12 text-center">
                            <Activity className="mx-auto text-slate-200 mb-3" size={40} />
                            <p className="text-slate-400 text-sm">Aucune affectation active</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {activeAffectations.map((aff) => (
                                <div key={aff.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 hover:bg-slate-100/50 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-[#eaf4ff] flex items-center justify-center text-[#6b25f3]">
                                            <Activity size={18} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-800">{aff.actif?.nom || '-'}</p>
                                            <div className="flex items-center gap-3 mt-0.5">
                                                {aff.actif?.organisation?.nom && (
                                                    <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                                                        <Building2 size={10} /> {aff.actif.organisation.nom}
                                                    </span>
                                                )}
                                                <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                                                    <Calendar size={10} /> Depuis {new Date(aff.dateDebut).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="px-2.5 py-1 rounded-lg text-xs font-black uppercase bg-slate-100 text-slate-500 border border-slate-200">
                                            {aff.actif?.type || '-'}
                                        </span>
                                        <span className="px-2.5 py-1 rounded-lg text-xs font-black uppercase bg-[#f8f5ff] text-[#6b25f3] border border-[#6b25f3]/10">
                                            {aff.role?.nom || '-'}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
