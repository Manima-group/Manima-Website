"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { readConsent, type ConsentState } from "@/lib/consent";
import { captureAttribution, track } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA4_ID; // e.g. G-XXXX — never hardcoded
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

function inject(id: string, src: string, inline?: string) {
  if (document.getElementById(id)) return;
  if (inline) {
    const s = document.createElement("script");
    s.id = `${id}-inline`;
    s.text = inline;
    document.head.appendChild(s);
  }
  const s = document.createElement("script");
  s.id = id;
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

export function Analytics() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<ConsentState | null>(null);

  useEffect(() => {
    captureAttribution();
    setConsent(readConsent());
    const on = (e: Event) => setConsent((e as CustomEvent<ConsentState>).detail);
    window.addEventListener("manima:consent", on);
    return () => window.removeEventListener("manima:consent", on);
  }, []);

  // Basic consent mode: tags are not loaded at all until analytics consent is given.
  useEffect(() => {
    if (!consent?.categories.analytics) return;
    const ad = consent.categories.marketing ? "granted" : "denied";
    const base = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)};window.gtag=gtag;gtag('consent','default',{analytics_storage:'granted',ad_storage:'${ad}',ad_user_data:'${ad}',ad_personalization:'${ad}'});`;
    if (GTM_ID) inject("gtm", `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`, `${base}dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});`);
    else if (GA_ID) inject("ga4", `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`, `${base}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`);
  }, [consent]);

  useEffect(() => {
    if (!pathname) return;
    track("page_view", { page_path: pathname });
    const map: [RegExp, string][] = [
      [/^\/services\/digital-twin/, "digital_twin_view"],
      [/^\/services\/ai-ml/, "ai_ml_service_view"],
      [/^\/services\/ai-chatbot/, "chatbot_service_view"],
      [/^\/services\//, "service_view"],
      [/^\/products\//, "product_view"],
      [/^\/case-studies\//, "case_study_view"],
      [/^\/training/, "training_view"],
    ];
    const hit = map.find(([re]) => re.test(pathname));
    if (hit) track(hit[1], { page_path: pathname });
  }, [pathname]);

  return null;
}
