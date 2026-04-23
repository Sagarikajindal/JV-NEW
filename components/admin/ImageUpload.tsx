"use client";

import { useState } from "react";
import Image from "next/image";
import { Loader2, Trash2, Upload } from "lucide-react";
import type { ProductImage } from "@/lib/types";

type Props = {
  value: ProductImage[];
  onChange: (next: ProductImage[]) => void;
};

export function ImageUpload({ value, onChange }: Props) {
  const [uploading, setUploading] = useState(false);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList?.length) return;

    setUploading(true);

    const files = Array.from(fileList);
    const uploaded: ProductImage[] = [];

    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/admin/uploads", {
        method: "POST",
        body: formData
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Upload failed");
      }

      uploaded.push(payload.image as ProductImage);
    }

    onChange([...value, ...uploaded]);
    setUploading(false);
  }

  async function onInputChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    try {
      await handleFiles(e.target.files);
      e.target.value = "";
    } catch (error) {
      setUploading(false);
      alert(error instanceof Error ? error.message : "Upload failed");
    }
  }

  function removeImage(publicId: string) {
    onChange(value.filter((image) => image.publicId !== publicId));
  }

  return (
    <div className="space-y-4">
      <label className="flex cursor-pointer items-center justify-center gap-3 rounded-2xl border border-dashed border-brand-gold/30 bg-brand-sand/30 px-4 py-6 text-sm text-brand-ink/75 hover:border-brand-gold">
        {uploading ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
        Upload product images
        <input type="file" accept="image/*" multiple className="hidden" onChange={onInputChange} />
      </label>

      {value.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {value.map((image) => (
            <div key={image.publicId} className="card-surface overflow-hidden">
              <div className="relative aspect-[4/5]">
                <Image
                  src={image.url}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 px-4 py-3 text-sm text-brand-wine hover:bg-brand-sand/50"
                onClick={() => removeImage(image.publicId)}
              >
                <Trash2 className="size-4" />
                Remove
              </button>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
