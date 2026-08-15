"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CrudPanel, CrudField } from "./CrudPanel";
import { UploadButton } from "../UploadButton";
import { StorageImage } from "../StorageImage";
import { Id } from "@/convex/_generated/dataModel";

type Advisory = { _id: Id<"advisory">; name: string; title: string; organization: string; bio: string; photoId?: Id<"_storage">; order: number };

const FIELDS: CrudField<Advisory>[] = [
  { key: "name", label: "Name" },
  { key: "title", label: "Title" },
  { key: "organization", label: "Organization" },
  { key: "bio", label: "Bio", type: "textarea" },
  { key: "order", label: "Order", type: "number" },
];

export function AdvisoryPanel() {
  const items = useQuery(api.advisory.list) as Advisory[] | undefined;
  const create = useMutation(api.advisory.create);
  const update = useMutation(api.advisory.update);
  const remove = useMutation(api.advisory.remove);

  return (
    <CrudPanel<Advisory>
      title="Advisory Council"
      items={items}
      fields={FIELDS}
      empty={{ _id: "" as Id<"advisory">, name: "", title: "", organization: "", bio: "", order: (items?.length ?? 0) + 1 }}
      onCreate={async (d) => {
        await create({ name: d.name as string, title: d.title as string, organization: d.organization as string, bio: d.bio as string, order: Number(d.order) || 0, photoId: (d.photoId as Id<"_storage"> | undefined) || undefined });
      }}
      onUpdate={async (id, d) => {
        await update({ id: id as Id<"advisory">, name: d.name as string, title: d.title as string, organization: d.organization as string, bio: d.bio as string, order: Number(d.order) || 0, photoId: (d.photoId as Id<"_storage"> | undefined) || undefined });
      }}
      onRemove={async (id) => { await remove({ id: id as Id<"advisory"> }); }}
      extra={(draft, setDraft) => (
        <div className="flex items-center gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-600 mb-1.5">Photo</p>
            <UploadButton onUploaded={(id) => setDraft({ ...draft, photoId: id })} />
          </div>
          {draft.photoId ? (
            <StorageImage id={draft.photoId as Id<"_storage">} className="h-16 w-16 rounded-full object-cover border border-ink-200" />
          ) : (
            <p className="text-xs text-ink-400">No photo yet.</p>
          )}
        </div>
      )}
    />
  );
}