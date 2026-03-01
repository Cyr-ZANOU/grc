"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Edit2, Trash2, KeyRound, Shield, Check } from "lucide-react";

interface Permission {
    id: string;
    nom: string;
    code: string;
    description: string;
}

interface Role {
    id: string;
    nom: string;
    permissions?: Permission[];
}

export default function RolesPage() {
    const [roles, setRoles] = useState<Role[]>([]);
    const [permissions, setPermissions] = useState<Permission[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRole, setEditingRole] = useState<Role | null>(null);

    const [formData, setFormData] = useState({
        nom: "",
        permissionsIds: [] as string[],
    });

    const fetchData = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const [rolesRes, permsRes] = await Promise.all([
                fetch(`${apiUrl}/role`),
                fetch(`${apiUrl}/permission`)
            ]);

            if (rolesRes.ok) setRoles(await rolesRes.json());
            if (permsRes.ok) setPermissions(await permsRes.json());
        } catch (error) {
            console.error("Erreur:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const filteredRoles = roles.filter(role =>
        role.nom?.toLowerCase().includes(search.toLowerCase())
    );

    const openAddModal = () => {
        setEditingRole(null);
        setFormData({ nom: "", permissionsIds: [] });
        setIsModalOpen(true);
    };

    const openEditModal = (role: Role) => {
        setEditingRole(role);
        setFormData({
            nom: role.nom || "",
            permissionsIds: role.permissions?.map(p => p.id) || []
        });
        setIsModalOpen(true);
    };

    const togglePermission = (id: string) => {
        setFormData(prev => ({
            ...prev,
            permissionsIds: prev.permissionsIds.includes(id)
                ? prev.permissionsIds.filter(pid => pid !== id)
                : [...prev.permissionsIds, id]
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        const method = editingRole ? "PATCH" : "POST";
        const url = editingRole ? `${apiUrl}/role/${editingRole.id}` : `${apiUrl}/role`;

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nom: formData.nom,
                    permissions: formData.permissionsIds.map(id => ({ id }))
                }),
            });
            if (res.ok) {
                setIsModalOpen(false);
                fetchData();
            }
        } catch (error) {
            console.error("Erreur:", error);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm("Confirmer la suppression du rôle ?")) {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const res = await fetch(`${apiUrl}/role/${id}`, { method: 'DELETE' });
                if (res.ok) fetchData();
            } catch (error) {
                console.error("Erreur:", error);
            }
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Rôles</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Gestion des groupes et niveaux d'habilitation.</p>
                </div>

                <button
                    onClick={openAddModal}
                    className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95"
                >
                    <Plus size={18} /> Nouveau Rôle
                </button>
            </div>

            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="relative w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher un rôle..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm"
                        />
                    </div>
                    <div className="text-sm font-bold text-slate-400">
                        {filteredRoles.length} rôle{filteredRoles.length !== 1 ? 's' : ''}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Nom du rôle</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Permissions</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={3} className="py-12 text-center text-slate-400 font-medium">Chargement...</td></tr>
                            ) : filteredRoles.length === 0 ? (
                                <tr><td colSpan={3} className="py-12 text-center text-slate-400 font-medium">Aucun rôle trouvé.</td></tr>
                            ) : (
                                filteredRoles.map((role) => (
                                    <tr key={role.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                                        <td className="py-4 px-6 w-1/3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-[#eaf4ff] flex items-center justify-center text-[#2b8aef] shrink-0">
                                                    <KeyRound size={18} />
                                                </div>
                                                <span className="font-bold text-slate-800 text-[14.5px]">{role.nom || '-'}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex flex-wrap gap-1.5">
                                                {role.permissions && role.permissions.length > 0 ? (
                                                    role.permissions.slice(0, 3).map(p => (
                                                        <span key={p.id} className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-600">
                                                            {p.nom}
                                                        </span>
                                                    ))
                                                ) : (
                                                    <span className="text-slate-400 text-xs italic">Aucune permission</span>
                                                )}
                                                {role.permissions && role.permissions.length > 3 && (
                                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-slate-50 text-slate-400 border border-slate-200">
                                                        +{role.permissions.length - 3}
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => openEditModal(role)} className="p-2 text-slate-400 hover:text-[#2b8aef] hover:bg-[#2b8aef]/10 rounded-lg transition-colors"><Edit2 size={16} /></button>
                                                <button onClick={() => handleDelete(role.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>

                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center shrink-0">
                            <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                                <Shield size={20} className="text-[#6b25f3]" />
                                {editingRole ? "Modifier le rôle" : "Nouveau rôle"}
                            </h3>
                        </div>

                        <div className="p-6 overflow-y-auto overflow-x-hidden flex-1 custom-scrollbar">
                            <form id="roleForm" onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Nom du rôle</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.nom}
                                        onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                                        placeholder="Ex: Administrateur, Auditeur..."
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400"
                                    />
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center justify-between ml-1">
                                        <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider">Permissions accordées</label>
                                        <span className="text-xs font-bold text-[#6b25f3] bg-[#f8f5ff] px-2 py-0.5 rounded-full">
                                            {formData.permissionsIds.length} sélectionnée(s)
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {permissions.map(perm => {
                                            const isSelected = formData.permissionsIds.includes(perm.id);
                                            return (
                                                <div
                                                    key={perm.id}
                                                    onClick={() => togglePermission(perm.id)}
                                                    className={`cursor-pointer flex items-start p-3.5 rounded-xl border transition-all ${isSelected
                                                        ? 'bg-[#f8f5ff] border-[#6b25f3]/30 shadow-sm shadow-[#6b25f3]/5'
                                                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/80'
                                                        }`}
                                                >
                                                    <div className={`mt-0.5 shrink-0 flex items-center justify-center w-5 h-5 rounded-[6px] border ${isSelected
                                                        ? 'bg-[#6b25f3] border-[#6b25f3] text-white'
                                                        : 'bg-white border-slate-300'
                                                        }`}>
                                                        {isSelected && <Check size={14} strokeWidth={3} />}
                                                    </div>
                                                    <div className="ml-3 select-none">
                                                        <div className={`text-sm font-bold ${isSelected ? 'text-[#6b25f3]' : 'text-slate-700'}`}>
                                                            {perm.nom}
                                                        </div>
                                                        <div className="text-xs text-slate-400 font-medium mt-0.5">
                                                            {perm.description || perm.code}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </form>
                        </div>

                        <div className="p-6 border-t border-slate-100 flex gap-3 shrink-0 bg-slate-50/50">
                            <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-colors text-sm">Annuler</button>
                            <button form="roleForm" type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 hover:-translate-y-0.5 transition-all text-sm">{editingRole ? "Mettre à jour" : "Créer le rôle"}</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
