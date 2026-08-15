"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import * as Icons from "lucide-react";

export function WhyThisSummit() {
  const cards = useQuery(api.content.listWhyCards);
  const items = cards ?? [];

  return (
    <section className="container-x py-20">
      <div className="max-w-2xl">
        <span className="eyebrow">Why this summit</span>
        <h2 className="section-title mt-3">A convening built for durable cooperation</h2>
        <p className="section-lead">
          We bring together decision-makers, researchers, and grassroots leaders to translate shared
          priorities into time-bound commitments with clear ownership.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        {items.length === 0
          ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="card card-pad animate-pulse h-44" />
            ))
          : items.map((c) => {
              const Icon = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[c.icon] ?? Icons.Sparkles;
              return (
                <div key={c._id} className="card card-pad hover:shadow-md transition">
                  <div className="grid h-11 w-11 place-items-center rounded-lg bg-accent-50 text-accent-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-ink-900">{c.heading}</h3>
                  <p className="mt-2 text-sm text-ink-500 leading-relaxed">{c.description}</p>
                </div>
              );
            })}
      </div>
    </section>
  );
}