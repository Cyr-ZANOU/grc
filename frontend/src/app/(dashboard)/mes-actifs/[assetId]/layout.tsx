"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    ClipboardCheck,
    Activity,
    ChevronRight,
    Building2,
    ShieldCheck,
    Info
} from "lucide-react";

export default function AssetLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{ assetId: string }>;
}) {
    const { assetId } = React.use(params);
    const pathname = usePathname();
    const [asset, setAsset] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAssetBasic = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
                const res = await fetch(`${apiUrl}/actif-informationnel/${assetId}`);
                if (res.ok) {
                    const data = await res.json();
                    setAsset(data);
                }
            } catch (error) {
                console.error("Erreur chargement asset layout:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAssetBasic();
    }, [assetId]);

    const tabs = [
        {
            id: "dashboard",
            label: "Tableau de Bord",
            icon: LayoutDashboard,
            href: `/mes-actifs/${assetId}`,
            color: "text-[#6b25f3]",
            accent: "bg-[#6b25f3]"
        },
        {
            id: "conformite",
            label: "Conformité",
            icon: ClipboardCheck,
            href: `/mes-actifs/${assetId}/conformite`,
            color: "text-emerald-500",
            accent: "bg-emerald-500"
        },
        {
            id: "criticite",
            label: "Criticité",
            icon: Activity,
            href: `/mes-actifs/${assetId}/criticite`,
            color: "text-rose-500",
            accent: "bg-rose-500"
        }
    ];

    return (
        <div className="flex flex-col h-full animate-in fade-in duration-700">
            {/* Unified Premium Header */}
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden mb-8">
                {/* Header Content */}
                <div className="px-10 pt-10 pb-6">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-3 text-slate-400 text-xs font-black uppercase tracking-widest mb-6">
                        <Link href="/mes-actifs" className="hover:text-[#6b25f3] transition-colors">Mes Actifs</Link>
                        <ChevronRight size={14} className="opacity-50" />
                        <span className="text-slate-800">{loading ? "..." : (asset?.organisation?.nom || "Organisation inconnue")}</span>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
                        <div className="flex items-start gap-6">
                            <div className="w-16 h-16 rounded-[1.5rem] bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#6b25f3] shadow-inner shrink-0">
                                <ShieldCheck size={32} />
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center gap-3">
                                    <h2 className="text-4xl font-black text-slate-900 tracking-tightest">
                                        {loading ? <div className="h-10 w-48 bg-slate-100 animate-pulse rounded-lg"></div> : (asset?.nom || "Actif Inconnu")}
                                    </h2>
                                    {!loading && asset?.type && (
                                        <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-[10px] font-black uppercase tracking-widest border border-slate-200">
                                            {asset.type}
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center gap-4 text-slate-400 font-bold text-sm">
                                    <div className="flex items-center gap-1.5 hover:text-slate-600 transition-colors">
                                        <Building2 size={16} className="text-[#6b25f3]/60" />
                                        <span>{loading ? "Chargement..." : (asset?.organisation?.nom || "Sans organisation")}</span>
                                    </div>
                                    <span className="opacity-20">|</span>
                                    <div className="flex items-center gap-1.5 max-w-md truncate">
                                        <Info size={16} className="text-slate-300" />
                                        <span className="text-xs font-medium text-slate-400 italic">
                                            {loading ? "..." : (asset?.description || "Pas de description")}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Tabs - Fixed and Stable */}
                    <div className="flex items-end gap-1 border-b border-slate-50">
                        {tabs.map((tab) => {
                            const isActive = pathname === tab.href;
                            const Icon = tab.icon;
                            return (
                                <Link
                                    key={tab.id}
                                    href={tab.href}
                                    className={`group relative flex items-center gap-3 px-8 py-5 transition-all duration-300 rounded-t-[1.5rem] ${isActive
                                        ? `bg-slate-50 ${tab.color} text-[15px] font-black`
                                        : "text-slate-400 hover:text-slate-600 hover:bg-slate-50/50 text-[15px] font-bold"
                                        }`}
                                >
                                    <Icon size={18} className={isActive ? tab.color : "text-slate-300 group-hover:text-slate-500 transition-colors"} />
                                    <span>{tab.label}</span>

                                    {/* Active Indicator Bar */}
                                    <div className={`absolute bottom-0 left-0 right-0 h-1 transition-all duration-500 ${isActive ? `${tab.accent} opacity-100 scale-x-100` : "bg-transparent opacity-0 scale-x-0"
                                        } rounded-t-full`} />
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Content Container */}
            <div className="flex-1 overflow-y-auto px-1">
                {children}
            </div>
        </div>
    );
}
