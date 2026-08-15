"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { FileText, PlayCircle, BookOpen, Newspaper, FlaskConical } from "lucide-react";
import { notFound } from "next/navigation";

// Media archive is fully Convex-driven; skip static prerender.
export const dynamic = "force-dynamic";

const CATEGORIES = ["books", "research", "reports", "videos", "articles"] as const;
type Category = (typeof CATEGORIES)[number];

const LABELS: Record<Category, { title: string; icon: React.ComponentType<{ className?: string }> }> = {
  books: { title: "Books", icon: BookOpen },
  research: { title: "Research", icon: FlaskConical },
  reports: { title: "Reports", icon: FileText },
  videos: { title: "Videos & Images", icon: PlayCircle },
  articles: { title: "Articles", icon: Newspaper },
};

export default function MediaCategoryPage({ params }: { params: { category: string } }) {
  const category = params.category as Category;
  if (!CATEGORIES.includes(category)) return notFound();

  const items = useQuery(api.content.listMediaByCategory, { category }) ?? [];
  const meta = LABELS[category];
  const Icon = meta.icon;

  return (
    <div className="container-x py-16">
      <span className="eyebrow">Media & Publications</span>
      <h1 className="section-title mt-3 inline-flex items-center gap-3">
        <Icon className="h-7 w-7 text-accent-600" />
        {meta.title}
      </h1>
      <p className="section-lead">Curated reads, research, and recordings from across our network.</p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.length === 0
          ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="card animate-pulse h-48" />
            ))
          : items.map((m) => (
              <article key={m._id} className="card overflow-hidden hover:shadow-md transition">
                <div className="aspect-[16/9] w-full bg-gradient-to-br from-accent-100 to-accent-300 grid place-items-center text-white">
                  <Icon className="h-10 w-10 opacity-80" />
                </div>
                <div className="card-pad">
                  <p className="text-xs uppercase tracking-wider text-ink-400">{m.publishedAt}</p>
                  <h3 className="mt-1 text-base font-semibold text-ink-900">{m.title}</h3>
                  <p className="mt-2 text-sm text-ink-500">{m.description}</p>
                  {m.url && (
                    <a href={m.url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-accent-600 hover:text-accent-700">
                      Open →
                    </a>
                  )}
                </div>
              </article>
            ))}
      </div>
    </div>
  );
}