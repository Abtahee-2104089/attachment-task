"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CrudPanel, CrudField } from "./CrudPanel";
import { Id } from "@/convex/_generated/dataModel";

type Card = { _id: Id<"whyCards">; icon: string; heading: string; description: string; order: number };

const ICONS = ["Globe2", "Lightbulb", "Users", "Megaphone", "ShieldAlert", "Handshake"];

const FIELDS: CrudField<Card>[] = [
  { key: "icon", label: "Icon (lucide name)", type: "select", options: ICONS },
  { key: "heading", label: "Heading" },
  { key: "description", label: "Description", type: "textarea" },
  { key: "order", label: "Order", type: "number" },
];

export function WhyPanel() {
  const items = useQuery(api.content.listWhyCards) as Card[] | undefined;
  const create = useMutation(api.content.createWhyCard);
  const update = useMutation(api.content.updateWhyCard);
  const remove = useMutation(api.content.removeWhyCard);

  return (
    <CrudPanel<Card>
      title="Why This Summit (3 cards)"
      items={items}
      fields={FIELDS}
      empty={{ _id: "" as Id<"whyCards">, icon: "Sparkles", heading: "", description: "", order: (items?.length ?? 0) + 1 }}
      onCreate={async (d) => { await create({ icon: d.icon as string, heading: d.heading as string, description: d.description as string, order: Number(d.order) || 0 }); }}
      onUpdate={async (id, d) => { await update({ id: id as Id<"whyCards">, icon: d.icon as string, heading: d.heading as string, description: d.description as string, order: Number(d.order) || 0 }); }}
      onRemove={async (id) => { await remove({ id: id as Id<"whyCards"> }); }}
    />
  );
}