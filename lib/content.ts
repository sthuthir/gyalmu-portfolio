import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { unstable_cache, revalidatePath, revalidateTag } from "next/cache";
import { put, list, del } from "@vercel/blob";
import seed from "@/content/content.json";
import type { Content, Media, Project, Settings } from "./types";

/**
 * Where content lives:
 * - "blob":     Vercel Blob. Connected stores set BLOB_STORE_ID (Vercel signs in with OIDC);
 *               older ones set BLOB_READ_WRITE_TOKEN. Either works.
 * - "local":    content/content.json + public/uploads/ on this computer.
 * - "readonly": deployed without a Blob store. The site shows the bundled
 *               content/content.json, and the admin can't save.
 */
export type StorageMode = "blob" | "local" | "readonly";

export function storageMode(): StorageMode {
  if (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID) return "blob";
  if (process.env.VERCEL) return "readonly";
  return "local";
}

const LOCAL_FILE = path.join(process.cwd(), "content", "content.json");
export const LOCAL_UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const BLOB_PREFIX = "content/";

const seedContent = seed as unknown as Content;

const PROJECT_DEFAULTS: Omit<Project, "id" | "slug" | "title"> = {
  published: true,
  discArt: null,
  cover: null,
  gallery: [],
  discTextColor: "#1C1B19",
  discColor: "#F1EBB4",
  discLabel: "",
  category: "",
  year: "",
  client: "",
  role: "",
  description: "",
};

/** Fill in any fields missing from older saved content. */
function normalize(raw: Partial<Content> | null | undefined): Content {
  const s = (raw?.settings ?? {}) as Partial<Settings>;
  const d = seedContent.settings;
  const settings: Settings = {
    ...d,
    ...s,
    playlist: { ...d.playlist, ...(s.playlist ?? {}) },
    facts: s.facts ?? d.facts,
  };
  const projects: Project[] = (raw?.projects ?? seedContent.projects).map((p) => ({
    ...PROJECT_DEFAULTS,
    ...p,
  }));
  return { settings, projects };
}

// ---------- blob ----------

async function blobRead(): Promise<Content | null> {
  const { blobs } = await list({ prefix: BLOB_PREFIX, limit: 1000 });
  if (!blobs.length) return null;
  const latest = [...blobs].sort(
    (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime(),
  )[0];
  // Every save writes a new file with a unique URL, so caching it is safe.
  const res = await fetch(latest.url, { cache: "force-cache" });
  if (!res.ok) throw new Error(`Couldn't read content from Blob (${res.status})`);
  return (await res.json()) as Content;
}

async function blobWrite(content: Content) {
  // A unique name per save sidesteps the Blob CDN cache on overwrites.
  const written = await put(`${BLOB_PREFIX}content.json`, JSON.stringify(content), {
    access: "public",
    addRandomSuffix: true,
    contentType: "application/json",
  });
  const { blobs } = await list({ prefix: BLOB_PREFIX, limit: 1000 });
  const stale = blobs.filter((b) => b.url !== written.url).map((b) => b.url);
  if (stale.length) await del(stale);
}

const cachedBlobContent = unstable_cache(
  async () => normalize(await blobRead()),
  ["site-content"],
  { tags: ["content"] },
);

// ---------- local ----------

async function localRead(): Promise<Content> {
  const text = await fs.readFile(LOCAL_FILE, "utf8");
  return normalize(JSON.parse(text));
}

async function localWrite(content: Content) {
  await fs.writeFile(LOCAL_FILE, JSON.stringify(content, null, 2) + "\n", "utf8");
}

// ---------- public API ----------

/** Content for the public site (cached on Vercel until the next save). */
export async function getContent(): Promise<Content> {
  const mode = storageMode();
  if (mode === "blob") return cachedBlobContent();
  if (mode === "readonly") return normalize(seedContent);
  return localRead();
}

/** Always-fresh content for the admin. */
export async function getContentFresh(): Promise<Content> {
  const mode = storageMode();
  if (mode === "blob") return normalize(await blobRead());
  if (mode === "readonly") return normalize(seedContent);
  return localRead();
}

export function publishedProjects(content: Content) {
  return content.projects.filter((p) => p.published);
}

function mediaUrls(content: Content): Set<string> {
  const urls = new Set<string>();
  const add = (m: Media | null | undefined) => m?.url && urls.add(m.url);
  const s = content.settings;
  add(s.heroPhoto);
  add(s.aboutPhoto);
  add(s.playlist.code);
  for (const p of content.projects) {
    add(p.cover);
    add(p.discArt);
    p.gallery.forEach(add);
  }
  return urls;
}

/** Delete uploaded files that are no longer used anywhere. */
async function removeOrphans(before: Content, after: Content) {
  const keep = mediaUrls(after);
  const gone = [...mediaUrls(before)].filter((u) => !keep.has(u));
  if (!gone.length) return;
  const blobUrls = gone.filter((u) => u.includes(".blob.vercel-storage.com/"));
  if (blobUrls.length && storageMode() === "blob") {
    await del(blobUrls).catch((e) => console.error("Blob cleanup failed", e));
  }
  for (const u of gone) {
    if (!u.startsWith("/uploads/")) continue;
    const name = path.basename(u);
    await fs.unlink(path.join(LOCAL_UPLOAD_DIR, name)).catch(() => {});
  }
}

export class ReadonlyStorageError extends Error {
  constructor() {
    super(
      "This site has no storage connected yet. In Vercel, open the project → Storage → create a Blob store and connect it, then redeploy.",
    );
  }
}

/** Read fresh content, apply a change, save it and refresh the public pages. */
export async function updateContent(change: (c: Content) => Content | void) {
  const mode = storageMode();
  if (mode === "readonly") throw new ReadonlyStorageError();
  const before = await getContentFresh();
  const draft = structuredClone(before);
  const after = normalize(change(draft) ?? draft);
  if (mode === "blob") await blobWrite(after);
  else await localWrite(after);
  await removeOrphans(before, after);
  revalidateTag("content");
  revalidatePath("/", "layout");
  return after;
}
