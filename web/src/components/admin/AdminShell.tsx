"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { api, loadMe, type Me } from "@/lib/adminApi";

const MeCtx = createContext<Me | null>(null);
export const useMe = () => useContext(MeCtx);

const nav = [
  { href: "/admin", label: "Overview", perm: "reports.read" },
  { href: "/admin/leads", label: "Leads", perm: "leads.read" },
  { href: "/admin/leads?view=pipeline", label: "Sales Pipeline", perm: "leads.read" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [me, setMe] = useState<Me | null>(null);
  const [ready, setReady] = useState(false);
  const isLogin = pathname === "/admin/login";

  useEffect(() => {
    loadMe().then((m) => {
      setMe(m);
      setReady(true);
      if (!m && !isLogin) router.replace("/admin/login");
    });
  }, [isLogin, router]);

  if (isLogin) return <div className="min-h-screen bg-mist">{children}</div>;
  if (!ready || !me) return <div className="p-10 text-body">Loading…</div>;

  return (
    <MeCtx.Provider value={me}>
      <div className="min-h-screen bg-mist">
        <header className="border-b border-line bg-white">
          <div className="flex h-16 items-center justify-between gap-6 px-4 sm:px-8">
            <div className="flex items-center gap-8">
              <Link href="/admin" className="flex items-center gap-2">
                <Image src="/images/manima-emblem.png" alt="" width={47} height={32} className="h-8 w-auto" />
                <span className="font-serif text-lg text-navy-900">Manima Admin</span>
              </Link>
              <nav aria-label="Admin" className="hidden gap-1 text-sm font-medium md:flex">
                {nav.filter((n) => me.permissions.includes(n.perm)).map((n) => (
                  <Link key={n.href} href={n.href} className={`rounded px-3 py-2 hover:bg-mist ${pathname === n.href.split("?")[0] ? "text-orange-700" : "text-ink"}`}>{n.label}</Link>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="hidden text-body sm:inline">{me.name} · {me.role.replace(/_/g, " ")}</span>
              <button
                className="rounded border border-line px-3 py-1.5 hover:bg-mist"
                onClick={async () => {
                  await api("/auth/logout", { method: "POST" }).catch(() => {});
                  router.replace("/admin/login");
                }}
              >
                Sign out
              </button>
            </div>
          </div>
        </header>
        <main className="px-4 py-8 sm:px-8">{children}</main>
      </div>
    </MeCtx.Provider>
  );
}
