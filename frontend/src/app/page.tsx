"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [method, setMethod] = useState<"LDAP" | "PKI">("LDAP");

  const [identifiant, setIdentifiant] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1002";
      const res = await fetch(`${apiUrl}/verification-identite/verify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ identifiant, motDePasse }),
      });

      if (!res.ok) {
        throw new Error("Identifiant ou mot de passe incorrect.");
      }

      const responseData = await res.json();

      // Enregistrer l'utilisateur dans le cache local
      localStorage.setItem("user", JSON.stringify(responseData.data));

      // Charger les permissions de l'utilisateur
      try {
        const permRes = await fetch(`${apiUrl}/utilisateur/${responseData.data.systemId}/permissions`);
        if (permRes.ok) {
          const perms = await permRes.json();
          localStorage.setItem("userPermissions", JSON.stringify(perms));
        }
      } catch (e) { /* permissions will be loaded later */ }

      // Rediriger vers le back-office
      router.push("/tableaudebord");

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-[#f4f7fe] flex items-center justify-center p-4 font-sans">
      {/* Decorative background shapes matching dashboard colors */}
      <div className="absolute top-[0%] left-[-10%] w-[50%] h-[50%] bg-[#6b25f3]/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#3ee0c0]/15 rounded-full blur-[120px]" />

      <div className="relative z-10 w-full max-w-md">
        {/* Card */}
        <div className="bg-white p-8 sm:p-10 rounded-[1.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden relative">

          {/* Header */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="flex gap-1">
                <div className="w-3 h-6 bg-[#3ee0c0] rounded-sm" />
                <div className="w-3 h-6 bg-[#6b25f3] rounded-sm" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                Portail GRC
              </h1>
            </div>
            <p className="text-[13px] font-bold text-slate-400">
              Gouvernance, Risques et Conformite
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-50 text-red-600 text-sm font-bold rounded-xl text-center">
              {error}
            </div>
          )}

          {/* Toggle Switch */}
          <div className="bg-[#f4f7fe] p-1.5 rounded-full flex mb-8 relative">
            <div
              className="absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-white rounded-full shadow-sm transition-transform duration-300 ease-in-out z-0"
              style={{ transform: method === "LDAP" ? "translateX(0)" : "translateX(100%)" }}
            />
            <button
              onClick={() => { setMethod("LDAP"); setIdentifiant(""); setMotDePasse(""); setError(null); }}
              className={`flex-1 py-2.5 text-sm font-bold transition-colors z-10 rounded-full ${method === "LDAP" ? "text-[#6b25f3]" : "text-slate-400 hover:text-slate-600"}`}
            >
              Connexion LDAP
            </button>
            <button
              onClick={() => { setMethod("PKI"); setIdentifiant(""); setMotDePasse(""); setError(null); }}
              className={`flex-1 py-2.5 text-sm font-bold transition-colors z-10 rounded-full ${method === "PKI" ? "text-[#6b25f3]" : "text-slate-400 hover:text-slate-600"}`}
            >
              Connexion PKI
            </button>
          </div>

          {/* Single Unified Form Container */}
          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <div className="relative h-[160px]">

              {/* LDAP Inputs */}
              <div
                className={`absolute inset-0 transition-all duration-500 ease-in-out flex flex-col gap-5 ${method === "LDAP" ? "opacity-100 translate-x-0 pointer-events-auto" : "opacity-0 -translate-x-8 pointer-events-none"}`}
              >
                <div className="space-y-1.5">
                  <label className="text-[11px] font-extrabold text-[#6b25f3] uppercase tracking-widest ml-1">Email</label>
                  <input
                    type="email"
                    value={method === "LDAP" ? identifiant : ""}
                    onChange={(e) => setIdentifiant(e.target.value)}
                    placeholder="email@gouv.bj"
                    className="w-full bg-[#f8f9fa] border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all font-medium text-sm"
                    required={method === "LDAP"}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-extrabold text-[#6b25f3] uppercase tracking-widest ml-1">Mot de passe</label>
                  <input
                    type="password"
                    value={method === "LDAP" ? motDePasse : ""}
                    onChange={(e) => setMotDePasse(e.target.value)}
                    placeholder="........"
                    className="w-full bg-[#f8f9fa] border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6b25f3]/20 focus:border-[#6b25f3]/50 transition-all font-medium text-sm"
                    required={method === "LDAP"}
                  />
                </div>
              </div>

              {/* PKI Inputs */}
              <div
                className={`absolute inset-0 transition-all duration-500 ease-in-out flex flex-col gap-5 ${method === "PKI" ? "opacity-100 translate-x-0 pointer-events-auto" : "opacity-0 translate-x-8 pointer-events-none"}`}
              >
                <div className="space-y-1.5">
                  <label className="text-[11px] font-extrabold text-[#3ee0c0] uppercase tracking-widest ml-1">NPI</label>
                  <input
                    type="text"
                    value={method === "PKI" ? identifiant : ""}
                    onChange={(e) => setIdentifiant(e.target.value)}
                    placeholder="Numero de Personnel d'Indentification (NPI)"
                    className="w-full bg-[#f8f9fa] border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3ee0c0]/30 focus:border-[#3ee0c0]/70 transition-all font-medium text-sm"
                    required={method === "PKI"}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-extrabold text-[#3ee0c0] uppercase tracking-widest ml-1">Mot de passe</label>
                  <input
                    type="password"
                    value={method === "PKI" ? motDePasse : ""}
                    onChange={(e) => setMotDePasse(e.target.value)}
                    placeholder="........"
                    className="w-full bg-[#f8f9fa] border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3ee0c0]/30 focus:border-[#3ee0c0]/70 transition-all font-medium text-sm"
                    required={method === "PKI"}
                  />
                </div>
              </div>

            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-8 w-full bg-[#6b25f3] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-[#6b25f3]/20 hover:bg-[#5b1ce0] hover:-translate-y-0.5 transform transition-all active:scale-95 text-[14.5px] disabled:opacity-50 disabled:pointer-events-none flex justify-center items-center"
            >
              {isLoading ? "Verification..." : "Se connecter"}
            </button>
          </form>

          <div className="mt-8 text-center border-t border-slate-100 pt-5">
            <a href="#" className="text-[13px] font-bold text-slate-400 hover:text-[#6b25f3] transition-colors">
              Probleme de connexion ? Contactez le support.
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
