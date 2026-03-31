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
    ShieldAlert,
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
            id: "risque",
            label: "Risques",
            icon: ShieldAlert,
            href: `/mes-actifs/${assetId}/risque`,
            color: "text-red-500",
            accent: "bg-red-500"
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
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden mb-6">
                {/* Header Content */}
                <div className="px-8 pt-8 pb-4">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold uppercase tracking-wider mb-5">
                        <Link href="/mes-actifs" className="hover:text-indigo-600 transition-colors">Mes Actifs</Link>
                        <ChevronRight size={12} className="opacity-40" />
                        <span className="text-slate-700">{loading ? "..." : (asset?.organisation?.nom || "Organisation")}</span>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-5 mb-8">
                        <div className="flex items-start gap-5">
                            <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                                <ShieldCheck size={26} />
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center gap-3">
                                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                                        {loading ? <div className="h-8 w-48 bg-slate-100 animate-pulse rounded-lg"></div> : (asset?.nom || "Actif Inconnu")}
                                    </h2>
                                    {!loading && asset?.type && (
                                        <span className="px-2.5 py-0.5 bg-slate-100 text-slate-500 rounded-md text-xs font-semibold border border-slate-200">
                                            {asset.type}
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center gap-3 text-slate-400 text-sm">
                                    <div className="flex items-center gap-1.5">
                                        <Building2 size={14} className="text-indigo-400" />
                                        <span>{loading ? "..." : (asset?.organisation?.nom || "Sans organisation")}</span>
                                    </div>
                                    {!loading && asset?.description && (
                                        <>
                                            <span className="opacity-30">|</span>
                                            <span className="text-xs text-slate-400 truncate max-w-sm">{asset.description}</span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Tabs - Fixed and Stable */}
                    <div className="flex items-end gap-0.5 border-b border-slate-100">
                        {tabs.map((tab) => {
                            const isActive = pathname === tab.href;
                            const Icon = tab.icon;
                            return (
                                <Link
                                    key={tab.id}
                                    href={tab.href}
                                    className={`group relative flex items-center gap-2.5 px-6 py-3.5 transition-all rounded-t-xl text-sm ${isActive
                                        ? `${tab.color} font-bold bg-slate-50/80`
                                        : "text-slate-400 hover:text-slate-600 hover:bg-slate-50/50 font-medium"
                                        }`}
                                >
                                    <Icon size={16} className={isActive ? tab.color : "text-slate-300 group-hover:text-slate-500 transition-colors"} />
                                    <span>{tab.label}</span>
                                    <div className={`absolute bottom-0 left-2 right-2 h-0.5 transition-all duration-300 ${isActive ? `${tab.accent} opacity-100` : "opacity-0"} rounded-t-full`} />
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
