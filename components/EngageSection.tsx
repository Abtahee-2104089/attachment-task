"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import * as Icons from "lucide-react";
import Link from "next/link";

export function EngageSection() {
  const cards = useQuery(api.content.listEngage);
  const items = cards ?? [];

  return (
    <section id="engage" className="container-x py-20">
      <div className="max-w-2xl">
        <span className="eyebrow">Engage</span>
        <h2 className="section-title mt-3">Get involved beyond the room</h2>
        <p className="section-lead">
          Whether you amplify our reach, partner with us, or join our volunteer corps — there are
          many ways to make this summit a success.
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
                <div key={c._id} className="card card-pad hover:shadow-md transition flex flex-col">
                  <div className="grid h-11 w-11 place-items-center rounded-lg bg-accent-50 text-accent-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-ink-900">{c.heading}</h3>
                  <p className="mt-2 text-sm text-ink-500 flex-1">{c.description}</p>
                  <Link href={c.ctaUrl || "#"} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-600 hover:text-accent-700">
                    {c.ctaLabel} →
                  </Link>
                </div>
              );
            })}
      </div>
    </section>
  );
}