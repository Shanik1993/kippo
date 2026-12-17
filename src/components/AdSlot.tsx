"use client";

import { useEffect } from "react";

interface AdSlotProps {
  slotId: string;
  format?: "horizontal" | "rectangle";
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({
  slotId,
  format = "horizontal",
  className = "",
}: AdSlotProps) {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  useEffect(() => {
    if (!clientId) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore duplicate push errors in dev strict mode
    }
  }, [clientId]);

  if (!clientId) {
    return null;
  }

  const minHeightClass =
    format === "rectangle" ? "min-h-[250px]" : "min-h-[96px]";

  return (
    <aside
      aria-label="Advertisement"
      className={`my-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#0b193d]/70 p-3 text-center ${minHeightClass} ${className}`}
    >
      <span className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        Advertisement
      </span>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
