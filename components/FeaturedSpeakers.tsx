"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FeaturedSpeakers() {
  const speakers = useQuery(api.speakers.listFeatured);
  const items = speakers ?? [];

  return (
    <section id="speakers" className="bg-ink-50/60 py-20">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="eyebrow">Featured speakers</span>
            <h2 className="section-title mt-3">Voices shaping the agenda</h2>
            <p className="section-lead">A small selection of this year's headline speakers.</p>
          </div>
          <Link href="/about/team" className="inline-flex items-center gap-2 text-sm font-semibold text-accent-600 hover:text-accent-700">
            View full roster <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5">
          {items.length === 0
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="card animate-pulse h-72" />
              ))
            : items.map((s) => (
                <article key={s._id} className="card overflow-hidden hover:shadow-md transition">
                  <div className="aspect-square w-full bg-gradient-to-br from-accent-100 to-accent-300 grid place-items-center text-3xl font-bold text-white/90">
                    {s.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                  </div>
                  <div className="card-pad">
                    <h3 className="text-base font-semibold text-ink-900">{s.name}</h3>
                    <p className="mt-1 text-sm text-ink-700">{s.title}</p>
                    <p className="mt-1 text-xs text-ink-500">{s.organization}</p>
                  </div>
                </article>
              ))}
        </div>
      </div>
    </section>
  );
}