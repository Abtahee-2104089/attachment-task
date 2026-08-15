"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export function RegionalFocus() {
  const regions = useQuery(api.content.listRegional);
  const items = regions ?? [];

  return (
    <section id="regional-focus" className="container-x py-20">
      <div className="max-w-2xl">
        <span className="eyebrow">Regional focus</span>
        <h2 className="section-title mt-3">Connected issues across the wider region</h2>
        <p className="section-lead">
          Each regional desk curates a focused workstream for the Summit, contributing to the
          Resolution and 5-Year Plan.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
        {items.length === 0
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card card-pad animate-pulse h-40" />
            ))
          : items.map((r) => (
              <div key={r._id} className="card card-pad hover:shadow-md transition">
                <h3 className="text-lg font-semibold text-ink-900">{r.region}</h3>
                <p className="mt-2 text-sm text-ink-500">{r.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {r.issues.map((i) => (
                    <li key={i} className="rounded-full bg-accent-50 px-3 py-1 text-xs font-medium text-accent-700">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
      </div>
    </section>
  );
}