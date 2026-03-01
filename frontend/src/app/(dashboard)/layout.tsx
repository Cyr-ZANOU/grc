"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Bell, ChevronDown, User, Activity, Map, LayoutDashboard, Settings, FileText, Plus, Building2, ShieldCheck, ChevronRight, Menu, X, ChevronLeft, ClipboardCheck, Target, Briefcase, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (!storedUser) {
            router.push("/");
        } else {
            setUser(JSON.parse(storedUser));
        }
    }, [router]);

    const userInitials = user
        ? `${user.Prenoms?.charAt(0) || ''}${user.Nom?.charAt(0) || ''}`.toUpperCase()
        : "U";

    // States pour la Sidebar
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
        perimetre: false,
        acces: false,
        parametres: false,
        criticite: false,
        conformite: false,
    });

    const toggleMenu = (key: string) => {
        setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const handleMenuClick = (key: string) => {
        if (isSidebarCollapsed) {
            setIsSidebarCollapsed(false);
            setOpenMenus((prev) => ({ ...prev, [key]: true }));
        } else {
            toggleMenu(key);
        }
    };

    return (
        <div className="flex h-screen w-full bg-[#f4f7fe] text-slate-800 font-sans overflow-hidden">

            {/* Mobile Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-white border-r border-slate-100 shadow-[4px_0_24px_rgba(0,0,0,0.02)] transition-all duration-300 ease-in-out
                ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:relative
                ${isSidebarCollapsed ? "lg:w-[88px]" : "w-[280px]"}`}
            >
                {/* Mobile Close Button */}
                <button
                    className="lg:hidden absolute top-6 right-4 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-xl transition-colors z-50"
                    onClick={() => setIsMobileMenuOpen(false)}
                >
                    <X size={20} />
                </button>

                {/* Logo Area */}
                <div className={`h-20 flex items-center shrink-0 ${isSidebarCollapsed ? "justify-center px-0" : "px-8"}`}>
                    <div className="flex items-center gap-3">
                        <div className="flex gap-1 shrink-0">
                            <div className="w-2.5 h-5 bg-[#3ee0c0] rounded-sm" />
                            <div className="w-2.5 h-5 bg-[#6b25f3] rounded-sm" />
                        </div>
                        <h1 className={`text-xl font-extrabold tracking-tight text-slate-900 transition-opacity duration-300 ${isSidebarCollapsed ? "hidden opacity-0" : "block opacity-100"}`}>
                            Portail GRC
                        </h1>
                    </div>
                </div>

                {/* Action Button */}
                <div className={`mb-6 mt-2 shrink-0 ${isSidebarCollapsed ? "px-4" : "px-6"}`}>
                    <button className={`w-full bg-[#6b25f3] hover:bg-[#5b1ce0] text-white flex items-center font-semibold transition-transform hover:-translate-y-0.5 active:scale-95 shadow-lg shadow-purple-500/20 ${isSidebarCollapsed ? "py-3.5 px-0 justify-center rounded-[1rem]" : "py-3.5 px-4 justify-between rounded-xl text-sm"}`}>
                        <div className={`${isSidebarCollapsed ? "hidden" : "block"}`}>
                            Nouvelle Analyse
                        </div>
                        <Plus size={isSidebarCollapsed ? 22 : 18} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto overflow-x-hidden space-y-1.5 scrollbar-hide">
                    {/* Vue d'ensemble */}
                    <div className="px-4">
                        <Link
                            href="/tableaudebord"
                            className={`flex items-center py-3.5 rounded-2xl transition-all relative group ${isSidebarCollapsed ? "justify-center px-0" : "gap-4 px-4"} ${pathname === "/tableaudebord"
                                ? "text-[#6b25f3] font-bold bg-[#f8f5ff] shadow-sm shadow-[#6b25f3]/5"
                                : "text-slate-500 font-semibold hover:text-slate-700 hover:bg-slate-50"
                                }`}
                        >
                            {pathname === "/tableaudebord" && (
                                <div className={`absolute left-0 w-1 h-8 bg-[#6b25f3] ${isSidebarCollapsed ? "rounded-r-md -left-4" : "rounded-r-lg"}`} />
                            )}
                            <LayoutDashboard size={22} className={`shrink-0 ${pathname === "/tableaudebord" ? "text-[#6b25f3]" : "text-slate-400 group-hover:text-slate-600"}`} />
                            <span className={`text-[15.5px] whitespace-nowrap ${isSidebarCollapsed ? "hidden" : "block"}`}>
                                Vue d'ensemble
                            </span>
                        </Link>
                    </div>

                    {/* Mes Actifs */}
                    <div className="pt-2 px-4">
                        <Link
                            href="/mes-actifs"
                            className={`flex items-center py-3.5 rounded-2xl transition-all relative group ${isSidebarCollapsed ? "justify-center px-0" : "gap-4 px-4"} ${pathname === "/mes-actifs"
                                ? "text-[#6b25f3] font-bold bg-[#f8f5ff] shadow-sm shadow-[#6b25f3]/5"
                                : "text-slate-500 font-semibold hover:text-slate-700 hover:bg-slate-50"
                                }`}
                        >
                            {pathname === "/mes-actifs" && (
                                <div className={`absolute left-0 w-1 h-8 bg-[#6b25f3] ${isSidebarCollapsed ? "rounded-r-md -left-4" : "rounded-r-lg"}`} />
                            )}
                            <Briefcase size={22} className={`shrink-0 ${pathname === "/mes-actifs" ? "text-[#6b25f3]" : "text-slate-400 group-hover:text-slate-600"}`} />
                            <span className={`text-[15.5px] whitespace-nowrap ${isSidebarCollapsed ? "hidden" : "block"}`}>
                                Mes Actifs
                            </span>
                        </Link>
                    </div>

                    {/* Campagnes d'évaluation */}
                    <div className="pt-2 px-4">
                        <Link
                            href="/campagnes"
                            className={`flex items-center py-3.5 rounded-2xl transition-all relative group ${isSidebarCollapsed ? "justify-center px-0" : "gap-4 px-4"} ${pathname === "/campagnes"
                                ? "text-[#6b25f3] font-bold bg-[#f8f5ff] shadow-sm shadow-[#6b25f3]/5"
                                : "text-slate-500 font-semibold hover:text-slate-700 hover:bg-slate-50"
                                }`}
                        >
                            {pathname === "/campagnes" && (
                                <div className={`absolute left-0 w-1 h-8 bg-[#6b25f3] ${isSidebarCollapsed ? "rounded-r-md -left-4" : "rounded-r-lg"}`} />
                            )}
                            <Target size={22} className={`shrink-0 ${pathname === "/campagnes" ? "text-[#6b25f3]" : "text-slate-400 group-hover:text-slate-600"}`} />
                            <span className={`text-[15.5px] whitespace-nowrap ${isSidebarCollapsed ? "hidden" : "block"}`}>
                                Campagnes d'évaluation
                            </span>
                        </Link>
                    </div>

                    {/* Section Périmètre (Organisations & Actifs) */}
                    <div className="pt-2 px-4">
                        <button
                            onClick={() => handleMenuClick("perimetre")}
                            className={`w-full flex items-center py-3.5 rounded-2xl text-slate-500 font-semibold hover:text-slate-700 hover:bg-slate-50 transition-colors group ${isSidebarCollapsed ? "justify-center px-0" : "justify-between px-4"}`}
                        >
                            <div className={`flex items-center ${isSidebarCollapsed ? "justify-center" : "gap-4"}`}>
                                <Building2 size={22} className={`shrink-0 text-slate-400 group-hover:text-slate-600 ${openMenus.perimetre && !isSidebarCollapsed ? "text-[#6b25f3]" : ""}`} />
                                <span className={`text-[15.5px] whitespace-nowrap ${isSidebarCollapsed ? "hidden" : "block"}`}>
                                    Périmètre
                                </span>
                            </div>
                            {!isSidebarCollapsed && (
                                <ChevronRight size={18} className={`shrink-0 transition-transform duration-200 ${openMenus.perimetre ? "rotate-90 text-[#6b25f3]" : "text-slate-400"}`} />
                            )}
                        </button>

                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openMenus.perimetre && !isSidebarCollapsed ? "max-h-40 opacity-100 mt-1" : "max-h-0 opacity-0"}`}>
                            <div className="flex flex-col space-y-1 pl-14 pr-2">
                                <Link
                                    href="/organisations"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/organisations") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Organisations
                                </Link>
                                <Link
                                    href="/actifs"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/actifs") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Actifs
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Section Accès & Sécurité (Utilisateurs & Rôles) */}
                    <div className="pt-1 px-4">
                        <button
                            onClick={() => handleMenuClick("acces")}
                            className={`w-full flex items-center py-3.5 rounded-2xl text-slate-500 font-semibold hover:text-slate-700 hover:bg-slate-50 transition-colors group ${isSidebarCollapsed ? "justify-center px-0" : "justify-between px-4"}`}
                        >
                            <div className={`flex items-center ${isSidebarCollapsed ? "justify-center" : "gap-4"}`}>
                                <ShieldCheck size={22} className={`shrink-0 text-slate-400 group-hover:text-slate-600 ${openMenus.acces && !isSidebarCollapsed ? "text-[#6b25f3]" : ""}`} />
                                <span className={`text-[15.5px] whitespace-nowrap ${isSidebarCollapsed ? "hidden" : "block"}`}>
                                    Accès & Sécurité
                                </span>
                            </div>
                            {!isSidebarCollapsed && (
                                <ChevronRight size={18} className={`shrink-0 transition-transform duration-200 ${openMenus.acces ? "rotate-90 text-[#6b25f3]" : "text-slate-400"}`} />
                            )}
                        </button>

                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openMenus.acces && !isSidebarCollapsed ? "max-h-64 opacity-100 mt-1" : "max-h-0 opacity-0"}`}>
                            <div className="flex flex-col space-y-1 pl-14 pr-2">
                                <Link
                                    href="/utilisateurs"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/utilisateurs") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Utilisateurs
                                </Link>
                                <Link
                                    href="/roles"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/roles") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Rôles
                                </Link>
                                <Link
                                    href="/permissions"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/permissions") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Permissions
                                </Link>
                                <Link
                                    href="/affectations"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/affectations") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Affectations
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Section Paramètres */}
                    <div className="pt-1 px-4">
                        <button
                            onClick={() => handleMenuClick("parametres")}
                            className={`w-full flex items-center py-3.5 rounded-2xl text-slate-500 font-semibold hover:text-slate-700 hover:bg-slate-50 transition-colors group ${isSidebarCollapsed ? "justify-center px-0" : "justify-between px-4"}`}
                        >
                            <div className={`flex items-center ${isSidebarCollapsed ? "justify-center" : "gap-4"}`}>
                                <Settings size={22} className={`shrink-0 text-slate-400 group-hover:text-slate-600 ${openMenus.parametres && !isSidebarCollapsed ? "text-[#6b25f3]" : ""}`} />
                                <span className={`text-[15.5px] whitespace-nowrap ${isSidebarCollapsed ? "hidden" : "block"}`}>
                                    Paramètres
                                </span>
                            </div>
                            {!isSidebarCollapsed && (
                                <ChevronRight size={18} className={`shrink-0 transition-transform duration-200 ${openMenus.parametres ? "rotate-90 text-[#6b25f3]" : "text-slate-400"}`} />
                            )}
                        </button>

                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openMenus.parametres && !isSidebarCollapsed ? "max-h-64 opacity-100 mt-1" : "max-h-0 opacity-0"}`}>
                            <div className="flex flex-col space-y-1 pl-14 pr-2">
                                <Link
                                    href="/statuts"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/statuts") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Statut
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Section Criticité */}
                    <div className="pt-1 px-4">
                        <button
                            onClick={() => handleMenuClick("criticite")}
                            className={`w-full flex items-center py-3.5 rounded-2xl text-slate-500 font-semibold hover:text-slate-700 hover:bg-slate-50 transition-colors group ${isSidebarCollapsed ? "justify-center px-0" : "justify-between px-4"}`}
                        >
                            <div className={`flex items-center ${isSidebarCollapsed ? "justify-center" : "gap-4"}`}>
                                <Activity size={22} className={`shrink-0 text-slate-400 group-hover:text-slate-600 ${openMenus.criticite && !isSidebarCollapsed ? "text-[#6b25f3]" : ""}`} />
                                <span className={`text-[15.5px] whitespace-nowrap ${isSidebarCollapsed ? "hidden" : "block"}`}>
                                    Criticité
                                </span>
                            </div>
                            {!isSidebarCollapsed && (
                                <ChevronRight size={18} className={`shrink-0 transition-transform duration-200 ${openMenus.criticite ? "rotate-90 text-[#6b25f3]" : "text-slate-400"}`} />
                            )}
                        </button>

                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openMenus.criticite && !isSidebarCollapsed ? "max-h-64 opacity-100 mt-1" : "max-h-0 opacity-0"}`}>
                            <div className="flex flex-col space-y-1 pl-14 pr-2">
                                <Link
                                    href="/niveau-qualification-criticite"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/niveau-qualification-criticite") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Grille de Criticité
                                </Link>
                                <Link
                                    href="/criticites"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/criticites") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Criticité
                                </Link>
                                <Link
                                    href="/qualification-criticite"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/qualification-criticite") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Qualification
                                </Link>
                                <Link
                                    href="/niveaux-criticite"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/niveaux-criticite") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Niveaux
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Section Conformité */}
                    <div className="pt-1 px-4">
                        <button
                            onClick={() => handleMenuClick("conformite")}
                            className={`w-full flex items-center py-3.5 rounded-2xl text-slate-500 font-semibold hover:text-slate-700 hover:bg-slate-50 transition-colors group ${isSidebarCollapsed ? "justify-center px-0" : "justify-between px-4"}`}
                        >
                            <div className={`flex items-center ${isSidebarCollapsed ? "justify-center" : "gap-4"}`}>
                                <ClipboardCheck size={22} className={`shrink-0 text-slate-400 group-hover:text-slate-600 ${openMenus.conformite && !isSidebarCollapsed ? "text-[#6b25f3]" : ""}`} />
                                <span className={`text-[15.5px] whitespace-nowrap ${isSidebarCollapsed ? "hidden" : "block"}`}>
                                    Conformité
                                </span>
                            </div>
                            {!isSidebarCollapsed && (
                                <ChevronRight size={18} className={`shrink-0 transition-transform duration-200 ${openMenus.conformite ? "rotate-90 text-[#6b25f3]" : "text-slate-400"}`} />
                            )}
                        </button>

                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openMenus.conformite && !isSidebarCollapsed ? "max-h-64 opacity-100 mt-1" : "max-h-0 opacity-0"}`}>
                            <div className="flex flex-col space-y-1 pl-14 pr-2">
                                <Link
                                    href="/grille-conformite"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/grille-conformite") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Grille de Conformité
                                </Link>
                                <Link
                                    href="/niveau-conformite"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/niveau-conformite") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Niveau de Conformité
                                </Link>
                                <Link
                                    href="/conformites"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/conformites") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Conformité
                                </Link>
                                <Link
                                    href="/qualification-conformite"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/qualification-conformite") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Qualification
                                </Link>
                                <Link
                                    href="/mesure-de-conformite"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/mesure-de-conformite") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Mesure de Conformité
                                </Link>
                                <Link
                                    href="/etape-mesure-de-conformite"
                                    className={`py-2.5 text-[15px] font-medium rounded-xl px-4 transition-colors whitespace-nowrap ${pathname.startsWith("/etape-mesure-de-conformite") ? "text-[#6b25f3] bg-[#f8f5ff] font-bold" : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"}`}
                                >
                                    Etape Mesure
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Desktop Collapse Toggle */}
                <div className="p-4 border-t border-slate-100 hidden lg:flex shrink-0">
                    <button
                        onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                        className="w-full flex items-center justify-center py-2.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors bg-white hover:shadow-sm"
                        title={isSidebarCollapsed ? "Agrandir le menu" : "Réduire le menu"}
                    >
                        {isSidebarCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                    </button>
                </div>

            </aside>

            {/* Main Column */}
            <div className="flex-1 flex flex-col min-w-0 bg-[#f4f7fe]">
                {/* Header */}
                <header className="h-20 flex items-center justify-between px-4 md:px-8 bg-[#f4f7fe] sticky top-0 z-10 shrink-0">

                    <div className="flex items-center gap-3 md:gap-4 flex-1">
                        {/* Mobile Hamburger */}
                        <button
                            className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-[#6b25f3] hover:bg-white rounded-xl transition-colors shrink-0"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <Menu size={24} />
                        </button>

                        {/* Search */}
                        <div className="relative w-full max-w-sm group hidden sm:block">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Rechercher..."
                                className="w-full pl-12 pr-4 py-3 bg-white rounded-full text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 shadow-sm border border-slate-200/60 transition-all"
                            />
                        </div>
                    </div>

                    {/* User & Notifications */}
                    <div className="flex items-center gap-4 md:gap-6 shrink-0">
                        {/* Search Icon Mobile */}
                        <button className="sm:hidden relative text-slate-400 hover:text-slate-600 transition-colors">
                            <Search size={22} />
                        </button>

                        <button className="relative text-slate-400 hover:text-slate-600 transition-colors">
                            <Bell size={22} />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full box-content border-2 border-[#f4f7fe]"></span>
                        </button>

                        <div className="flex items-center gap-3 relative">
                            <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 shadow-sm shrink-0 bg-[#f8f5ff] flex items-center justify-center text-[#6b25f3] font-bold cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                                {userInitials}
                            </div>
                            <div className="font-semibold text-sm text-slate-700 cursor-pointer hidden md:flex items-center gap-2 select-none" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                                {user ? `${user.Prenoms} ${user.Nom}` : "Utilisateur"}
                                <ChevronDown size={16} className={`text-slate-400 transition-transform duration-200 ${isMenuOpen ? "rotate-180" : ""}`} />
                            </div>

                            {/* Menu Profil (Dropdown) */}
                            {isMenuOpen && (
                                <>
                                    <div className="fixed inset-0 z-40" onClick={() => setIsMenuOpen(false)} />
                                    <div className="absolute right-0 top-14 mt-1 w-48 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                                        <div className="md:hidden px-5 py-3 border-b border-slate-50 bg-slate-50/50">
                                            <div className="font-bold text-slate-800">{user ? `${user.Prenoms} ${user.Nom}` : "Utilisateur"}</div>
                                            <div className="text-xs text-slate-500 font-medium truncate">{user?.Email || "admin@grc.com"}</div>
                                        </div>
                                        <Link href="#" className="block w-full text-left px-5 py-3.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors" onClick={() => setIsMenuOpen(false)}>Profil & Paramètres</Link>
                                        <button
                                            className="block w-full text-left px-5 py-3.5 text-sm font-semibold text-red-600 hover:bg-slate-50 transition-colors"
                                            onClick={() => {
                                                setIsMenuOpen(false);
                                                localStorage.removeItem("user");
                                                router.push("/");
                                            }}
                                        >
                                            Déconnexion
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-1 overflow-auto px-4 md:px-8 pb-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
