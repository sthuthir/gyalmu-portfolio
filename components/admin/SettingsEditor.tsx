"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { saveSettingsAction } from "@/app/admin/actions";
import type { StorageMode } from "@/lib/content";
import type { Settings } from "@/lib/types";
import { Field, MediaField, useUnsavedWarning } from "./fields";

export function SettingsEditor({ initial, mode }: { initial: Settings; mode: StorageMode }) {
  const router = useRouter();
  const [s, setS] = useState<Settings>(initial);
  const [saved, setSaved] = useState<Settings>(initial);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [pending, start] = useTransition();
  const dirty = JSON.stringify(s) !== JSON.stringify(saved);
  useUnsavedWarning(dirty);

  const set = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setS((cur) => ({ ...cur, [key]: value }));
    setStatus(null);
  };
  const setPl = <K extends keyof Settings["playlist"]>(key: K, value: Settings["playlist"][K]) => {
    setS((cur) => ({ ...cur, playlist: { ...cur.playlist, [key]: value } }));
    setStatus(null);
  };

  function save() {
    start(async () => {
      const res = await saveSettingsAction(s);
      if (!res.ok) return setStatus({ kind: "error", text: res.error });
      setSaved(s);
      setStatus({ kind: "ok", text: "saved — it's live on the site" });
      router.refresh();
    });
  }

  return (
    <div className="editor">
      <div className="editor-head">
        <Link href="/admin" className="back-link">← all CDs</Link>
        <h1>about, photos &amp; playlist</h1>
      </div>

      <div className="editor-grid">
        <div className="editor-main">
          <section className="panel">
            <h2>hero</h2>
            <div className="two-col">
              <Field label="headline, line 1">
                <input className="input" value={s.heroLine1} onChange={(e) => set("heroLine1", e.target.value)} />
              </Field>
              <Field label="headline, line 2">
                <input className="input" value={s.heroLine2} onChange={(e) => set("heroLine2", e.target.value)} />
              </Field>
            </div>
            <Field label="small line underneath">
              <input className="input" value={s.heroSub} onChange={(e) => set("heroSub", e.target.value)} />
            </Field>
            <MediaField label="hero photo" hint="Landscape, roughly 3:2." value={s.heroPhoto} onChange={(m) => set("heroPhoto", m)} mode={mode} aspect="540 / 380" />
            <Field label="email for (say hello)">
              <input className="input" type="email" value={s.email} onChange={(e) => set("email", e.target.value)} />
            </Field>
          </section>

          <section className="panel">
            <h2>about me</h2>
            <div className="two-col">
              <MediaField label="polaroid photo" hint="Square." value={s.aboutPhoto} onChange={(m) => set("aboutPhoto", m)} mode={mode} aspect="1 / 1" />
              <Field label="polaroid caption">
                <input className="input" value={s.aboutCaption} onChange={(e) => set("aboutCaption", e.target.value)} />
              </Field>
            </div>
            <Field label="bio" hint="Wrap words in *stars* for italics and in ~tildes~ for red pen. Leave a blank line for a new paragraph.">
              <textarea className="input" rows={6} value={s.bio} onChange={(e) => set("bio", e.target.value)} />
            </Field>
            <div className="field">
              <span className="field-label">typewriter facts</span>
              {s.facts.map((f, i) => (
                <div key={i} className="list-row">
                  <input
                    className="input small label-col"
                    value={f.label}
                    placeholder="label"
                    onChange={(e) => set("facts", s.facts.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))}
                  />
                  <input
                    className="input small"
                    value={f.value}
                    placeholder="value"
                    onChange={(e) => set("facts", s.facts.map((x, j) => (j === i ? { ...x, value: e.target.value } : x)))}
                  />
                  <button type="button" className="icon-btn danger" aria-label="Remove" onClick={() => set("facts", s.facts.filter((_, j) => j !== i))}>×</button>
                </div>
              ))}
              <button type="button" className="btn small ghost" onClick={() => set("facts", [...s.facts, { label: "", value: "" }])}>
                + add a fact
              </button>
            </div>
          </section>
        </div>

        <aside className="editor-side">
          <section className="panel sticky-panel butter">
            <h2>playlist note</h2>
            <Field label="heading">
              <input className="input" value={s.playlist.heading} onChange={(e) => setPl("heading", e.target.value)} />
            </Field>
            <Field label="spotify playlist link">
              <input className="input" value={s.playlist.url} onChange={(e) => setPl("url", e.target.value)} placeholder="https://open.spotify.com/playlist/…" />
            </Field>
            <MediaField
              label="spotify code image"
              hint="In Spotify: ⋯ on the playlist → Share → the code under the cover. Or make one at spotifycodes.com."
              value={s.playlist.code}
              onChange={(m) => setPl("code", m)}
              mode={mode}
              aspect="4 / 1"
            />
            <div className="field">
              <span className="field-label">songs</span>
              {s.playlist.songs.map((song, i) => (
                <div key={i} className="list-row">
                  <input
                    className="input small"
                    value={song.title}
                    placeholder="song"
                    onChange={(e) => setPl("songs", s.playlist.songs.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))}
                  />
                  <input
                    className="input small"
                    value={song.artist}
                    placeholder="artist"
                    onChange={(e) => setPl("songs", s.playlist.songs.map((x, j) => (j === i ? { ...x, artist: e.target.value } : x)))}
                  />
                  <button type="button" className="icon-btn danger" aria-label="Remove" onClick={() => setPl("songs", s.playlist.songs.filter((_, j) => j !== i))}>×</button>
                </div>
              ))}
              <button type="button" className="btn small ghost" onClick={() => setPl("songs", [...s.playlist.songs, { title: "", artist: "" }])}>
                + add a song
              </button>
            </div>

            <button type="button" className="btn primary" onClick={save} disabled={pending || mode === "readonly"}>
              {pending ? "saving…" : "save changes"}
            </button>
            {dirty && !pending && <span className="field-hint">unsaved changes</span>}
            {status && <span className={status.kind === "ok" ? "field-ok" : "field-error"}>{status.text}</span>}
          </section>
        </aside>
      </div>
    </div>
  );
}
