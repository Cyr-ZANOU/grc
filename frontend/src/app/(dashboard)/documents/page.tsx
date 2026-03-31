"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Trash2, FileText, Upload, Download, Filter } from "lucide-react";

interface Actif {
    id: string;
    nom: string;
}

interface DocumentGRC {
    id: string;
    nom: string;
    description: string;
    fichier: string;
    mimeType: string;
    taille: number;
    categorie: string;
    dateUpload: string;
    actifId: string;
    actif: Actif | null;
    uploadePar: string;
}

const CATEGORIES = ["POLITIQUE", "PROCEDURE", "PREUVE", "RAPPORT", "AUTRE"];

const categorieColors: Record<string, string> = {
    POLITIQUE: "bg-indigo-50 text-indigo-600",
    PROCEDURE: "bg-blue-50 text-blue-600",
    PREUVE: "bg-emerald-50 text-emerald-600",
    RAPPORT: "bg-amber-50 text-amber-600",
    AUTRE: "bg-slate-100 text-slate-600",
};

function formatTaille(bytes: number | null): string {
    if (!bytes) return "-";
    if (bytes < 1024) return `${bytes} o`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

function formatDate(dateStr: string): string {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export default function DocumentsPage() {
    const [documents, setDocuments] = useState<DocumentGRC[]>([]);
    const [actifs, setActifs] = useState<Actif[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filterCategorie, setFilterCategorie] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [formData, setFormData] = useState({
        nom: "",
        description: "",
        categorie: "AUTRE",
        actifId: "",
    });
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";

    const fetchData = async () => {
        try {
            const [docsRes, actifsRes] = await Promise.all([
                fetch(`${apiUrl}/document`),
                fetch(`${apiUrl}/actif-informationnel`),
            ]);
            if (docsRes.ok) setDocuments(await docsRes.json());
            if (actifsRes.ok) setActifs(await actifsRes.json());
        } catch (error) {
            console.error("Erreur:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const filteredList = documents.filter((doc) => {
        const matchSearch =
            doc.nom?.toLowerCase().includes(search.toLowerCase()) ||
            doc.description?.toLowerCase().includes(search.toLowerCase()) ||
            doc.actif?.nom?.toLowerCase().includes(search.toLowerCase());
        const matchCategorie = !filterCategorie || doc.categorie === filterCategorie;
        return matchSearch && matchCategorie;
    });

    const openAddModal = () => {
        setFormData({ nom: "", description: "", categorie: "AUTRE", actifId: "" });
        setSelectedFile(null);
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedFile) return;

        const fd = new FormData();
        fd.append("file", selectedFile);
        fd.append("nom", formData.nom || selectedFile.name);
        fd.append("description", formData.description);
        fd.append("categorie", formData.categorie);
        if (formData.actifId) fd.append("actifId", formData.actifId);

        try {
            const res = await fetch(`${apiUrl}/document/upload`, {
                method: "POST",
                body: fd,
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
        if (confirm("Confirmer la suppression de ce document ?")) {
            try {
                const res = await fetch(`${apiUrl}/document/${id}`, { method: "DELETE" });
                if (res.ok) fetchData();
            } catch (error) {
                console.error("Erreur:", error);
            }
        }
    };

    const handleDownload = (doc: DocumentGRC) => {
        window.open(`${apiUrl}/document/${doc.id}/download`, "_blank");
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Gestion Documentaire</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Centraliser et organiser les documents du SMSI.</p>
                </div>
                <button onClick={openAddModal} className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95">
                    <Upload size={18} /> Uploader un document
                </button>
            </div>

            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex flex-wrap justify-between items-center gap-4 bg-slate-50/50">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="relative w-80 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                            <input type="text" placeholder="Rechercher..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm" />
                        </div>
                        <div className="relative">
                            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <select value={filterCategorie} onChange={(e) => setFilterCategorie(e.target.value)} className="pl-9 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm border-r-[16px] border-r-transparent">
                                <option value="">Toutes catégories</option>
                                {CATEGORIES.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="text-sm font-bold text-slate-400">{filteredList.length} document{filteredList.length !== 1 ? "s" : ""}</div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Document</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Catégorie</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Taille</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Date</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Actif lié</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={6} className="py-12 text-center text-slate-400 font-medium">Chargement...</td></tr>
                            ) : filteredList.length === 0 ? (
                                <tr><td colSpan={6} className="py-12 text-center text-slate-400 font-medium">Aucun document trouvé.</td></tr>
                            ) : (
                                filteredList.map((doc) => (
                                    <tr key={doc.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-500 shrink-0">
                                                    <FileText size={18} />
                                                </div>
                                                <div className="min-w-0">
                                                    <span className="font-bold text-slate-800 text-sm block truncate">{doc.nom || "-"}</span>
                                                    {doc.description && <span className="text-xs text-slate-400 block truncate max-w-xs">{doc.description}</span>}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold ${categorieColors[doc.categorie] || "bg-slate-100 text-slate-600"}`}>
                                                {doc.categorie || "-"}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-sm text-slate-500 font-medium">{formatTaille(doc.taille)}</td>
                                        <td className="py-4 px-6 text-sm text-slate-500">{formatDate(doc.dateUpload)}</td>
                                        <td className="py-4 px-6 text-sm text-slate-500">{doc.actif?.nom || "-"}</td>
                                        <td className="py-4 px-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => handleDownload(doc)} className="p-2 text-slate-400 hover:text-[#6b25f3] hover:bg-[#6b25f3]/10 rounded-lg transition-colors" title="Télécharger">
                                                    <Download size={16} />
                                                </button>
                                                <button onClick={() => handleDelete(doc.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Supprimer">
                                                    <Trash2 size={16} />
                                                </button>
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
                                <Upload size={20} className="text-[#6b25f3]" />
                                Uploader un document
                            </h3>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Fichier *</label>
                                    <div className="relative">
                                        <input
                                            type="file"
                                            required
                                            onChange={(e) => {
                                                const file = e.target.files?.[0] || null;
                                                setSelectedFile(file);
                                                if (file && !formData.nom) {
                                                    setFormData((prev) => ({ ...prev, nom: file.name }));
                                                }
                                            }}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#6b25f3] file:text-white file:cursor-pointer"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Nom du document</label>
                                    <input type="text" value={formData.nom} onChange={(e) => setFormData({ ...formData, nom: e.target.value })} placeholder="Nom du document..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400" />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Description</label>
                                    <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Description du document..." rows={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all placeholder:text-slate-400 resize-none"></textarea>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Catégorie</label>
                                    <select value={formData.categorie} onChange={(e) => setFormData({ ...formData, categorie: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent">
                                        {CATEGORIES.map((c) => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Actif lié</label>
                                    <select value={formData.actifId} onChange={(e) => setFormData({ ...formData, actifId: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 transition-all border-r-[16px] border-r-transparent">
                                        <option value="">Aucun</option>
                                        {actifs.map((a) => (
                                            <option key={a.id} value={a.id}>{a.nom}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="mt-8 flex gap-3">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm">Annuler</button>
                                <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 hover:-translate-y-0.5 transition-all text-sm">Uploader</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
