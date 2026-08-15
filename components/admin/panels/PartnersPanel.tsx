"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CrudPanel, CrudField } from "./CrudPanel";
import { UploadButton } from "../UploadButton";
import { StorageImage } from "../StorageImage";
import { Id } from "@/convex/_generated/dataModel";

type Partner = {
  _id: Id<"partners">;
  name: string;
  tier: "platinum" | "gold" | "silver" | "community";
  logoId?: Id<"_storage">;
  url?: string;
  order: number;
};

const FIELDS: CrudField<Partner>[] = [
  { key: "name", label: "Name" },
  { key: "tier", label: "Tier", type: "select", options: ["platinum", "gold", "silver", "community"] },
  { key: "url", label: "URL" },
  { key: "order", label: "Order", type: "number" },
];

export function PartnersPanel() {
  const items = useQuery(api.partners.list) as Partner[] | undefined;
  const create = useMutation(api.partners.create);
  const update = useMutation(api.partners.update);
  const remove = useMutation(api.partners.remove);

  return (
    <CrudPanel<Partner>
      title="Partners & Sponsors"
      items={items}
      fields={FIELDS}
      empty={{ _id: "" as Id<"partners">, name: "", tier: "community", url: "", order: (items?.length ?? 0) + 1 }}
      onCreate={async (d) => {
        await create({ name: d.name as string, tier: d.tier as Partner["tier"], url: d.url as string, order: Number(d.order) || 0, logoId: (d.logoId as Id<"_storage"> | undefined) || undefined });
      }}
      onUpdate={async (id, d) => {
        await update({ id: id as Id<"partners">, name: d.name as string, tier: d.tier as Partner["tier"], url: d.url as string, order: Number(d.order) || 0, logoId: (d.logoId as Id<"_storage"> | undefined) || undefined });
      }}
      onRemove={async (id) => { await remove({ id: id as Id<"partners"> }); }}
      extra={(draft, setDraft) => (
        <div className="flex items-center gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-600 mb-1.5">Logo</p>
            <UploadButton onUploaded={(id) => setDraft({ ...draft, logoId: id })} />
          </div>
          {draft.logoId ? (
            <StorageImage id={draft.logoId as Id<"_storage">} className="h-12 w-24 object-contain bg-white border border-ink-200 rounded p-1" />
          ) : (
            <p className="text-xs text-ink-400">No logo yet (text fallback will render).</p>
          )}
        </div>
      )}
    />
  );
}