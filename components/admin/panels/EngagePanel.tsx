"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CrudPanel, CrudField } from "./CrudPanel";
import { Id } from "@/convex/_generated/dataModel";

type Engage = { _id: Id<"engageCards">; icon: string; heading: string; description: string; ctaLabel: string; ctaUrl: string; order: number };

const ICONS = ["Megaphone", "Handshake", "Calendar", "Users", "Mail", "HeartHandshake"];

const FIELDS: CrudField<Engage>[] = [
  { key: "icon", label: "Icon", type: "select", options: ICONS },
  { key: "heading", label: "Heading" },
  { key: "description", label: "Description", type: "textarea" },
  { key: "ctaLabel", label: "CTA Label" },
  { key: "ctaUrl", label: "CTA URL" },
  { key: "order", label: "Order", type: "number" },
];

export function EngagePanel() {
  const items = useQuery(api.content.listEngage) as Engage[] | undefined;
  const create = useMutation(api.content.createEngage);
  const update = useMutation(api.content.updateEngage);
  const remove = useMutation(api.content.removeEngage);

  return (
    <CrudPanel<Engage>
      title="Engage Cards"
      items={items}
      fields={FIELDS}
      empty={{ _id: "" as Id<"engageCards">, icon: "Sparkles", heading: "", description: "", ctaLabel: "", ctaUrl: "#", order: (items?.length ?? 0) + 1 }}
      onCreate={async (d) => { await create({ icon: d.icon as string, heading: d.heading as string, description: d.description as string, ctaLabel: d.ctaLabel as string, ctaUrl: d.ctaUrl as string, order: Number(d.order) || 0 }); }}
      onUpdate={async (id, d) => { await update({ id: id as Id<"engageCards">, icon: d.icon as string, heading: d.heading as string, description: d.description as string, ctaLabel: d.ctaLabel as string, ctaUrl: d.ctaUrl as string, order: Number(d.order) || 0 }); }}
      onRemove={async (id) => { await remove({ id: id as Id<"engageCards"> }); }}
    />
  );
}