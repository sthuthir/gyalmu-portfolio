"use client";

import { uploadPresigned } from "@vercel/blob/client";
import type { StorageMode } from "./content";
import type { Media } from "./types";

const MAX_SIDE = 3200; // px — plenty for full-width retina, keeps Blob storage small
const SHRINK_OVER_BYTES = 4 * 1024 * 1024;

async function measureImage(file: Blob): Promise<{ width: number; height: number }> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return { width: img.naturalWidth, height: img.naturalHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function measureVideo(file: Blob): Promise<{ width: number; height: number }> {
  const url = URL.createObjectURL(file);
  try {
    const v = document.createElement("video");
    v.preload = "metadata";
    v.src = url;
    await new Promise<void>((res, rej) => {
      v.onloadedmetadata = () => res();
      v.onerror = () => rej(new Error("Couldn't read that video"));
    });
    return { width: v.videoWidth, height: v.videoHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Big JPG/PNG/WebP exports get resized to 3200px on the long side and saved as WebP. */
async function shrink(file: File, size: { width: number; height: number }) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return { file, size };
  const long = Math.max(size.width, size.height);
  if (long <= MAX_SIDE && file.size <= SHRINK_OVER_BYTES) return { file, size };
  const scale = Math.min(1, MAX_SIDE / long);
  const w = Math.round(size.width * scale);
  const h = Math.round(size.height * scale);
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", 0.9));
  if (!blob || blob.size >= file.size) return { file, size };
  const name = file.name.replace(/\.[^.]+$/, "") + ".webp";
  return { file: new File([blob], name, { type: "image/webp" }), size: { width: w, height: h } };
}

function safeName(name: string) {
  const dot = name.lastIndexOf(".");
  const base = (dot > 0 ? name.slice(0, dot) : name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "file";
  const ext = dot > 0 ? name.slice(dot).toLowerCase().replace(/[^.a-z0-9]/g, "") : "";
  return base + ext;
}

export async function uploadFile(
  original: File,
  mode: StorageMode,
  onProgress?: (pct: number) => void,
): Promise<Media> {
  if (mode === "readonly") throw new Error("Connect a Vercel Blob store before uploading.");
  const isVideo = original.type.startsWith("video/");
  const measured = isVideo ? await measureVideo(original) : await measureImage(original);
  const { file, size } = isVideo ? { file: original, size: measured } : await shrink(original, measured);

  let url: string;
  if (mode === "blob") {
    const res = await uploadPresigned(`uploads/${safeName(file.name)}`, file, {
      access: "public",
      handleUploadUrl: "/api/admin/blob-upload",
      multipart: file.size > 20 * 1024 * 1024,
      onUploadProgress: (e) => onProgress?.(e.percentage),
    });
    url = res.url;
  } else {
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/admin/local-upload", { method: "POST", body });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Upload failed");
    url = json.url;
    onProgress?.(100);
  }
  return { url, width: size.width, height: size.height, type: isVideo ? "video" : "image" };
}
