"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Edit2, Trash2, User } from "lucide-react";

interface Utilisateur {
    id: string;
    email: string;
    npi: string;
}

export default function UtilisateursPage() {
    const [utilisateurs, setUtilisateurs] = useState<Utilisateur[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<Utilisateur | null>(null);

    const [formData, setFormData] = useState({
        email: "",
        npi: "",
    });

    const fetchUtilisateurs = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const res = await fetch(`${apiUrl}/utilisateur`);
            if (res.ok) {
                const data = await res.json();
                setUtilisateurs(data);
            }
        } catch (error) {
            console.error("Erreur:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUtilisateurs();
    }, []);

    const filteredUtilisateurs = utilisateurs.filter(user =>
        user.email?.toLowerCase().includes(search.toLowerCase()) ||
        user.npi?.toLowerCase().includes(search.toLowerCase())
    );

    const openAddModal = () => {
        setEditingUser(null);
        setFormData({ email: "", npi: "" });
        setIsModalOpen(true);
    };

    const openEditModal = (user: Utilisateur) => {
        setEditingUser(user);
        setFormData({ email: user.email || "", npi: user.npi || "" });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        const method = editingUser ? "PATCH" : "POST";
        const url = editingUser ? `${apiUrl}/utilisateur/${editingUser.id}` : `${apiUrl}/utilisateur`;

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            if (res.ok) {
                setIsModalOpen(false);
                fetchUtilisateurs();
            }
        } catch (error) {
            console.error("Erreur:", error);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm("Confirmer la suppression ?")) {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const res = await fetch(`${apiUrl}/utilisateur/${id}`, { method: 'DELETE' });
                if (res.ok) fetchUtilisateurs();
            } catch (error) {
                console.error("Erreur:", error);
            }
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Utilisateurs</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Gestion des comptes et des identités du portail GRC.</p>
                </div>

                <button
                    onClick={openAddModal}
                    className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95"
                >
                    <Plus size={18} /> Nouvel Utilisateur
                </button>
            </div>

            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="relative w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher par email ou NPI..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm"
                        />
                    </div>
                    <div className="text-sm font-bold text-slate-400">
                        {filteredUtilisateurs.length} utilisateur{filteredUtilisateurs.length !== 1 ? 's' : ''}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Email</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">NPI</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={3} className="py-12 text-center text-slate-400 font-medium">Chargement...</td></tr>
                            ) : filteredUtilisateurs.length === 0 ? (
                                <tr><td colSpan={3} className="py-12 text-center text-slate-400 font-medium">Aucun utilisateur.</td></tr>
                            ) : (
                                filteredUtilisateurs.map((user) => (
                                    <tr key={user.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-[#f8f5ff] flex items-center justify-center text-[#6b25f3] shrink-0">
                                                    <User size={18} />
                                                </div>
                                                <span className="font-bold text-slate-800 text-[14.5px]">{user.email || '-'}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[12px] font-bold bg-slate-100 text-slate-600">
                                                {user.npi || 'Non défini'}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => openEditModal(user)} className="p-2 text-slate-400 hover:text-[#6b25f3] hover:bg-[#6b25f3]/10 rounded-lg transition-colors"><Edit2 size={16} /></button>
                                                <button onClick={() => handleDelete(user.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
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

                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-extrabold text-lg text-slate-800">
                                {editingUser ? "Modifier l'utilisateur" : "Nouvel utilisateur"}
                            </h3>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Email</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="email@gouv.bj"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">NPI</label>
                                    <input
                                        type="text"
                                        value={formData.npi}
                                        onChange={(e) => setFormData({ ...formData, npi: e.target.value })}
                                        placeholder="Numéro de Personnel d'Identification"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400"
                                    />
                                </div>
                            </div>

                            <div className="mt-8 flex gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm">Annuler</button>
                                <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 hover:-translate-y-0.5 transition-all text-sm">{editingUser ? "Mettre à jour" : "Créer"}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
