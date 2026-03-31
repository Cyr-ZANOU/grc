"use client";

import { useState, useEffect } from "react";

interface PermissionsData {
    roles: string[];
    permissions: string[];
}

export function usePermissions() {
    const [data, setData] = useState<PermissionsData>({ roles: [], permissions: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Try from cache first
        const cached = localStorage.getItem("userPermissions");
        if (cached) {
            try {
                setData(JSON.parse(cached));
                setLoading(false);
            } catch (e) { /* ignore */ }
        }

        // Fetch from API
        const storedUser = localStorage.getItem("user");
        if (!storedUser) { setLoading(false); return; }

        const user = JSON.parse(storedUser);
        const systemId = user.systemId;
        if (!systemId) { setLoading(false); return; }

        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        fetch(`${apiUrl}/utilisateur/${systemId}/permissions`)
            .then(res => res.ok ? res.json() : null)
            .then(result => {
                if (result) {
                    setData(result);
                    localStorage.setItem("userPermissions", JSON.stringify(result));
                }
            })
            .catch(() => {})
            .finally(() => setLoading(false));
    }, []);

    // If no permissions loaded (no affectation yet), allow everything
    // so the first admin isn't locked out
    const noPermissionsLoaded = data.permissions.length === 0;

    const hasPermission = (code: string): boolean => {
        if (noPermissionsLoaded) return true;
        return data.permissions.includes(code);
    };

    const hasAnyPermission = (...codes: string[]): boolean => {
        if (noPermissionsLoaded) return true;
        return codes.some(code => data.permissions.includes(code));
    };

    const hasAllPermissions = (...codes: string[]): boolean => {
        if (noPermissionsLoaded) return true;
        return codes.every(code => data.permissions.includes(code));
    };

    const hasRole = (roleName: string): boolean => {
        return data.roles.includes(roleName);
    };

    const isAdmin = (): boolean => {
        return data.roles.includes('Administrateur');
    };

    return {
        ...data,
        loading,
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
        hasRole,
        isAdmin,
    };
}
