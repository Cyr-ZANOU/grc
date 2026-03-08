"use client";

import React, { useState, useEffect } from "react";
import { LayoutDashboard, TrendingUp, ShieldAlert, BarChart3, Activity, Settings, RefreshCw } from "lucide-react";

export default function AssetDashboardPage({ params }: { params: Promise<{ assetId: string }> }) {
    const { assetId } = React.use(params);
    const [loading, setLoading] = useState(true);
    const [asset, setAsset] = useState<any>(null);

    useEffect(() => {
        const fetchAsset = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
                const res = await fetch(`${apiUrl}/actif-informationnel/${assetId}`);
                if (res.ok) {
                    const data = await res.json();
                    setAsset(data);
                }
            } catch (error) {
                console.error("Erreur chargement actif:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAsset();
    }, [assetId]);

    const stats = [
        { label: "Niveau de Conformité", value: "-", icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-50", trend: "-" },
        { label: "Criticité (Probabilité)", value: "-", icon: ShieldAlert, color: "text-amber-500", bg: "bg-amber-50", trend: "-" },
        { label: "Nombre de Mesures", value: "-", icon: BarChart3, color: "text-blue-500", bg: "bg-blue-50", trend: "-" },
        { label: "Date de dernière évaluation", value: "-", icon: RefreshCw, color: "text-indigo-500", bg: "bg-indigo-50", trend: "-" },
    ];

    if (loading) return <div className="p-8 text-center text-slate-400 font-medium animate-pulse">Chargement du tableau de bord...</div>;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                                <stat.icon size={22} />
                            </div>
                        </div>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                        <h4 className="text-2xl font-black text-slate-900 tracking-tight mb-2">{stat.value}</h4>
                        <p className="text-[11px] font-bold text-slate-400">{stat.trend}</p>
                    </div>
                ))}
            </div>

            {/* Main Area with Empty States for now */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 min-h-[300px]">
                        <h4 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
                            <TrendingUp className="text-emerald-500" size={20} />
                            Évolution de la sécurité
                        </h4>
                        <div className="flex flex-col items-center justify-center py-10 opacity-40">
                            <BarChart3 size={64} className="text-slate-200 mb-4" />
                            <p className="text-slate-400 font-bold">Graphique d'évaluation en préparation</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="bg-[#1a1c3d] rounded-[2rem] p-8 shadow-xl border border-white/10 text-white min-h-[300px] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-125 transition-transform duration-700"></div>
                        <h4 className="text-lg font-black mb-6 flex items-center gap-2 relative z-10">
                            <ShieldAlert className="text-amber-400" size={20} />
                            Points critiques
                        </h4>
                        <ul className="space-y-4 relative z-10">
                            <li className="flex flex-col items-center justify-center py-8 opacity-40">
                                <p className="text-slate-400 font-bold text-sm text-center">Aucun point critique à afficher pour le moment.</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
