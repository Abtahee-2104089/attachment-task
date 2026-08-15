"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import * as Icons from "lucide-react";

export function KeyIssues() {
  const issues = useQuery(api.content.listKeyIssues);
  const items = issues ?? [];

  return (
    <section className="relative bg-ink-900 text-white py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(99,102,241,0.18),transparent_60%)]" />
      <div className="relative container-x">
        <div className="max-w-2xl">
          <span className="eyebrow text-accent-300">Key issues</span>
          <h2 className="section-title mt-3 text-white">What the summit will tackle</h2>
          <p className="section-lead text-ink-300">
            Six thematic tracks with explicit deliverables, working-group leads, and accountability
            milestones in the 5-Year Plan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.length === 0
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-44 rounded-xl bg-white/5 animate-pulse" />
              ))
            : items.map((it) => {
                const Icon = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[it.icon] ?? Icons.Sparkles;
                return (
                  <div
                    key={it._id}
                    className="group rounded-xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-accent-400/40 hover:bg-white/[0.06]"
                  >
                    <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent-500/15 text-accent-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-white">{it.title}</h3>
                    <p className="mt-2 text-sm text-ink-300 leading-relaxed">{it.description}</p>
                  </div>
                );
              })}
        </div>
      </div>
    </section>
  );
}