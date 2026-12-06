"use client";

import { useEffect, useRef, useState } from "react";
import type { StorageMode } from "@/lib/content";
import type { GalleryItem, Media } from "@/lib/types";
import { uploadFile } from "@/lib/upload-client";

const IMAGE_ACCEPT = "image/jpeg,image/png,image/webp,image/avif,image/gif,image/svg+xml";
const ANY_ACCEPT = `${IMAGE_ACCEPT},video/mp4,video/webm,video/quicktime`;

export function Thumb({ media }: { media: Media }) {
  return media.type === "video" ? (
    <video src={media.url} muted playsInline loop autoPlay className="thumb-media" />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={media.url} alt="" className="thumb-media" />
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

/** One image (cover, photo, Spotify code…). */
export function MediaField({
  label,
  hint,
  value,
  onChange,
  mode,
  allowVideo = false,
  aspect = "4 / 3",
}: {
  label: string;
  hint?: string;
  value: Media | null;
  onChange: (m: Media | null) => void;
  mode: StorageMode;
  allowVideo?: boolean;
  aspect?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<number | null>(null);
  const [error, setError] = useState("");

  async function pick(file: File | undefined) {
    if (!file) return;
    setError("");
    setBusy(0);
    try {
      onChange(await uploadFile(file, mode, setBusy));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <div
        className={`media-drop ${value ? "has-media" : ""}`}
        style={{ aspectRatio: aspect }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          pick(e.dataTransfer.files[0]);
        }}
      >
        {value ? <Thumb media={value} /> : <span className="media-empty">drop an image here</span>}
        {busy !== null && <span className="media-busy">uploading… {Math.round(busy)}%</span>}
      </div>
      <div className="row-actions">
        <button type="button" className="btn small" onClick={() => input.current?.click()} disabled={busy !== null || mode === "readonly"}>
          {value ? "replace" : "upload"}
        </button>
        {value && (
          <button type="button" className="btn small ghost" onClick={() => onChange(null)}>
            remove
          </button>
        )}
      </div>
      {hint && <span className="field-hint">{hint}</span>}
      {error && <span className="field-error">{error}</span>}
      <input
        ref={input}
        type="file"
        hidden
        accept={allowVideo ? ANY_ACCEPT : IMAGE_ACCEPT}
        onChange={(e) => {
          pick(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </div>
  );
}

/** The project's "side A": many images/videos, drag to reorder. */
export function GalleryField({
  items,
  onChange,
  mode,
}: {
  items: GalleryItem[];
  onChange: (fn: (items: GalleryItem[]) => GalleryItem[]) => void;
  mode: StorageMode;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [queue, setQueue] = useState<{ name: string; pct: number }[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const dragFrom = useRef<number | null>(null);

  async function addFiles(list: FileList | File[]) {
    const allowed = ANY_ACCEPT.split(",");
    const files = Array.from(list).filter((f) => allowed.includes(f.type));
    if (!files.length) return;
    setErrors([]);
    setQueue(files.map((f) => ({ name: f.name, pct: 0 })));
    // Upload three at a time, but add them in the order they were picked.
    const results: (GalleryItem | null)[] = new Array(files.length).fill(null);
    let next = 0;
    const worker = async () => {
      while (next < files.length) {
        const i = next++;
        try {
          results[i] = await uploadFile(files[i], mode, (pct) =>
            setQueue((q) => q.map((x, j) => (j === i ? { ...x, pct } : x))),
          );
        } catch (e) {
          setErrors((er) => [...er, `${files[i].name}: ${(e as Error).message}`]);
        }
        setQueue((q) => q.map((x, j) => (j === i ? { ...x, pct: 100 } : x)));
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    onChange((cur) => [...cur, ...results.filter((r): r is GalleryItem => !!r)]);
    setQueue([]);
  }

  const update = (i: number, patch: Partial<GalleryItem>) =>
    onChange((cur) => cur.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const move = (from: number, to: number) =>
    onChange((cur) => {
      if (to < 0 || to >= cur.length || from === to) return cur;
      const copy = [...cur];
      const [it] = copy.splice(from, 1);
      copy.splice(to, 0, it);
      return copy;
    });

  return (
    <div className="field">
      <span className="field-label">side A — gallery ({items.length})</span>
      <span className="field-hint">
        Drop as many images or videos as you like. Drag cards to reorder. They lay out in rows of 1, 2, 3; tick
        &quot;full width&quot; to give one its own row. Huge images are shrunk to 3200px before upload.
      </span>

      <div
        className="gallery-drop"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
        }}
        onClick={() => mode !== "readonly" && input.current?.click()}
        role="button"
        tabIndex={0}
      >
        {queue.length ? (
          <span>
            uploading {queue.filter((q) => q.pct >= 100).length} / {queue.length}…
          </span>
        ) : (
          <span>+ drop images &amp; videos here, or click to choose</span>
        )}
      </div>
      {errors.map((e) => (
        <span key={e} className="field-error">{e}</span>
      ))}

      <div className="gallery-grid">
        {items.map((item, i) => (
          <div
            key={item.url}
            className="gallery-card"
            draggable
            onDragStart={() => (dragFrom.current = i)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (dragFrom.current !== null) move(dragFrom.current, i);
              dragFrom.current = null;
            }}
          >
            <div className="gallery-thumb">
              <Thumb media={item} />
              <span className="gallery-num">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <input
              className="input small"
              placeholder="caption (optional)"
              value={item.caption ?? ""}
              onChange={(e) => update(i, { caption: e.target.value })}
            />
            <div className="gallery-controls">
              <label className="check">
                <input type="checkbox" checked={!!item.full} onChange={(e) => update(i, { full: e.target.checked })} />
                full width
              </label>
              <span className="spacer" />
              <button type="button" className="icon-btn" onClick={() => move(i, i - 1)} disabled={i === 0} aria-label="Move earlier">←</button>
              <button type="button" className="icon-btn" onClick={() => move(i, i + 1)} disabled={i === items.length - 1} aria-label="Move later">→</button>
              <button
                type="button"
                className="icon-btn danger"
                onClick={() => onChange((cur) => cur.filter((_, j) => j !== i))}
                aria-label="Remove"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>

      <input
        ref={input}
        type="file"
        hidden
        multiple
        accept={ANY_ACCEPT}
        onChange={(e) => {
          if (e.target.files) addFiles(e.target.files);
          e.target.value = "";
        }}
      />
    </div>
  );
}

/** Warn before leaving the page with unsaved edits. */
export function useUnsavedWarning(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
}
