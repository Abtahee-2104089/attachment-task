"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export function PartnersMarquee() {
  const partners = useQuery(api.partners.list);
  const items = partners ?? [];
  if (items.length === 0) return null;

  // Render twice for seamless marquee loop.
  const loop = [...items, ...items];

  return (
    <section className="py-14 border-y border-ink-100 bg-white overflow-hidden">
      <div className="container-x mb-6 flex items-end justify-between">
        <div>
          <span className="eyebrow">Partners & sponsors</span>
          <h2 className="mt-3 text-xl font-semibold text-ink-900">Backed by leading institutions</h2>
        </div>
      </div>
      <div className="relative">
        <div className="flex w-max animate-marquee gap-10 px-6">
          {loop.map((p, i) => (
            <div
              key={`${p._id}-${i}`}
              className="flex h-16 w-44 shrink-0 items-center justify-center rounded-lg border border-ink-100 bg-ink-50/40 px-4 text-sm font-semibold text-ink-600"
            >
              {p.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}