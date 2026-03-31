"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Send, Clock, CheckCircle2, XCircle, MessageSquare, AlertTriangle, FileCheck } from "lucide-react";

interface ValidationEntry {
  id: string;
  action: string;
  commentaire: string | null;
  auteur: string | null;
  dateAction: string;
  label: string;
}

interface ValidationPanelProps {
  entiteType: string;
  entiteId: string;
}

const ACTION_OPTIONS = [
  { value: "COMMENTAIRE", label: "Commentaire" },
  { value: "DEMANDE_REVISION", label: "Demande de revision" },
  { value: "APPROUVE", label: "Approuve" },
  { value: "REJETE", label: "Rejete" },
  { value: "SOUMIS", label: "Soumis pour validation" },
];

const actionBadgeStyles: Record<string, string> = {
  SOUMIS: "bg-blue-100 text-blue-700 border-blue-200",
  APPROUVE: "bg-emerald-100 text-emerald-700 border-emerald-200",
  REJETE: "bg-red-100 text-red-700 border-red-200",
  COMMENTAIRE: "bg-slate-100 text-slate-700 border-slate-200",
  DEMANDE_REVISION: "bg-amber-100 text-amber-700 border-amber-200",
};

const actionIcons: Record<string, React.ReactNode> = {
  SOUMIS: <FileCheck className="w-4 h-4" />,
  APPROUVE: <CheckCircle2 className="w-4 h-4" />,
  REJETE: <XCircle className="w-4 h-4" />,
  COMMENTAIRE: <MessageSquare className="w-4 h-4" />,
  DEMANDE_REVISION: <AlertTriangle className="w-4 h-4" />,
};

const actionLabels: Record<string, string> = {
  SOUMIS: "Soumis pour validation",
  APPROUVE: "Approuve",
  REJETE: "Rejete",
  COMMENTAIRE: "Commentaire",
  DEMANDE_REVISION: "Demande de revision",
};

const timelineDotColors: Record<string, string> = {
  SOUMIS: "bg-blue-500",
  APPROUVE: "bg-emerald-500",
  REJETE: "bg-red-500",
  COMMENTAIRE: "bg-slate-400",
  DEMANDE_REVISION: "bg-amber-500",
};

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ValidationPanel({ entiteType, entiteId }: ValidationPanelProps) {
  const [historique, setHistorique] = useState<ValidationEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [action, setAction] = useState("COMMENTAIRE");
  const [commentaire, setCommentaire] = useState("");
  const [auteur, setAuteur] = useState("");

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const u = JSON.parse(storedUser);
        setAuteur(u.Prenoms + " " + u.Nom);
      }
    } catch {
      // ignore
    }
  }, []);

  const fetchHistorique = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(`${apiUrl}/commentaire-validation/entite/${entiteType}/${entiteId}`);
      if (res.ok) {
        const data = await res.json();
        setHistorique(data);
      }
    } catch (err) {
      console.error("Erreur chargement historique validation:", err);
    } finally {
      setLoading(false);
    }
  }, [apiUrl, entiteType, entiteId]);

  useEffect(() => {
    if (entiteType && entiteId) {
      fetchHistorique();
    }
  }, [entiteType, entiteId, fetchHistorique]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!action) return;

    setSubmitting(true);
    try {
      const res = await fetch(`${apiUrl}/commentaire-validation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entiteType,
          entiteId,
          action,
          commentaire: commentaire.trim() || null,
          auteur: auteur || null,
        }),
      });
      if (res.ok) {
        setCommentaire("");
        setAction("COMMENTAIRE");
        await fetchHistorique();
      }
    } catch (err) {
      console.error("Erreur soumission validation:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-purple-50 to-slate-50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-100 rounded-xl">
            <Clock className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-800">Validation & Commentaires</h3>
            <p className="text-sm text-slate-500">Historique des actions et commentaires</p>
          </div>
          {historique.length > 0 && (
            <span className="ml-auto text-xs font-medium bg-purple-100 text-purple-700 px-2.5 py-1 rounded-full">
              {historique.length} {historique.length === 1 ? "entree" : "entrees"}
            </span>
          )}
        </div>
      </div>

      {/* Timeline */}
      <div className="px-6 py-4 max-h-[400px] overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500" />
          </div>
        ) : historique.length === 0 ? (
          <div className="text-center py-8">
            <MessageSquare className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm text-slate-400">Aucun historique de validation</p>
            <p className="text-xs text-slate-300 mt-1">Ajoutez un commentaire ou une action ci-dessous</p>
          </div>
        ) : (
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-slate-200" />

            <div className="space-y-4">
              {historique.map((entry, idx) => (
                <div key={entry.id} className="relative flex gap-4">
                  {/* Dot */}
                  <div className={`relative z-10 mt-1.5 w-[22px] h-[22px] rounded-full border-2 border-white shadow-sm flex items-center justify-center flex-shrink-0 ${timelineDotColors[entry.action] || "bg-slate-400"}`}>
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-1">
                    <div className="bg-slate-50/80 rounded-xl px-4 py-3 border border-slate-100">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        {/* Action badge */}
                        <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${actionBadgeStyles[entry.action] || "bg-slate-100 text-slate-600 border-slate-200"}`}>
                          {actionIcons[entry.action]}
                          {entry.label || actionLabels[entry.action] || entry.action}
                        </span>

                        {/* Author */}
                        {entry.auteur && (
                          <span className="text-xs text-slate-500 font-medium">
                            par {entry.auteur}
                          </span>
                        )}

                        {/* Date */}
                        <span className="text-xs text-slate-400 ml-auto">
                          {formatDate(entry.dateAction)}
                        </span>
                      </div>

                      {/* Comment text */}
                      {entry.commentaire && (
                        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                          {entry.commentaire}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-6 py-4 border-t border-slate-100 bg-slate-50/50">
        <div className="space-y-3">
          {/* Action select */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Action</label>
            <select
              value={action}
              onChange={(e) => setAction(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition-all"
            >
              {ACTION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Comment textarea */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Commentaire</label>
            <textarea
              value={commentaire}
              onChange={(e) => setCommentaire(e.target.value)}
              rows={3}
              placeholder="Ajoutez un commentaire..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 placeholder-slate-300 focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition-all resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                Envoi en cours...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Envoyer
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
