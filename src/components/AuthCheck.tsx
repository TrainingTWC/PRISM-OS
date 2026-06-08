"use client";

import { Authenticated, Unauthenticated, AuthLoading } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";
import { useState } from "react";
import { Terminal, Lock } from "lucide-react";

export function AuthCheck({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AuthLoading>
        <div className="flex items-center justify-center min-h-screen w-full bg-[var(--bg-primary)]">
          <div className="animate-pulse w-10 h-10 rounded-xl bg-[var(--os-950)] border border-[var(--os-600)]/20 flex items-center justify-center">
            <Terminal className="text-[var(--os-400)]" size={20} />
          </div>
        </div>
      </AuthLoading>
      <Unauthenticated>
        <LoginPage />
      </Unauthenticated>
      <Authenticated>
        {children}
      </Authenticated>
    </>
  );
}

function LoginPage() {
  const { signIn } = useAuthActions();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      // Simplistic single-password or flow
      await signIn("password", { password, flow: "signIn" });
    } catch (err) {
      setError("Invalid master credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full bg-[var(--bg-primary)] p-4">
      <div className="glass p-8 max-w-sm w-full animate-fadeInUp">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 mb-4 rounded-2xl bg-[var(--os-950)] border border-[var(--os-600)]/20 flex items-center justify-center shadow-[0_0_15px_var(--os-500)_inset]">
            <Lock className="text-[var(--os-400)]" size={24} />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-[var(--text-primary)]">
            PRISM <span className="text-[var(--os-500)]">OS</span>
          </h1>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mt-2">
            Master Authentication
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-2">
              Master Passkey
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--os-500)] focus:ring-1 focus:ring-[var(--os-500)] transition-all"
              placeholder="••••••••"
              required
            />
          </div>
          {error && <p className="text-xs text-[var(--danger)] text-center">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[var(--os-600)] hover:bg-[var(--os-500)] text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors uppercase tracking-wider disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Unlock Portal"}
          </button>
        </form>
      </div>
    </div>
  );
}
