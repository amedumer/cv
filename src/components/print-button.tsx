"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-1.5 rounded-sm border border-zinc-300 bg-white px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-zinc-700 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 print:hidden"
      aria-label="Print or save CV as PDF"
    >
      <Printer className="h-3 w-3" strokeWidth={2} />
      <span>PDF</span>
    </button>
  );
}
