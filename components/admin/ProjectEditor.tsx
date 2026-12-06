"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { saveProjectAction } from "@/app/admin/actions";
import { Disc } from "@/components/Disc";
import type { StorageMode } from "@/lib/content";
import type { GalleryItem, Project } from "@/lib/types";
import { slugify } from "@/lib/validate";
import { Field, GalleryField, MediaField, useUnsavedWarning } from "./fields";

// Disc colour pairs pulled from the fig-tree palette.
const PRESETS: [string, string, string][] = [
  ["fig", "#5E3D52", "#F1EBB4"],
  ["butter", "#F1EBB4", "#1C1B19"],
  ["sage", "#A8B09A", "#F7F5EF"],
  ["paper", "#FFFFFF", "#B5342B"],
  ["charcoal", "#3A3835", "#F1EBB4"],
  ["red pen", "#B5342B", "#F7F5EF"],
  ["dust", "#DDD9CF", "#5E3D52"],
];

export function ProjectEditor({ initial, mode, isNew }: { initial: Project; mode: StorageMode; isNew: boolean }) {
  const router = useRouter();
  const [p, setP] = useState<Project>(initial);
  const [saved, setSaved] = useState<Project>(initial);
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [pending, start] = useTransition();
  const dirty = JSON.stringify(p) !== JSON.stringify(saved);
  useUnsavedWarning(dirty);

  const set = <K extends keyof Project>(key: K, value: Project[K]) => {
    setP((cur) => ({ ...cur, [key]: value }));
    setStatus(null);
  };

  function save() {
    start(async () => {
      const res = await saveProjectAction(p);
      if (!res.ok) {
        setStatus({ kind: "error", text: res.error });
        return;
      }
      const next = { ...p, id: res.id!, slug: res.slug! };
      setP(next);
      setSaved(next);
      setStatus({ kind: "ok", text: next.published ? "saved — it's live on the site" : "saved as a hidden draft" });
      if (isNew) router.replace(`/admin/projects/${res.id}`);
      else router.refresh();
    });
  }

  return (
    <div className="editor">
      <div className="editor-head">
        <Link href="/admin" className="back-link">← all CDs</Link>
        <h1>{isNew ? "new CD" : p.title || "untitled"}</h1>
      </div>

      <div className="editor-grid">
        <div className="editor-main">
          <section className="panel">
            <h2>the basics</h2>
            <Field label="title">
              <input
                className="input"
                value={p.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setP((cur) => ({ ...cur, title, slug: slugTouched ? cur.slug : slugify(title) }));
                }}
                placeholder="e.g. momo club"
              />
            </Field>
            <Field label="web address" hint={`your site/work/${p.slug || "…"}`}>
              <input
                className="input"
                value={p.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", e.target.value);
                }}
              />
            </Field>
            <div className="two-col">
              <Field label="what it is">
                <input className="input" value={p.category} onChange={(e) => set("category", e.target.value)} placeholder="brand identity" />
              </Field>
              <Field label="year">
                <input className="input" value={p.year} onChange={(e) => set("year", e.target.value)} placeholder="2026" />
              </Field>
              <Field label="client">
                <input className="input" value={p.client} onChange={(e) => set("client", e.target.value)} />
              </Field>
              <Field label="role">
                <input className="input" value={p.role} onChange={(e) => set("role", e.target.value)} placeholder="brand designer" />
              </Field>
            </div>
            <Field label="liner notes (description)">
              <textarea className="input" rows={4} value={p.description} onChange={(e) => set("description", e.target.value)} />
            </Field>
          </section>

          <section className="panel">
            <h2>cover sleeve</h2>
            <MediaField
              label="cover image"
              hint="Square works best. Shown as the CD sleeve on the project page."
              value={p.cover}
              onChange={(m) => set("cover", m)}
              mode={mode}
              aspect="1 / 1"
            />
          </section>

          <section className="panel">
            <GalleryField
              items={p.gallery}
              mode={mode}
              onChange={(fn: (items: GalleryItem[]) => GalleryItem[]) => {
                setP((cur) => ({ ...cur, gallery: fn(cur.gallery) }));
                setStatus(null);
              }}
            />
          </section>
        </div>

        <aside className="editor-side">
          <section className="panel sticky-panel">
            <h2>the CD</h2>
            <div className="disc-preview">
              <Disc project={p} spinning sizes="280px" />
            </div>
            <Field label="label on the disc">
              <input className="input" value={p.discLabel} onChange={(e) => set("discLabel", e.target.value)} placeholder="no.7" />
            </Field>
            <div className="field">
              <span className="field-label">disc colour</span>
              <div className="swatches">
                {PRESETS.map(([name, bg, ink]) => (
                  <button
                    key={name}
                    type="button"
                    title={name}
                    className={`swatch ${p.discColor.toUpperCase() === bg ? "is-on" : ""}`}
                    style={{ background: bg, color: ink }}
                    onClick={() => setP((cur) => ({ ...cur, discColor: bg, discTextColor: ink }))}
                  >
                    Aa
                  </button>
                ))}
              </div>
              <div className="two-col tight">
                <label className="color-input">
                  <input type="color" value={p.discColor} onChange={(e) => set("discColor", e.target.value.toUpperCase())} />
                  disc
                </label>
                <label className="color-input">
                  <input type="color" value={p.discTextColor} onChange={(e) => set("discTextColor", e.target.value.toUpperCase())} />
                  writing
                </label>
              </div>
            </div>
            <MediaField
              label="disc artwork (optional)"
              hint="Prints this image on the CD instead of the colour + label."
              value={p.discArt}
              onChange={(m) => set("discArt", m)}
              mode={mode}
              aspect="1 / 1"
            />

            <label className="check big">
              <input type="checkbox" checked={p.published} onChange={(e) => set("published", e.target.checked)} />
              show on the site
            </label>

            <button type="button" className="btn primary" onClick={save} disabled={pending || mode === "readonly"}>
              {pending ? "saving…" : isNew ? "create CD" : "save changes"}
            </button>
            {dirty && !pending && <span className="field-hint">unsaved changes</span>}
            {status && <span className={status.kind === "ok" ? "field-ok" : "field-error"}>{status.text}</span>}
            {!isNew && saved.published && (
              <a href={`/work/${saved.slug}`} target="_blank" rel="noreferrer" className="link">
                view on site ↗
              </a>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
