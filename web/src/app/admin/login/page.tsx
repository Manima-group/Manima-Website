"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { login } from "@/lib/adminApi";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form
        className="w-full max-w-sm border border-line bg-white p-8"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError("");
          try {
            const me = await login(email, password);
            router.replace(me.permissions.includes("reports.read") ? "/admin" : "/admin/leads");
          } catch (err) {
            setError((err as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        <Image src="/images/manima-logo.png" alt="Manima" width={139} height={120} className="mx-auto h-24 w-auto" />
        <h1 className="mt-6 text-center text-xl font-bold text-ink">Admin sign in</h1>
        <label htmlFor="email" className="field-label mt-6">Email</label>
        <input id="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className="field-input" />
        <label htmlFor="password" className="field-label mt-4">Password</label>
        <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="field-input" />
        {error && <p role="alert" className="field-error mt-3">{error}</p>}
        <button className="btn btn-primary mt-6 w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </div>
  );
}
