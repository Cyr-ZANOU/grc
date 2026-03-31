"use client";

import { useState, useEffect } from "react";
import { Plus, Search, MoreHorizontal, Edit2, Trash2, Building2, Workflow, List, GitBranchPlus, ChevronRight, ChevronDown, ChevronLeft, Users } from "lucide-react";

// Types
interface Organisation {
    id: string;
    nom: string;
    parent?: { id: string; nom: string } | null;
    children?: Organisation[];
    dateCreation: string;
}

// Type pour l'arbre hiérarchique
interface OrgTreeNode extends Organisation {
    children: OrgTreeNode[];
    level: number;
}

// Construire l'arbre à partir de la liste plate
function buildTree(orgs: Organisation[]): OrgTreeNode[] {
    const map = new Map<string, OrgTreeNode>();
    const roots: OrgTreeNode[] = [];

    // Créer les nœuds
    orgs.forEach(org => {
        map.set(org.id, { ...org, children: [], level: 0 });
    });

    // Relier parent-enfant
    orgs.forEach(org => {
        const node = map.get(org.id)!;
        if (org.parent?.id && map.has(org.parent.id)) {
            const parentNode = map.get(org.parent.id)!;
            node.level = parentNode.level + 1;
            parentNode.children.push(node);
        } else {
            roots.push(node);
        }
    });

    // Recalculer les niveaux récursivement
    function setLevels(nodes: OrgTreeNode[], level: number) {
        nodes.forEach(n => { n.level = level; setLevels(n.children, level + 1); });
    }
    setLevels(roots, 0);

    return roots;
}

// Compter tous les descendants
function countDescendants(node: OrgTreeNode): number {
    let count = node.children.length;
    node.children.forEach(child => { count += countDescendants(child); });
    return count;
}

