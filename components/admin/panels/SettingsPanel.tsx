"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState } from "react";
import { Save } from "lucide-react";

const FIELDS: Array<{ key: string; label: string; type?: "text" | "date" | "textarea" }> = [
  { key: "eventDate", label: "Event start date/time (ISO)", type: "text" },
  { key: "eventEndDate", label: "Event end date/time (ISO)", type: "text" },
  { key: "eventLocation", label: "Location" },
  { key: "eventFormat", label: "Format" },
  { key: "heroTitle", label: "Hero title" },
  { key: "heroTagline", label: "Hero tagline", type: "textarea" },
  { key: "contactEmail", label: "Contact email" },
  { key: "contactPhone", label: "Contact phone" },
  { key: "contactAddress", label: "Contact address", type: "textarea" },
  { key: "socialTwitter", label: "Twitter URL" },
  { key: "socialLinkedIn", label: "LinkedIn URL" },
  { key: "socialYouTube", label: "YouTube URL" },
  { key: "socialFacebook", label: "Facebook URL" },
];

export function SettingsPanel() {
  const all = useQuery(api.settings.list) ?? [];
  const map: Record<string, unknown> = {};
  for (const r of all) map[r.key] = r.value;

  const [draft, setDraft] = useState<Record<string, string>>({});
  const upsert = useMutation(api.settings.upsert);

  return (
    <div className="card p-6">
      <h2 className="text-lg font-semibold">Event & brand</h2>
      <p className="text-sm text-ink-500">These values drive the hero, footer, and countdown.</p>
      <div className="mt-5 space-y-4">
        {FIELDS.map((f) => {
          const v = draft[f.key] ?? ((map[f.key] as string) ?? "");
          return (
            <div key={f.key} className="grid grid-cols-1 md:grid-cols-[200px_1fr_auto] items-start gap-2">
              <label className="text-sm font-medium text-ink-700 md:pt-2">{f.label}</label>
              {f.type === "textarea" ? (
                <textarea
                  className="w-full rounded-md border border-ink-200 px-3 py-2 text-sm"
                  rows={3}
                  value={v}
                  onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })}
                />
              ) : (
                <input
                  className="w-full rounded-md border border-ink-200 px-3 py-2 text-sm"
                  value={v}
                  onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })}
                />
              )}
              <button
                className="btn-secondary md:w-auto"
                onClick={async () => {
                  await upsert({ key: f.key, value: v });
                  const next = { ...draft };
                  delete next[f.key];
                  setDraft(next);
                }}
              >
                <Save className="h-4 w-4" /> Save
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}