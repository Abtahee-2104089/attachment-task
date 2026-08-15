"use client";

import React, { useState } from "react";
import { Pencil, Trash2, Plus } from "lucide-react";

export type CrudField<T> = {
  key: keyof T | string;
  label: string;
  type?: "text" | "textarea" | "number" | "checkbox" | "select";
  options?: string[];
};

// Use a branded string so this generic component works across any Convex table
// without depending on the generated TableNames union. Convex IDs are strings at
// runtime, so narrowing to a string brand is safe for component props.
type AnyId = string & { __convexId?: never };

export function CrudPanel<T extends { _id: AnyId }>({
  title,
  items,
  fields,
  onCreate,
  onUpdate,
  onRemove,
  empty,
  extra,
}: {
  title: string;
  items: T[] | undefined;
  fields: CrudField<T>[];
  onCreate: (draft: Record<string, unknown>) => Promise<void>;
  onUpdate: (id: AnyId, draft: Record<string, unknown>) => Promise<void>;
  onRemove: (id: AnyId) => Promise<void>;
  empty?: T;
  extra?: (draft: Record<string, unknown>, setDraft: (d: Record<string, unknown>) => void) => React.ReactNode;
}) {
  const [editingId, setEditingId] = useState<AnyId | null>(null);
  const [draft, setDraft] = useState<Record<string, unknown>>(
    empty ? { ...(empty as Record<string, unknown>) } : {}
  );

  const startEdit = (item: T) => {
    setEditingId(item._id);
    const next: Record<string, unknown> = {};
    for (const f of fields) next[f.key as string] = (item as Record<string, unknown>)[f.key as string];
    setDraft(next);
  };

  const startCreate = () => {
    setEditingId(null);
    setDraft(empty ? { ...(empty as Record<string, unknown>) } : {});
  };

  const save = async () => {
    if (editingId) await onUpdate(editingId, draft);
    else await onCreate(draft);
    setEditingId(null);
    setDraft(empty ? { ...(empty as Record<string, unknown>) } : {});
  };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{title}</h2>
        <button className="btn-secondary" onClick={startCreate}>
          <Plus className="h-4 w-4" /> New
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
        {fields.map((f) => {
          const v = draft[f.key as string] ?? "";
          const label = (
            <label key={f.key as string} className="block text-xs font-semibold uppercase tracking-wider text-ink-600">
              {f.label}
            </label>
          );
          const input = (() => {
            if (f.type === "textarea") {
              return (
                <textarea
                  className="w-full rounded-md border border-ink-200 px-3 py-2 text-sm"
                  rows={3}
                  value={String(v)}
                  onChange={(e) => setDraft({ ...draft, [f.key as string]: e.target.value })}
                />
              );
            }
            if (f.type === "checkbox") {
              return (
                <input
                  type="checkbox"
                  checked={Boolean(v)}
                  onChange={(e) => setDraft({ ...draft, [f.key as string]: e.target.checked })}
                />
              );
            }
            if (f.type === "select") {
              return (
                <select
                  className="w-full rounded-md border border-ink-200 px-3 py-2 text-sm"
                  value={String(v)}
                  onChange={(e) => setDraft({ ...draft, [f.key as string]: e.target.value })}
                >
                  {f.options?.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              );
            }
            return (
              <input
                className="w-full rounded-md border border-ink-200 px-3 py-2 text-sm"
                type={f.type === "number" ? "number" : "text"}
                value={String(v)}
                onChange={(e) => setDraft({ ...draft, [f.key as string]: e.target.value })}
              />
            );
          })();
          return (
            <div key={f.key as string}>
              {label}
              <div className="mt-1.5">{input}</div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button className="btn-secondary" onClick={() => { setEditingId(null); setDraft({}); }}>Cancel</button>
        <button className="btn-primary" onClick={save}>{editingId ? "Update" : "Create"}</button>
      </div>

      {extra && (
        <div className="mt-4 border-t border-ink-100 pt-4">
          {extra(draft, setDraft)}
        </div>
      )}

      <div className="mt-8 border-t border-ink-100 pt-5">
        <h3 className="text-sm font-semibold text-ink-700 mb-3">Existing items ({items?.length ?? 0})</h3>
        <ul className="divide-y divide-ink-100">
          {(items ?? []).map((it) => (
            <li key={it._id} className="flex items-start justify-between gap-3 py-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-ink-900 truncate">
                  {String((it as Record<string, unknown>)[fields[0]?.key as string] ?? "Untitled")}
                </p>
                <p className="text-xs text-ink-500 truncate">
                  {String((it as Record<string, unknown>)[fields[1]?.key as string] ?? "")}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button className="btn-ghost px-2" onClick={() => startEdit(it)}>
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  className="btn-ghost px-2 text-rose-600"
                  onClick={async () => {
                    if (confirm("Delete this item?")) await onRemove(it._id);
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
          {items?.length === 0 && <li className="py-4 text-sm text-ink-400">No items yet.</li>}
        </ul>
      </div>
    </div>
  );
}