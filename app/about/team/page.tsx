"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export const dynamic = "force-dynamic";

export default function TeamPage() {
  const team = useQuery(api.team.list);
  const items = team ?? [];

  return (
    <div className="container-x py-16">
      <span className="eyebrow">About</span>
      <h1 className="section-title mt-3">Organizing team</h1>
      <p className="section-lead">
        The small, full-time secretariat that runs the Summit year-round, from strategy and
        partnerships through to logistics and accessibility.
      </p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.length === 0
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card animate-pulse h-72" />
            ))
          : items.map((m) => (
              <article key={m._id} className="card overflow-hidden hover:shadow-md transition">
                <div className="aspect-square w-full bg-gradient-to-br from-accent-100 to-accent-300 grid place-items-center text-3xl font-bold text-white/90">
                  {m.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                </div>
                <div className="card-pad">
                  <h3 className="text-base font-semibold text-ink-900">{m.name}</h3>
                  <p className="mt-1 text-sm text-accent-600 font-medium">{m.role}</p>
                  <p className="mt-2 text-sm text-ink-500">{m.bio}</p>
                </div>
              </article>
            ))}
      </div>
    </div>
  );
}