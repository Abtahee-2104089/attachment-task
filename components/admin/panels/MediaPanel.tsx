"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CrudPanel, CrudField } from "./CrudPanel";
import { UploadButton } from "../UploadButton";
import { StorageImage } from "../StorageImage";
import { Id } from "@/convex/_generated/dataModel";

type Media = {
  _id: Id<"mediaItems">;
  category: "books" | "research" | "reports" | "videos" | "articles";
  title: string;
  description: string;
  url?: string;
  thumbnailId?: Id<"_storage">;
  publishedAt: string;
  order: number;
};

const FIELDS: CrudField<Media>[] = [
  { key: "category", label: "Category", type: "select", options: ["books", "research", "reports", "videos", "articles"] },
  { key: "title", label: "Title" },
  { key: "description", label: "Description", type: "textarea" },
  { key: "url", label: "URL" },
  { key: "publishedAt", label: "Published date (YYYY-MM-DD)" },
  { key: "order", label: "Order", type: "number" },
];

export function MediaPanel() {
  const items = useQuery(api.content.listMedia) as Media[] | undefined;
  const create = useMutation(api.content.createMedia);
  const update = useMutation(api.content.updateMedia);
  const remove = useMutation(api.content.removeMedia);

  return (
    <CrudPanel<Media>
      title="Media & Publications"
      items={items}
      fields={FIELDS}
      empty={{ _id: "" as Id<"mediaItems">, category: "books", title: "", description: "", url: "", publishedAt: new Date().toISOString().slice(0, 10), order: (items?.length ?? 0) + 1 }}
      onCreate={async (d) => {
        await create({
          category: d.category as Media["category"],
          title: d.title as string,
          description: d.description as string,
          url: (d.url as string) || undefined,
          thumbnailId: (d.thumbnailId as Id<"_storage"> | undefined) || undefined,
          publishedAt: d.publishedAt as string,
          order: Number(d.order) || 0,
        });
      }}
      onUpdate={async (id, d) => {
        await update({
          id: id as Id<"mediaItems">,
          category: d.category as Media["category"],
          title: d.title as string,
          description: d.description as string,
          url: (d.url as string) || undefined,
          thumbnailId: (d.thumbnailId as Id<"_storage"> | undefined) || undefined,
          publishedAt: d.publishedAt as string,
          order: Number(d.order) || 0,
        });
      }}
      onRemove={async (id) => { await remove({ id: id as Id<"mediaItems"> }); }}
      extra={(draft, setDraft) => (
        <div className="flex items-center gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-600 mb-1.5">Thumbnail</p>
            <UploadButton onUploaded={(id) => setDraft({ ...draft, thumbnailId: id })} />
          </div>
          {draft.thumbnailId ? (
            <StorageImage id={draft.thumbnailId as Id<"_storage">} className="h-16 w-24 rounded object-cover border border-ink-200" />
          ) : (
            <p className="text-xs text-ink-400">No thumbnail yet.</p>
          )}
        </div>
      )}
    />
  );
}