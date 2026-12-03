"use client";
// Scripted demonstration only. It does not call any AI model.
import { useState } from "react";
import Link from "next/link";

const script: Record<string, string> = {
  "What does Manima do?": "Manima builds custom software, AI/ML applications, chatbots and agents, Digital Twin integrations and business automation, and runs corporate and college AI training.",
  "Can you connect a chatbot to our CRM?": "Yes, where your CRM has an API. The chatbot can create or update leads with the details collected in the conversation, using only the actions you approve.",
  "How much does a chatbot cost?": "It depends on channels, knowledge sources and integrations, so I can't quote a price. Our team can give you an estimate after a short call.",
  "I'd like to talk to a person.": "Of course. You can submit your requirements, call +91 93912 67369, or message us on WhatsApp, and a member of the team will respond.",
};

export function ChatbotDemo() {
  const [log, setLog] = useState<[string, string][]>([]);
  return (
    <div className="border border-line">
      <div className="flex items-center justify-between border-b border-line bg-mist px-5 py-3">
        <span className="text-sm font-semibold text-ink">Try the flow</span>
        <span className="rounded-[3px] bg-white px-2 py-0.5 text-xs font-semibold text-orange-700 ring-1 ring-orange-200">Scripted demonstration</span>
      </div>
      <div className="space-y-3 p-5 text-[0.95rem]" aria-live="polite">
        <p className="max-w-[85%] rounded-[4px] bg-mist p-3">Hello! I&apos;m Kokila, Manima&apos;s business assistant. Pick a question below.</p>
        {log.map(([q, a], i) => (
          <div key={i} className="space-y-3">
            <p className="ml-auto max-w-[85%] rounded-[4px] bg-orange-700 p-3 text-white">{q}</p>
            <p className="max-w-[85%] rounded-[4px] bg-mist p-3">{a}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line p-4">
        {Object.keys(script).map((q) => (
          <button key={q} type="button" onClick={() => setLog((l) => [...l, [q, script[q]]])} className="rounded-[4px] border border-line px-3 py-2 text-sm hover:border-orange-600 hover:text-orange-700">{q}</button>
        ))}
      </div>
      <p className="border-t border-line px-5 py-3 text-xs text-body">Pre-written answers to show the conversation design. Not connected to a live AI model. <Link href="/submit-requirements" className="underline">Talk to the team</Link>.</p>
    </div>
  );
}
