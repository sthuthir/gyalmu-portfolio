import type { GalleryItem, Media, Project, Settings } from "./types";

const str = (v: unknown, max = 300) => (typeof v === "string" ? v.slice(0, max).trim() : "");
const longStr = (v: unknown) => (typeof v === "string" ? v.slice(0, 5000).replace(/\r\n/g, "\n").trim() : "");
const hex = (v: unknown, fallback: string) =>
  typeof v === "string" && /^#[0-9a-fA-F]{6}$/.test(v) ? v.toUpperCase() : fallback;

export function slugify(s: string) {
  return (
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "project"
  );
}

/** Only accept files we uploaded ourselves: local /uploads/ or this project's Vercel Blob store. */
function okUrl(url: string) {
  if (/^\/uploads\/[a-z0-9._-]+$/i.test(url)) return true;
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.hostname.endsWith(".public.blob.vercel-storage.com");
  } catch {
    return false;
  }
}

export function media(v: unknown): Media | null {
  if (!v || typeof v !== "object") return null;
  const m = v as Partial<Media>;
  if (typeof m.url !== "string" || !okUrl(m.url)) return null;
  return {
    url: m.url,
    width: Math.max(0, Math.round(Number(m.width) || 0)),
    height: Math.max(0, Math.round(Number(m.height) || 0)),
    type: m.type === "video" ? "video" : "image",
  };
}

export function cleanProject(v: Partial<Project>): Omit<Project, "id" | "slug"> & { slug: string } {
  const gallery: GalleryItem[] = Array.isArray(v.gallery)
    ? v.gallery.slice(0, 200).flatMap((g) => {
        const m = media(g);
        return m ? [{ ...m, caption: str(g.caption, 200) || undefined, full: !!g.full || undefined }] : [];
      })
    : [];
  const title = str(v.title, 120) || "untitled";
  return {
    title,
    slug: slugify(str(v.slug, 80) || title),
    published: !!v.published,
    discLabel: str(v.discLabel, 24),
    discColor: hex(v.discColor, "#F1EBB4"),
    discTextColor: hex(v.discTextColor, "#1C1B19"),
    discArt: media(v.discArt),
    category: str(v.category, 80),
    year: str(v.year, 20),
    client: str(v.client, 120),
    role: str(v.role, 120),
    description: longStr(v.description),
    cover: media(v.cover),
    gallery,
  };
}

export function cleanSettings(v: Partial<Settings>): Settings {
  const pl = (v.playlist ?? {}) as Partial<Settings["playlist"]>;
  let url = str(pl.url, 500);
  if (url && !/^https?:\/\//i.test(url)) url = `https://${url}`;
  return {
    heroLine1: str(v.heroLine1, 80),
    heroLine2: str(v.heroLine2, 80),
    heroSub: str(v.heroSub, 160),
    heroPhoto: media(v.heroPhoto),
    email: str(v.email, 160),
    aboutPhoto: media(v.aboutPhoto),
    aboutCaption: str(v.aboutCaption, 80),
    bio: longStr(v.bio),
    facts: (Array.isArray(v.facts) ? v.facts : [])
      .slice(0, 12)
      .map((f) => ({ label: str(f?.label, 40), value: str(f?.value, 120) }))
      .filter((f) => f.label || f.value),
    playlist: {
      heading: str(pl.heading, 80),
      url,
      code: media(pl.code),
      songs: (Array.isArray(pl.songs) ? pl.songs : [])
        .slice(0, 12)
        .map((s) => ({ title: str(s?.title, 120), artist: str(s?.artist, 120) }))
        .filter((s) => s.title || s.artist),
    },
  };
}
