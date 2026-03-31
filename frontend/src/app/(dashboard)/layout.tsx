"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    Search, Bell, ChevronDown, Activity, LayoutDashboard, FileText, Building2,
    ShieldCheck, ChevronRight, Menu, X, ChevronLeft, ClipboardCheck, Target,
    Briefcase, History, Shield, ShieldAlert, AlertOctagon
} from "lucide-react";
import { usePermissions } from "@/hooks/usePermissions";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [user, setUser] = useState<any>(null);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
    const [isNotifOpen, setIsNotifOpen] = useState(false);
    const [notifications, setNotifications] = useState<any[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const { hasPermission, hasAnyPermission } = usePermissions();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (!storedUser) router.push("/");
        else setUser(JSON.parse(storedUser));
    }, [router]);

    const fetchNotifications = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const [notifRes, countRes] = await Promise.all([
                fetch(`${apiUrl}/notification/unread`),
                fetch(`${apiUrl}/notification/count`),
            ]);
            if (notifRes.ok) setNotifications(await notifRes.json());
            if (countRes.ok) { const data = await countRes.json(); setUnreadCount(typeof data === 'number' ? data : data.count || 0); }
        } catch (e) { /* notification API may not be ready yet */ }
    };

    useEffect(() => { fetchNotifications(); const interval = setInterval(fetchNotifications, 60000); return () => clearInterval(interval); }, []);

    const markAllRead = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            await fetch(`${apiUrl}/notification/mark-all-read`, { method: 'PATCH' });
            setUnreadCount(0); setNotifications(prev => prev.map(n => ({ ...n, lue: true })));
        } catch (e) {}
    };

    useEffect(() => { setIsMobileMenuOpen(false); }, [pathname]);

    const userInitials = user ? `${user.Prenoms?.[0] || ''}${user.Nom?.[0] || ''}`.toUpperCase() : "U";

    const handleMenuClick = (key: string) => {
        if (isSidebarCollapsed) {
            setIsSidebarCollapsed(false);
            setOpenMenus(prev => ({ ...prev, [key]: true }));
        } else {
            setOpenMenus(prev => ({ ...prev, [key]: !prev[key] }));
        }
    };

    const NavLink = ({ href, icon: Icon, label, exact }: { href: string; icon: any; label: string; exact?: boolean }) => {
        const isActive = exact ? pathname === href : pathname.startsWith(href);
        return (
            <Link href={href} className={`flex items-center gap-3 py-2.5 px-3 rounded-lg text-[13.5px] font-medium transition-all ${isSidebarCollapsed ? "justify-center px-2" : ""} ${isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"}`}>
                <Icon size={19} className={`shrink-0 ${isActive ? "text-indigo-600" : "text-slate-400"}`} />
                {!isSidebarCollapsed && <span className="truncate">{label}</span>}
            </Link>
        );
    };

    const NavSection = ({ icon: Icon, label, menuKey, children: items }: { icon: any; label: string; menuKey: string; children: { href: string; label: string }[] }) => {
        const isOpen = openMenus[menuKey];
        const isActive = items.some(i => pathname.startsWith(i.href));
        return (
            <div>
                <button onClick={() => handleMenuClick(menuKey)} className={`w-full flex items-center gap-3 py-2.5 px-3 rounded-lg text-[13.5px] font-medium transition-all ${isSidebarCollapsed ? "justify-center px-2" : "justify-between"} ${isActive ? "text-indigo-700" : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"}`}>
                    <div className="flex items-center gap-3">
                        <Icon size={19} className={`shrink-0 ${isActive ? "text-indigo-600" : "text-slate-400"}`} />
                        {!isSidebarCollapsed && <span className="truncate">{label}</span>}
                    </div>
                    {!isSidebarCollapsed && <ChevronRight size={15} className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-90" : ""} ${isActive ? "text-indigo-400" : "text-slate-300"}`} />}
                </button>
                {isOpen && !isSidebarCollapsed && (
                    <div className="ml-8 mt-0.5 space-y-0.5 border-l border-slate-100 pl-3">
                        {items.map(item => (
                            <Link key={item.href} href={item.href} className={`block py-2 px-3 rounded-lg text-[13px] font-medium transition-all ${pathname.startsWith(item.href) ? "text-indigo-700 bg-indigo-50/50" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}>
                                {item.label}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="flex h-screen w-full bg-slate-50 overflow-hidden">
            {isMobileMenuOpen && <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsMobileMenuOpen(false)} />}

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-white border-r border-slate-200/80 transition-all duration-200 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:relative ${isSidebarCollapsed ? "lg:w-[68px]" : "w-[260px]"}`}>
                <button className="lg:hidden absolute top-4 right-3 p-1.5 text-slate-400 hover:text-slate-700 rounded-lg" onClick={() => setIsMobileMenuOpen(false)}>
                    <X size={18} />
                </button>

                {/* Logo */}
                <div className={`h-16 flex items-center border-b border-slate-100 shrink-0 ${isSidebarCollapsed ? "justify-center px-2" : "px-5"}`}>
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shrink-0">
                            <Shield className="text-white" size={17} />
                        </div>
                        {!isSidebarCollapsed && <span className="text-[15px] font-bold text-slate-900 tracking-tight">Portail GRC</span>}
                    </div>
                </div>

                {/* Navigation - controlled by permissions */}
                <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                    {hasPermission('DASHBOARD_VIEW') && <NavLink href="/tableaudebord" icon={LayoutDashboard} label="Tableau de bord" exact />}
                    {hasPermission('ACTIF_VIEW') && <NavLink href="/mes-actifs" icon={Briefcase} label="Mes Actifs" />}
                    {hasPermission('CAMPAGNE_VIEW') && <NavLink href="/campagnes" icon={Target} label="Campagnes" exact />}

                    {hasAnyPermission('ORGANISATION_VIEW', 'ACTIF_MANAGE', 'UTILISATEUR_VIEW', 'ROLE_MANAGE', 'AFFECTATION_VIEW') && (
                        <div className="pt-4 pb-1.5">
                            {!isSidebarCollapsed && <p className="px-3 text-[10px] font-semibold text-slate-300 uppercase tracking-widest">Administration</p>}
                        </div>
                    )}

                    {hasAnyPermission('ORGANISATION_VIEW', 'ACTIF_MANAGE') && (
                        <NavSection icon={Building2} label="Perimetre" menuKey="perimetre" children={[
                            ...(hasPermission('ORGANISATION_VIEW') ? [{ href: "/organisations", label: "Organisations" }] : []),
                            ...(hasPermission('ACTIF_VIEW') ? [{ href: "/actifs", label: "Actifs" }] : []),
                        ]} />
                    )}
                    {hasAnyPermission('UTILISATEUR_VIEW', 'ROLE_MANAGE', 'AFFECTATION_VIEW') && (
                        <NavSection icon={ShieldCheck} label="Acces & Securite" menuKey="acces" children={[
                            ...(hasPermission('UTILISATEUR_VIEW') ? [{ href: "/utilisateurs", label: "Utilisateurs" }] : []),
                            ...(hasPermission('ROLE_MANAGE') ? [{ href: "/roles", label: "Roles" }, { href: "/permissions", label: "Permissions" }] : []),
                            ...(hasPermission('AFFECTATION_VIEW') ? [{ href: "/affectations", label: "Affectations" }] : []),
                        ]} />
                    )}

                    {hasAnyPermission('REFERENTIEL_VIEW', 'REF_RISQUE_VIEW') && (
                        <div className="pt-4 pb-1.5">
                            {!isSidebarCollapsed && <p className="px-3 text-[10px] font-semibold text-slate-300 uppercase tracking-widest">Referentiels</p>}
                        </div>
                    )}

                    {hasAnyPermission('REFERENTIEL_VIEW', 'EVAL_CRITICITE_VIEW') && (
                        <NavSection icon={Activity} label="Criticite" menuKey="criticite" children={[
                            { href: "/guide-criticite", label: "Guide" },
                            { href: "/grille-criticite", label: "Grille" },
                            { href: "/criticites", label: "Dimensions" },
                            { href: "/qualification-criticite", label: "Qualifications" },
                            { href: "/niveaux-criticite", label: "Niveaux" },
                        ]} />
                    )}
                    {hasAnyPermission('REF_RISQUE_VIEW', 'EVAL_RISQUE_VIEW') && (
                        <NavSection icon={ShieldAlert} label="Risques" menuKey="risques" children={[
                            { href: "/guide-risque", label: "Guide" },
                            { href: "/grille-risque", label: "Grille" },
                            { href: "/categories-menace", label: "Categories" },
                            { href: "/menaces", label: "Menaces" },
                            { href: "/echelle-probabilite", label: "Probabilites" },
                            { href: "/echelle-impact", label: "Impacts" },
                        ]} />
                    )}
                    {hasAnyPermission('REFERENTIEL_VIEW', 'EVAL_CONFORMITE_VIEW') && (
                        <NavSection icon={ClipboardCheck} label="Conformite" menuKey="conformite" children={[
                            { href: "/guide-conformite", label: "Guide" },
                            { href: "/grille-conformite", label: "Grille" },
                            { href: "/niveau-conformite", label: "Niveaux" },
                            { href: "/conformites", label: "Standards" },
                            { href: "/qualification-conformite", label: "Qualifications" },
                            { href: "/mesure-de-conformite", label: "Mesures" },
                            { href: "/etape-mesure-de-conformite", label: "Etapes mesures" },
                        ]} />
                    )}

                    {hasAnyPermission('INCIDENT_VIEW', 'DOCUMENT_VIEW', 'AUDIT_VIEW', 'RAPPORT_VIEW') && (
                        <div className="pt-4 pb-1.5">
                            {!isSidebarCollapsed && <p className="px-3 text-[10px] font-semibold text-slate-300 uppercase tracking-widest">Suivi</p>}
                        </div>
                    )}

                    {hasPermission('INCIDENT_VIEW') && <NavLink href="/incidents" icon={AlertOctagon} label="Incidents" />}
                    {hasPermission('DOCUMENT_VIEW') && <NavLink href="/documents" icon={FileText} label="Documents" />}
                    {hasPermission('AUDIT_VIEW') && <NavLink href="/journal-audit" icon={History} label="Journal d'audit" exact />}
                    {hasPermission('RAPPORT_VIEW') && <NavLink href="/rapports" icon={FileText} label="Rapports" exact />}
                </nav>

                {/* Collapse Toggle */}
                <div className="p-3 border-t border-slate-100 hidden lg:block shrink-0">
                    <button onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} className="w-full flex items-center justify-center py-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors">
                        {isSidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                    </button>
                </div>
            </aside>

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Header */}
                <header className="h-16 flex items-center justify-between px-4 md:px-6 bg-white border-b border-slate-200/80 sticky top-0 z-10 shrink-0">
                    <div className="flex items-center gap-3 flex-1">
                        <button className="lg:hidden p-1.5 text-slate-500 hover:text-slate-800 rounded-lg" onClick={() => setIsMobileMenuOpen(true)}>
                            <Menu size={22} />
                        </button>
                        <div className="relative w-full max-w-xs group hidden sm:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input type="text" placeholder="Rechercher..." className="w-full pl-9 pr-4 py-2 bg-slate-50 rounded-lg text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white border border-transparent focus:border-indigo-200 transition-all" />
                        </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                        {/* Notifications */}
                        <div className="relative">
                            <button onClick={() => { setIsNotifOpen(!isNotifOpen); setIsMenuOpen(false); }} className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
                                <Bell size={19} />
                                {unreadCount > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white px-1">{unreadCount > 9 ? '9+' : unreadCount}</span>
                                )}
                            </button>
                            {isNotifOpen && (
                                <>
                                    <div className="fixed inset-0 z-40" onClick={() => setIsNotifOpen(false)} />
                                    <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-lg shadow-slate-200/50 border border-slate-200 overflow-hidden z-50">
                                        <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center">
                                            <span className="text-sm font-bold text-slate-900">Notifications</span>
                                            {unreadCount > 0 && <button onClick={markAllRead} className="text-xs font-bold text-[#6b25f3] hover:underline">Tout marquer lu</button>}
                                        </div>
                                        <div className="max-h-80 overflow-y-auto">
                                            {notifications.length === 0 ? (
                                                <p className="text-sm text-slate-400 text-center py-8">Aucune notification</p>
                                            ) : (
                                                notifications.slice(0, 10).map((n: any) => (
                                                    <div key={n.id} className={`px-4 py-3 border-b border-slate-50 hover:bg-slate-50 transition-colors ${!n.lue ? 'bg-indigo-50/30' : ''}`}>
                                                        <div className="flex items-start gap-2">
                                                            <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.severite === 'DANGER' ? 'bg-red-500' : n.severite === 'WARNING' ? 'bg-amber-500' : 'bg-blue-500'}`}></div>
                                                            <div className="flex-1 min-w-0">
                                                                <p className="text-xs font-bold text-slate-800 truncate">{n.titre}</p>
                                                                <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{n.message}</p>
                                                                <p className="text-[10px] text-slate-300 mt-1">{n.dateCreation ? new Date(n.dateCreation).toLocaleString() : ''}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        <div className="relative">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-50 transition-colors">
                                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                                    {userInitials}
                                </div>
                                <ChevronDown size={14} className={`text-slate-400 transition-transform duration-200 hidden md:block ${isMenuOpen ? "rotate-180" : ""}`} />
                            </button>

                            {isMenuOpen && (
                                <>
                                    <div className="fixed inset-0 z-40" onClick={() => setIsMenuOpen(false)} />
                                    <div className="absolute right-0 top-12 w-52 bg-white rounded-xl shadow-lg shadow-slate-200/50 border border-slate-200 overflow-hidden z-50 animate-fade-in">
                                        <div className="px-4 py-3 border-b border-slate-100">
                                            <p className="text-sm font-semibold text-slate-900">{user ? `${user.Prenoms} ${user.Nom}` : "Utilisateur"}</p>
                                            <p className="text-xs text-slate-400 truncate">{user?.Email || ""}</p>
                                        </div>
                                        <div className="py-1">
                                            <Link href="/profil" className="block px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition-colors" onClick={() => setIsMenuOpen(false)}>Mon Profil</Link>
                                            <button className="block w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors" onClick={() => { setIsMenuOpen(false); localStorage.removeItem("user"); localStorage.removeItem("userPermissions"); router.push("/"); }}>
                                                Deconnexion
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-1 overflow-auto p-4 md:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
