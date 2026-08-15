"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useState } from "react";
import { Save } from "lucide-react";

type AboutPage = { _id: Id<"aboutPages">; slug: string; title: string; subtitle: string; body: string; order: number };

const SLUGS: Array<{ slug: string; title: string }> = [
  { slug: "overview", title: "Overview" },
  { slug: "resolution", title: "Summit Resolution" },
  { slug: "five-year-plan", title: "5-Year Plan" },
  { slug: "partnership", title: "Partnership Framework" },
];

export function AboutPanel() {
  const list = useQuery(api.content.listAbout) as AboutPage[] | undefined;
  const upsert = useMutation(api.content.upsertAbout);

  return (
    <div className="space-y-6">
      {SLUGS.map((s) => {
        const page = list?.find((p) => p.slug === s.slug);
        return <AboutEditor key={s.slug} page={page} fallbackTitle={s.title} onSave={upsert} />;
      })}
    </div>
  );
}

function AboutEditor({
  page,
  fallbackTitle,
  onSave,
}: {
  page?: AboutPage;
  fallbackTitle: string;
  onSave: (args: { slug: string; title: string; subtitle: string; body: string; order: number }) => Promise<Id<"aboutPages">>;
}) {
  const [title, setTitle] = useState(page?.title ?? fallbackTitle);
  const [subtitle, setSubtitle] = useState(page?.subtitle ?? "");
  const [body, setBody] = useState(page?.body ?? "");
  const [order, setOrder] = useState(page?.order ?? 0);

  return (
    <div className="card p-6">
      <h2 className="text-lg font-semibold">{fallbackTitle}</h2>
      <div className="mt-4 space-y-3">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink-600">Title</label>
          <input className="mt-1 w-full rounded-md border border-ink-200 px-3 py-2 text-sm" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink-600">Subtitle</label>
          <input className="mt-1 w-full rounded-md border border-ink-200 px-3 py-2 text-sm" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink-600">Body (use blank lines for paragraphs)</label>
          <textarea className="mt-1 w-full rounded-md border border-ink-200 px-3 py-2 text-sm" rows={10} value={body} onChange={(e) => setBody(e.target.value)} />
        </div>
        <div className="w-32">
          <label className="block text-xs font-semibold uppercase tracking-wider text-ink-600">Order</label>
          <input type="number" className="mt-1 w-full rounded-md border border-ink-200 px-3 py-2 text-sm" value={order} onChange={(e) => setOrder(Number(e.target.value))} />
        </div>
        <button
          className="btn-primary"
          onClick={async () => {
            await onSave({ slug: page?.slug ?? fallbackTitle.toLowerCase().replace(/\s+/g, "-"), title, subtitle, body, order });
          }}
        >
          <Save className="h-4 w-4" /> Save
        </button>
      </div>
    </div>
  );
}