// Couleurs par niveau
const levelColors = [
    { bg: "bg-purple-100", text: "text-purple-700", border: "border-purple-200", line: "bg-purple-300" },
    { bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-200", line: "bg-blue-300" },
    { bg: "bg-emerald-100", text: "text-emerald-700", border: "border-emerald-200", line: "bg-emerald-300" },
    { bg: "bg-amber-100", text: "text-amber-700", border: "border-amber-200", line: "bg-amber-300" },
    { bg: "bg-rose-100", text: "text-rose-700", border: "border-rose-200", line: "bg-rose-300" },
];

const levelLabels = ["Organisation", "Direction", "Service", "Unité / Cellule", "Équipe"];

// Composant récursif pour l'arbre
function OrgTreeItem({ node, expanded, toggleExpand, onEdit, onDelete }: {
    node: OrgTreeNode;
    expanded: Set<string>;
    toggleExpand: (id: string) => void;
    onEdit: (org: Organisation) => void;
    onDelete: (id: string) => void;
}) {
    const isExpanded = expanded.has(node.id);
    const hasChildren = node.children.length > 0;
    const colors = levelColors[node.level % levelColors.length];
    const descendants = countDescendants(node);

    return (
        <div>
            <div
                className={`group flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer`}
                style={{ paddingLeft: `${node.level * 32 + 12}px` }}
            >
                {/* Ligne de connexion verticale */}
                {node.level > 0 && (
                    <div
                        className={`absolute left-0 w-0.5 ${colors.line} opacity-30`}
                        style={{ marginLeft: `${(node.level - 1) * 32 + 28}px` }}
                    />
                )}

                {/* Bouton expand/collapse */}
                <button
                    onClick={() => hasChildren && toggleExpand(node.id)}
                    className={`w-6 h-6 flex items-center justify-center rounded-md transition-colors shrink-0 ${hasChildren ? "hover:bg-slate-200 text-slate-500" : "text-transparent"
                        }`}
                >
                    {hasChildren && (isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />)}
                </button>

                {/* Icône */}
                <div className={`w-9 h-9 rounded-lg ${colors.bg} flex items-center justify-center ${colors.text} shrink-0`}>
                    <Building2 size={16} />
                </div>

                {/* Nom et infos */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2.5">
                        <span className="font-bold text-slate-800 text-sm truncate">{node.nom}</span>
                        <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${colors.bg} ${colors.text}`}>
                            {levelLabels[node.level] || `Niveau ${node.level}`}
                        </span>
                    </div>
                    {hasChildren && (
                        <p className="text-xs text-slate-400 font-medium mt-0.5">
                            {node.children.length} sous-organisation{node.children.length > 1 ? "s" : ""}
                            {descendants > node.children.length && ` · ${descendants} au total`}
                        </p>
                    )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => onEdit(node)} className="p-1.5 text-slate-400 hover:text-[#6b25f3] hover:bg-[#6b25f3]/10 rounded-lg transition-colors" title="Modifier">
                        <Edit2 size={14} />
                    </button>
                    <button onClick={() => onDelete(node.id)} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Supprimer">
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>

            {/* Enfants */}
            {isExpanded && hasChildren && (
                <div className="relative">
                    <div
                        className={`absolute top-0 bottom-0 w-px ${colors.line} opacity-20`}
                        style={{ left: `${node.level * 32 + 28}px` }}
                    />
                    {node.children.map(child => (
                        <OrgTreeItem
                            key={child.id}
                            node={child}
                            expanded={expanded}
                            toggleExpand={toggleExpand}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default function OrganisationsPage() {
    const [organisations, setOrganisations] = useState<Organisation[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingOrg, setEditingOrg] = useState<Organisation | null>(null);
    const [viewMode, setViewMode] = useState<"table" | "tree">("tree");
    const [expanded, setExpanded] = useState<Set<string>>(new Set());
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    // Form state
    const [formData, setFormData] = useState({
        nom: "",
        parentId: "",
    });

    // Fetch data
    const fetchOrganisations = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            // Populate parent option
            const res = await fetch(`${apiUrl}/organisation?relations=parent`);
            if (res.ok) {
                const data = await res.json();
                setOrganisations(data);
            }
        } catch (error) {
            console.error("Erreur lors du chargement des organisations:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrganisations();
    }, []);

    // Expand/collapse pour l'arbre
    const toggleExpand = (id: string) => {
        setExpanded(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const expandAll = () => {
        setExpanded(new Set(organisations.map(o => o.id)));
    };

    const collapseAll = () => {
        setExpanded(new Set());
    };

    // Arbre hiérarchique
    const tree = buildTree(organisations);

    // Filter
    const filteredOrgs = organisations.filter(org =>
        org.nom.toLowerCase().includes(search.toLowerCase()) ||
        org.parent?.nom.toLowerCase().includes(search.toLowerCase())
    );

    // Pagination
    const totalPages = Math.ceil(filteredOrgs.length / pageSize);
    const paginatedOrgs = filteredOrgs.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    // Reset page on search
    useEffect(() => { setCurrentPage(1); }, [search]);

    const openAddModal = () => {
        setEditingOrg(null);
        setFormData({ nom: "", parentId: "" });
        setIsModalOpen(true);
    };

    const openEditModal = (org: Organisation) => {
        setEditingOrg(org);
        setFormData({ nom: org.nom, parentId: org.parent?.id || "" });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
        const method = editingOrg ? "PATCH" : "POST";
        const url = editingOrg ? `${apiUrl}/organisation/${editingOrg.id}` : `${apiUrl}/organisation`;

        const payload = {
            nom: formData.nom,
            parent: formData.parentId ? { id: formData.parentId } : null
        };

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                setIsModalOpen(false);
                fetchOrganisations();
            }
        } catch (error) {
            console.error("Erreur lors de la sauvegarde:", error);
        }
    };

    // Simulation delete (to complete with real endpoint if needed)
    const handleDelete = async (id: string) => {
        if (confirm("Êtes-vous sûr de vouloir supprimer cette organisation ?")) {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
            try {
                const res = await fetch(`${apiUrl}/organisation/${id}`, { method: 'DELETE' });
                if (res.ok) fetchOrganisations();
            } catch (error) {
                console.error("Erreur lors de la suppression:", error);
            }
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            {/* Header Page */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Organisations</h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">Gérez les entités et directions de votre périmètre GRC.</p>
                </div>

                <button
                    onClick={openAddModal}
                    className="bg-[#6b25f3] hover:bg-[#5b1ce0] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-transform hover:-translate-y-0.5 shadow-lg shadow-purple-500/20 active:scale-95"
                >
                    <Plus size={18} /> Nouvelle Organisation
                </button>
            </div>

            {/* Main Card */}
            <div className="bg-white rounded-[1.25rem] shadow-[0_4px_16px_rgba(0,0,0,0.02)] border border-slate-100/50 overflow-hidden">
                {/* Toolbar */}
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="flex items-center gap-4">
                        <div className="relative w-80 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#6b25f3] transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Rechercher une organisation..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-11 pr-4 py-2.5 bg-white rounded-lg text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 border border-slate-200 transition-all shadow-sm"
                            />
                        </div>

                        {/* Toggle vue */}
                        <div className="flex items-center bg-white border border-slate-200 rounded-lg p-0.5">
                            <button
                                onClick={() => setViewMode("tree")}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === "tree" ? "bg-[#6b25f3] text-white shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                            >
                                <GitBranchPlus size={13} /> Organigramme
                            </button>
                            <button
                                onClick={() => setViewMode("table")}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === "table" ? "bg-[#6b25f3] text-white shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                            >
                                <List size={13} /> Tableau
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {viewMode === "tree" && (
                            <div className="flex items-center gap-1">
                                <button onClick={expandAll} className="text-xs font-bold text-slate-400 hover:text-[#6b25f3] px-2 py-1 rounded-md hover:bg-[#6b25f3]/5 transition-colors">
                                    Tout déplier
                                </button>
                                <span className="text-slate-200">|</span>
                                <button onClick={collapseAll} className="text-xs font-bold text-slate-400 hover:text-[#6b25f3] px-2 py-1 rounded-md hover:bg-[#6b25f3]/5 transition-colors">
                                    Tout replier
                                </button>
                            </div>
                        )}
                        <div className="text-sm font-bold text-slate-400">
                            {filteredOrgs.length} organisation{filteredOrgs.length !== 1 ? 's' : ''}
                        </div>
                    </div>
                </div>

                {/* Vue Organigramme (Arbre) */}
                {viewMode === "tree" && (
                    <div className="p-4">
                        {loading ? (
                            <div className="py-12 text-center text-slate-400 font-medium">Chargement des données...</div>
                        ) : tree.length === 0 ? (
                            <div className="py-12 text-center text-slate-400 font-medium">Aucune organisation trouvée.</div>
                        ) : (
                            <div className="space-y-0.5">
                                {tree.map(root => (
                                    <OrgTreeItem
                                        key={root.id}
                                        node={root}
                                        expanded={expanded}
                                        toggleExpand={toggleExpand}
                                        onEdit={openEditModal}
                                        onDelete={handleDelete}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Légende */}
                        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-4 px-3">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Niveaux :</span>
                            {levelLabels.map((label, i) => (
                                <span key={i} className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${levelColors[i].bg} ${levelColors[i].text}`}>
                                    {label}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Vue Tableau */}
                {viewMode === "table" && (
                <>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase w-[40%]">Nom de l'organisation</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase">Organisation Parente</th>
                                <th className="py-4 px-6 text-xs font-extrabold text-slate-400 tracking-wider uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={3} className="py-12 text-center text-slate-400 font-medium">Chargement des données...</td>
                                </tr>
                            ) : paginatedOrgs.length === 0 ? (
                                <tr>
                                    <td colSpan={3} className="py-12 text-center text-slate-400 font-medium">Aucune organisation trouvée.</td>
                                </tr>
                            ) : (
                                paginatedOrgs.map((org) => (
                                    <tr key={org.id} className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-[#f8f5ff] flex items-center justify-center text-[#6b25f3] shrink-0">
                                                    <Building2 size={18} />
                                                </div>
                                                <span className="font-bold text-slate-800 text-sm">{org.nom}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            {org.parent?.nom ? (
                                                <div className="flex items-center gap-2 text-slate-600 font-medium text-sm">
                                                    <Workflow size={14} className="text-slate-400" />
                                                    {org.parent.nom}
                                                </div>
                                            ) : (
                                                <span className="text-slate-400 text-sm italic">Aucune (Siège/Racine)</span>
                                            )}
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => openEditModal(org)} className="p-2 text-slate-400 hover:text-[#6b25f3] hover:bg-[#6b25f3]/10 rounded-lg transition-colors" title="Modifier">
                                                    <Edit2 size={16} />
                                                </button>
                                                <button onClick={() => handleDelete(org.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Supprimer">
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

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
                        <p className="text-sm text-slate-500 font-medium">
                            {(currentPage - 1) * pageSize + 1}-{Math.min(currentPage * pageSize, filteredOrgs.length)} sur {filteredOrgs.length}
                        </p>
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="p-2 rounded-lg text-slate-400 hover:text-[#6b25f3] hover:bg-[#6b25f3]/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                                        page === currentPage
                                            ? "bg-[#6b25f3] text-white shadow-sm"
                                            : "text-slate-500 hover:bg-slate-100"
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}
                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="p-2 rounded-lg text-slate-400 hover:text-[#6b25f3] hover:bg-[#6b25f3]/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
                </>
                )}
            </div>

            {/* Modal Ajout/Modification */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>

                    <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-extrabold text-lg text-slate-800">
                                {editingOrg ? "Modifier l'organisation" : "Nouvelle organisation"}
                            </h3>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Nom</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.nom}
                                        onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                                        placeholder="Ex: Direction Financière"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all placeholder:text-slate-400"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider ml-1">Organisation parente</label>
                                    <select
                                        value={formData.parentId}
                                        onChange={(e) => setFormData({ ...formData, parentId: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all"
                                    >
                                        <option value="">Aucune (Siège/Racine)</option>
                                        {organisations
                                            .filter(o => o.id !== editingOrg?.id) // Prevent self-referencing
                                            .map(o => (
                                                <option key={o.id} value={o.id}>{o.nom}</option>
                                            ))}
                                    </select>
                                </div>
                            </div>

                            <div className="mt-8 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors text-sm"
                                >
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-[#6b25f3] hover:bg-[#5b1ce0] shadow-lg shadow-purple-500/20 hover:-translate-y-0.5 transition-all text-sm"
                                >
                                    {editingOrg ? "Mettre à jour" : "Créer"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
