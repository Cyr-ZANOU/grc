"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Edit2, Trash2, Target, Briefcase, CheckCircle, XCircle, RefreshCw } from "lucide-react";

interface CampagneEvaluation {
    id: string;
    nom: string;
    dateDebut: string;
    dateFin: string;
    statut?: string;
}

export default function CampagnesPage() {
    const [elements, setElements] = useState<CampagneEvaluation[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingElement, setEditingElement] = useState<CampagneEvaluation | null>(null);

    const [formData, setFormData] = useState({
        nom: "",
        dateDebut: "",
        dateFin: "",
        statut: "EN_COURS",
    });

    const fetchData = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            const campRes = await fetch(`${apiUrl}/campagne-evaluation`);

            if (campRes.ok) setElements(await campRes.json());
        } catch (error) {
            console.error("Erreur:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const filteredList = elements.filter(el =>
        el.nom?.toLowerCase().includes(search.toLowerCase()) ||
        el.statut?.toLowerCase().includes(search.toLowerCase())
    );

    const openAddModal = () => {
        setEditingElement(null);
        setFormData({ nom: "", dateDebut: "", dateFin: "", statut: "EN_COURS" });
        setIsModalOpen(true);
    };

    const openEditModal = (el: CampagneEvaluation) => {
        setEditingElement(el);
        setFormData({
            nom: el.nom || "",
            dateDebut: el.dateDebut ? new Date(el.dateDebut).toISOString().split('T')[0] : "",
            dateFin: el.dateFin ? new Date(el.dateFin).toISOString().split('T')[0] : "",
            statut: el.statut || "EN_COURS"
        });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        const method = editingElement ? "PATCH" : "POST";
        const url = editingElement ? `${apiUrl}/campagne-evaluation/${editingElement.id}` : `${apiUrl}/campagne-evaluation`;

        const payload = {
            nom: formData.nom,
            dateDebut: formData.dateDebut,
            dateFin: formData.dateFin,
            statut: formData.statut,
        };

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            if (res.ok) {
                setIsModalOpen(false);
                fetchData();
            } else {
                const errorData = await res.json();
                alert(errorData.message || "Une erreur est survenue lors de l'enregistrement de la campagne.");
            }
        } catch (error) {
            console.error("Erreur:", error);
            alert("Erreur de connexion avec le serveur.");
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm("Confirmer la suppression ?")) {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const res = await fetch(`${apiUrl}/campagne-evaluation/${id}`, { method: 'DELETE' });
                if (res.ok) fetchData();
            } catch (error) {
                console.error("Erreur:", error);
            }
        }
    };

    const handleChangeStatus = async (id: string, newStatus: string, actionMsg: string) => {
        if (confirm(actionMsg)) {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const res = await fetch(`${apiUrl}/campagne-evaluation/${id}`, {
                    method: 'PATCH',
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ statut: newStatus })
                });
                if (res.ok) {
                    fetchData();
                } else {
                    const errorData = await res.json();
                    alert(errorData.message || "Action impossible.");
                }
            } catch (error) {
                console.error("Erreur:", error);
            }
        }
    };

    const getStatusColor = (statusName: string) => {
        switch (statusName) {
            case 'EN_COURS': return 'bg-blue-100 text-blue-700';
            case 'TERMINEE': return 'bg-green-100 text-green-700';
            case 'ANNULEE': return 'bg-red-100 text-red-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const getStatusLabel = (statusName: string) => {
        switch (statusName) {
            case 'EN_COURS': return 'En Cours';
            case 'TERMINEE': return 'Terminée';
            case 'ANNULEE': return 'Annulée';
            default: return statusName || 'Non défini';
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Campagnes d'évaluation</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Gérer et suivre vos campagnes d'évaluation en cours.</p>
                </div>

                <button
                    onClick={openAddModal}
                    className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95"
                >
                    <Plus size={18} /> Lancer une campagne
                </button>
            </div>

            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="relative w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher une campagne..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Nom de la campagne</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Date de début</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Date de fin</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase">Statut</th>
                                <th className="py-4 px-6 text-[12px] font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={5} className="py-12 text-center text-slate-400 font-medium">Chargement...</td></tr>
                            ) : filteredList.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="py-12">
                                        <div className="flex flex-col items-center justify-center text-center">
                                            <div className="w-16 h-16 bg-[#f8f5ff] rounded-2xl flex items-center justify-center text-[#6b25f3] mb-4">
                                                <Target size={32} />
                                            </div>
                                            <h3 className="text-lg font-bold text-slate-800 mb-2">Aucune campagne pour le moment {search && 'correspondant à votre recherche'}</h3>
                                            <p className="text-slate-500 text-sm max-w-sm mb-6">
                                                Les campagnes d'évaluation vous permettront de lancer et de suivre l'avancement des audits sur vos différents actifs.
                                            </p>
                                            {!search && (
                                                <button onClick={openAddModal} className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20">
                                                    Lancer une campagne
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredList.map((el) => (
                                    <tr key={el.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-[#eaf4ff] flex items-center justify-center text-[#6b25f3] shrink-0">
                                                    <Target size={16} />
                                                </div>
                                                <span className="font-bold text-slate-800 text-[14.5px] whitespace-nowrap">{el.nom || '-'}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="text-slate-600 font-medium text-[13px]">{el.dateDebut ? new Date(el.dateDebut).toLocaleDateString('fr-FR') : '-'}</span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="text-slate-600 font-medium text-[13px]">{el.dateFin ? new Date(el.dateFin).toLocaleDateString('fr-FR') : '-'}</span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full font-bold text-[11px] uppercase tracking-wide ${el.statut ? getStatusColor(el.statut) : 'bg-slate-100 text-slate-500'}`}>
                                                {el.statut ? getStatusLabel(el.statut) : 'Non défini'}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-right w-36">
                                            <div className="flex items-center justify-end gap-2">
                                                {el.statut === "EN_COURS" ? (
                                                    <>
                                                        <button title="Terminer la campagne" onClick={() => handleChangeStatus(el.id, "TERMINEE", "Voulez-vous vraiment clore cette campagne (Terminée) ?")} className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"><CheckCircle size={16} /></button>
                                                        <button title="Annuler la campagne" onClick={() => handleChangeStatus(el.id, "ANNULEE", "Voulez-vous vraiment annuler cette campagne ?")} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><XCircle size={16} /></button>
                                                    </>
                                                ) : (
                                                    <button title="Rouvrir la campagne" onClick={() => handleChangeStatus(el.id, "EN_COURS", "Voulez-vous rouvrir cette campagne ?")} className="p-2 text-slate-400 hover:text-[#6b25f3] hover:bg-purple-50 rounded-lg transition-colors"><RefreshCw size={16} /></button>
                                                )}
                                                <button title="Modifier" onClick={() => openEditModal(el)} className="p-2 text-slate-400 hover:text-[#2b8aef] hover:bg-[#2b8aef]/10 rounded-lg transition-colors"><Edit2 size={16} /></button>
                                                <button title="Supprimer" onClick={() => handleDelete(el.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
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
                            <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                                <Target size={20} className="text-[#6b25f3]" />
                                {editingElement ? "Modifier" : "Nouvelle Campagne"}
                            </h3>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Nom de la campagne</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.nom}
                                        onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400"
                                        placeholder="Ex: Audit de sécurité 2026"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Date de début</label>
                                        <input
                                            type="date"
                                            value={formData.dateDebut}
                                            onChange={(e) => setFormData({ ...formData, dateDebut: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Date de fin</label>
                                        <input
                                            type="date"
                                            min={new Date().toISOString().split('T')[0]} // Ne permet pas via le calendrier HTML de sélectionner une date passée
                                            value={formData.dateFin}
                                            onChange={(e) => setFormData({ ...formData, dateFin: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all"
                                        />
                                    </div>
                                </div>

                                {editingElement && (
                                    <div className="space-y-1.5">
                                        <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider ml-1">Statut Initial</label>
                                        <select
                                            value={formData.statut}
                                            onChange={(e) => setFormData({ ...formData, statut: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent"
                                        >
                                            <option value="EN_COURS">En Cours</option>
                                            <option value="TERMINEE">Terminée</option>
                                            <option value="ANNULEE">Annulée</option>
                                        </select>
                                    </div>
                                )}
                            </div>

                            <div className="mt-8 flex gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm">Annuler</button>
                                <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 hover:-translate-y-0.5 transition-all text-sm">{editingElement ? "Mettre à jour" : "Lancer"}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
