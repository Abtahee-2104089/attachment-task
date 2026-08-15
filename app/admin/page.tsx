"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Lock, LogOut } from "lucide-react";

const TOKEN_KEY = "summit_admin_token";

// Admin is interactive and session-driven; never prerender.
export const dynamic = "force-dynamic";

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const t = typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;
    if (t) setToken(t);
    setHydrated(true);
  }, []);

  const valid = useQuery(api.auth.validate, token ? { token } : ({ token: "" } as { token: string }));
  const login = useMutation(api.auth.login);
  const logout = useMutation(api.auth.logout);

  if (!hydrated) return null;

  if (!token || valid === false) {
    return (
      <div className="container-x py-20">
        <LoginForm
          onLogin={async (u, p) => {
            try {
              const t = await login({ username: u, password: p });
              localStorage.setItem(TOKEN_KEY, t);
              setToken(t);
            } catch (e) {
              alert((e as Error).message);
            }
          }}
        />
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <div className="flex items-center justify-between border-b border-ink-100 pb-4">
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-accent-600" />
          <h1 className="text-xl font-semibold">Admin · Live editing</h1>
        </div>
        <button
          className="btn-ghost"
          onClick={async () => {
            await logout({ token });
            localStorage.removeItem(TOKEN_KEY);
            setToken(null);
          }}
        >
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>
      <p className="mt-2 text-sm text-ink-500">
        Changes save directly to Convex and update the live site instantly — no redeploy.
      </p>

      <AdminTabs />
    </div>
  );
}

function LoginForm({ onLogin }: { onLogin: (u: string, p: string) => Promise<void> }) {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <div className="max-w-md mx-auto card card-pad">
      <h2 className="text-lg font-semibold">Sign in</h2>
      <p className="mt-1 text-sm text-ink-500">
        Demo credentials: <code className="text-xs">admin</code> / <code className="text-xs">summit2026</code>
      </p>
      <form
        className="mt-4 space-y-3"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          await onLogin(u, p);
          setBusy(false);
        }}
      >
        <input
          className="w-full rounded-md border border-ink-200 px-3 py-2 text-sm focus:border-accent-500 focus:outline-none"
          placeholder="Username"
          value={u}
          onChange={(e) => setU(e.target.value)}
          autoFocus
        />
        <input
          type="password"
          className="w-full rounded-md border border-ink-200 px-3 py-2 text-sm focus:border-accent-500 focus:outline-none"
          placeholder="Password"
          value={p}
          onChange={(e) => setP(e.target.value)}
        />
        <button disabled={busy} className="btn-primary w-full justify-center">
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

import { AdminTabs } from "@/components/admin/AdminTabs";