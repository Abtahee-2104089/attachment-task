"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export function AboutPageView({ slug }: { slug: string }) {
  const page = useQuery(api.content.getAboutBySlug, { slug });
  if (!page) {
    return (
      <div className="container-x py-16">
        <div className="card card-pad animate-pulse h-72" />
      </div>
    );
  }
  return (
    <div className="container-x py-16">
      <span className="eyebrow">About</span>
      <h1 className="section-title mt-3">{page.title}</h1>
      <p className="section-lead">{page.subtitle}</p>
      <div className="mt-10 max-w-3xl space-y-5 text-ink-700 leading-relaxed">
        {page.body.split("\n\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </div>
  );
}