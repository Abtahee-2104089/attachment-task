"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export const dynamic = "force-dynamic";

export default function AdvisoryPage() {
  const members = useQuery(api.advisory.list);
  const items = members ?? [];

  return (
    <div className="container-x py-16">
      <span className="eyebrow">About</span>
      <h1 className="section-title mt-3">Advisory Council</h1>
      <p className="section-lead">
        A standing council of senior statespeople, practitioners, and thinkers who guide the
        Summit's strategic direction.
      </p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
        {items.length === 0
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card card-pad animate-pulse h-40" />
            ))
          : items.map((m) => (
              <article key={m._id} className="card card-pad hover:shadow-md transition flex gap-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent-100 to-accent-300 text-xl font-bold text-white/90">
                  {m.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-ink-900">{m.name}</h3>
                  <p className="text-sm text-accent-600">{m.title}</p>
                  <p className="text-sm text-ink-700">{m.organization}</p>
                  <p className="mt-2 text-sm text-ink-500">{m.bio}</p>
                </div>
              </article>
            ))}
      </div>
    </div>
  );
}