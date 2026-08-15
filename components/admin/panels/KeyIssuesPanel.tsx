"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CrudPanel, CrudField } from "./CrudPanel";
import { Id } from "@/convex/_generated/dataModel";

type Issue = { _id: Id<"keyIssues">; icon: string; title: string; description: string; order: number };

const ICONS = ["ShieldAlert", "Leaf", "Cpu", "GraduationCap", "HeartPulse", "Banknote"];

const FIELDS: CrudField<Issue>[] = [
  { key: "icon", label: "Icon", type: "select", options: ICONS },
  { key: "title", label: "Title" },
  { key: "description", label: "Description", type: "textarea" },
  { key: "order", label: "Order", type: "number" },
];

export function KeyIssuesPanel() {
  const items = useQuery(api.content.listKeyIssues) as Issue[] | undefined;
  const create = useMutation(api.content.createKeyIssue);
  const update = useMutation(api.content.updateKeyIssue);
  const remove = useMutation(api.content.removeKeyIssue);

  return (
    <CrudPanel<Issue>
      title="Key Issues (dark section)"
      items={items}
      fields={FIELDS}
      empty={{ _id: "" as Id<"keyIssues">, icon: "Sparkles", title: "", description: "", order: (items?.length ?? 0) + 1 }}
      onCreate={async (d) => { await create({ icon: d.icon as string, title: d.title as string, description: d.description as string, order: Number(d.order) || 0 }); }}
      onUpdate={async (id, d) => { await update({ id: id as Id<"keyIssues">, icon: d.icon as string, title: d.title as string, description: d.description as string, order: Number(d.order) || 0 }); }}
      onRemove={async (id) => { await remove({ id: id as Id<"keyIssues"> }); }}
    />
  );
}