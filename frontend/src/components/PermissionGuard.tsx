"use client";

import { usePermissions } from "@/hooks/usePermissions";
import { ShieldX } from "lucide-react";

interface PermissionGuardProps {
    permission?: string;
    anyPermission?: string[];
    children: React.ReactNode;
    fallback?: React.ReactNode;
}

export default function PermissionGuard({ permission, anyPermission, children, fallback }: PermissionGuardProps) {
    const { hasPermission, hasAnyPermission, loading } = usePermissions();

    if (loading) return null;

    let allowed = true;
    if (permission) allowed = hasPermission(permission);
    if (anyPermission) allowed = hasAnyPermission(...anyPermission);

    if (!allowed) {
        if (fallback) return <>{fallback}</>;
        return (
            <div className="flex flex-col items-center justify-center py-20 animate-in fade-in duration-500">
                <div className="w-20 h-20 rounded-3xl bg-red-50 flex items-center justify-center mb-6">
                    <ShieldX className="text-red-400" size={36} />
                </div>
                <h3 className="text-xl font-black text-slate-800 mb-2">Acces non autorise</h3>
                <p className="text-sm text-slate-400 font-medium text-center max-w-md">
                    Vous n'avez pas les permissions necessaires pour acceder a cette page.
                    Contactez un administrateur si vous pensez qu'il s'agit d'une erreur.
                </p>
            </div>
        );
    }

    return <>{children}</>;
}
