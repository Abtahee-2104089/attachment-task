"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";

export function StorageImage({ id, className }: { id?: Id<"_storage">; className?: string }) {
  const url = useQuery(api.storage.getUrl, id ? { storageId: id } : ({ storageId: "" } as { storageId: Id<"_storage"> }));
  if (!id || !url) return null;
  return <img src={url as string} alt="" className={className} />;
}