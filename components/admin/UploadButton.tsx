"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Loader2, Upload } from "lucide-react";

export function UploadButton({
  onUploaded,
  label = "Upload image",
}: {
  onUploaded: (storageId: string) => void;
  label?: string;
}) {
  const [busy, setBusy] = useState(false);
  const generateUploadUrl = useMutation(api.storage.generateUploadUrl);

  const handleFile = async (file: File) => {
    setBusy(true);
    try {
      const url = await generateUploadUrl();
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      });
      const { storageId } = (await res.json()) as { storageId: string };
      onUploaded(storageId);
    } finally {
      setBusy(false);
    }
  };

  return (
    <label className="btn-secondary cursor-pointer">
      {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
      {label}
      <input
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
        }}
      />
    </label>
  );
}