"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CrudPanel, CrudField } from "./CrudPanel";
import { UploadButton } from "../UploadButton";
import { StorageImage } from "../StorageImage";
import { Id } from "@/convex/_generated/dataModel";

type Speaker = {
  _id: Id<"speakers">;
  name: string;
  title: string;
  organization: string;
  bio: string;
  photoId?: Id<"_storage">;
  featured: boolean;
  order: number;
};

const FIELDS: CrudField<Speaker>[] = [
  { key: "name", label: "Name" },
  { key: "title", label: "Title" },
  { key: "organization", label: "Organization" },
  { key: "bio", label: "Bio", type: "textarea" },
  { key: "featured", label: "Featured on homepage", type: "checkbox" },
  { key: "order", label: "Order", type: "number" },
];

export function SpeakersPanel() {
  const items = useQuery(api.speakers.list) as Speaker[] | undefined;
  const create = useMutation(api.speakers.create);
  const update = useMutation(api.speakers.update);
  const remove = useMutation(api.speakers.remove);

  return (
    <CrudPanel<Speaker>
      title="Speakers"
      items={items}
      fields={FIELDS}
      empty={{
        _id: "" as Id<"speakers">,
        name: "",
        title: "",
        organization: "",
        bio: "",
        featured: false,
        order: (items?.length ?? 0) + 1,
      }}
      onCreate={async (d) => {
        await create({
          name: d.name as string,
          title: d.title as string,
          organization: d.organization as string,
          bio: d.bio as string,
          featured: Boolean(d.featured),
          order: Number(d.order) || 0,
          photoId: (d.photoId as Id<"_storage"> | undefined) || undefined,
        });
      }}
      onUpdate={async (id, d) => {
        await update({
          id: id as Id<"speakers">,
          name: d.name as string,
          title: d.title as string,
          organization: d.organization as string,
          bio: d.bio as string,
          featured: Boolean(d.featured),
          order: Number(d.order) || 0,
          photoId: (d.photoId as Id<"_storage"> | undefined) || undefined,
        });
      }}
      onRemove={async (id) => { await remove({ id: id as Id<"speakers"> }); }}
      extra={(draft, setDraft) => (
        <div className="flex items-center gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-600 mb-1.5">Photo</p>
            <UploadButton
              onUploaded={(id) => setDraft({ ...draft, photoId: id })}
            />
          </div>
          {draft.photoId ? (
            <StorageImage id={draft.photoId as Id<"_storage">} className="h-16 w-16 rounded-full object-cover border border-ink-200" />
          ) : (
            <p className="text-xs text-ink-400">No photo uploaded yet.</p>
          )}
        </div>
      )}
    />
  );
}