"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CrudPanel, CrudField } from "./CrudPanel";
import { Id } from "@/convex/_generated/dataModel";
import { useState } from "react";

type Region = { _id: Id<"regionalFocus">; region: string; summary: string; issues: string[]; order: number };

const FIELDS: CrudField<Region>[] = [
  { key: "region", label: "Region" },
  { key: "summary", label: "Summary", type: "textarea" },
  { key: "order", label: "Order", type: "number" },
];

export function RegionalPanel() {
  const items = useQuery(api.content.listRegional) as Region[] | undefined;
  const create = useMutation(api.content.createRegional);
  const update = useMutation(api.content.updateRegional);
  const remove = useMutation(api.content.removeRegional);
  const [issuesCsv, setIssuesCsv] = useState("");

  return (
    <div className="card p-6">
      <h2 className="text-lg font-semibold">Regional Focus</h2>
      <p className="text-sm text-ink-500">Each region has a summary and a list of issue tags.</p>

      <div className="mt-4">
        <CrudPanel<Region>
          title=""
          items={items}
          fields={FIELDS}
          empty={{ _id: "" as Id<"regionalFocus">, region: "", summary: "", issues: [], order: (items?.length ?? 0) + 1 }}
          onCreate={async (d) => {
            await create({ region: d.region as string, summary: d.summary as string, issues: issuesCsv.split(",").map((s) => s.trim()).filter(Boolean), order: Number(d.order) || 0 });
            setIssuesCsv("");
          }}
          onUpdate={async (id, d) => {
            await update({ id: id as Id<"regionalFocus">, region: d.region as string, summary: d.summary as string, issues: issuesCsv.split(",").map((s) => s.trim()).filter(Boolean), order: Number(d.order) || 0 });
            setIssuesCsv("");
          }}
          onRemove={async (id) => { await remove({ id: id as Id<"regionalFocus"> }); }}
        />
      </div>

      <div className="mt-3">
        <label className="block text-xs font-semibold uppercase tracking-wider text-ink-600">Issues (comma-separated)</label>
        <input
          className="mt-1.5 w-full rounded-md border border-ink-200 px-3 py-2 text-sm"
          value={issuesCsv}
          onChange={(e) => setIssuesCsv(e.target.value)}
          placeholder="e.g. Drought resilience, Maritime security"
        />
      </div>
    </div>
  );
}