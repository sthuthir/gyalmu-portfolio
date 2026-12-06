import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Disc } from "@/components/Disc";
import { ArrowLeft, Fig, HookArrow } from "@/components/Doodles";
import { MediaView, Placeholder } from "@/components/Media";
import { getContent, publishedProjects } from "@/lib/content";
import type { GalleryItem } from "@/lib/types";

type Params = { slug: string };

export async function generateStaticParams() {
  return publishedProjects(await getContent()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = publishedProjects(await getContent()).find((x) => x.slug === slug);
  return p ? { title: `${p.title} — gyalmu sherpa`, description: p.description } : {};
}

/** Rows of 1, 2, 3 tracks (repeating). Items marked "full" get their own row. */
function toRows(items: GalleryItem[]) {
  const rows: GalleryItem[][] = [];
  const pattern = [1, 2, 3];
  let buffer: GalleryItem[] = [];
  let k = 0;
  const flush = () => {
    if (buffer.length) rows.push(buffer);
    buffer = [];
  };
  for (const item of items) {
    if (item.full) {
      flush();
      rows.push([item]);
      continue;
    }
    buffer.push(item);
    if (buffer.length === pattern[k % pattern.length]) {
      flush();
      k++;
    }
  }
  flush();
  return rows;
}

const PLACEHOLDER_ROWS = [["project image — hero shot"], ["packaging", "poster"], ["social post", "detail shot", "merch"]];

export default async function WorkPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const projects = publishedProjects(await getContent());
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;
  const pad = (n: number) => String(n).padStart(2, "0");
  let track = 0;

  return (
    <main className="work-page">
      <header className="wp-top">
        <Link href="/#work" className="wp-back">
          <ArrowLeft className="wp-back-arrow" />
          back to the CDs
        </Link>
        <Link href="/" className="logo">gyalmu sherpa</Link>
        <span className="type">CD no.{index + 1} of {pad(projects.length)}</span>
      </header>

      <section className="wp-intro">
        <div className="wp-sleeve-wrap">
          <div className="wp-disc">
            <Disc project={p} spinning sizes="460px" />
          </div>
          <div className="wp-sleeve">
            {p.cover ? (
              <MediaView media={p.cover} alt={`${p.title} cover`} fill priority sizes="(max-width: 820px) 80vw, 460px" />
            ) : (
              <Placeholder label="project cover" />
            )}
          </div>
          <span className="pen-note wp-slide-note">
            <HookArrow className="pen-arrow" />
            slides out of the sleeve
          </span>
        </div>

        <div className="wp-notes">
          <span className="pen-note">now playing:</span>
          <h1 className="wp-title">{p.title}</h1>
          {p.description && <p className="wp-desc">{p.description}</p>}
          <dl className="facts">
            {p.client && (
              <div className="fact"><dt>CLIENT:</dt><dd>{p.client}</dd></div>
            )}
            {p.year && (
              <div className="fact"><dt>YEAR:</dt><dd>{p.year}</dd></div>
            )}
            {p.role && (
              <div className="fact"><dt>ROLE:</dt><dd>{p.role}</dd></div>
            )}
            {p.category && (
              <div className="fact"><dt>WHAT:</dt><dd>{p.category}</dd></div>
            )}
          </dl>
        </div>
      </section>

      <section className="wp-gallery">
        <div className="wp-gallery-head">
          <h2>
            side A <Fig className="wp-fig boil" />
          </h2>
          <span className="type">
            {pad(p.gallery.length || 6)} tracks{p.category ? ` · ${p.category}` : ""}
          </span>
        </div>

        {p.gallery.length > 0
          ? toRows(p.gallery).map((row, r) => (
              <div className="wp-row" key={r}>
                {row.map((item) => {
                  track++;
                  const ratio = item.width && item.height ? item.width / item.height : 4 / 3;
                  return (
                    <figure key={item.url} className="wp-track" style={{ flexGrow: ratio, flexBasis: 0 }}>
                      <div className="wp-track-media">
                        <MediaView
                          media={item}
                          alt={item.caption || `${p.title} — track ${track}`}
                          sizes={row.length === 1 ? "(max-width: 1440px) 100vw, 1330px" : `(max-width: 820px) 100vw, ${Math.round(100 / row.length)}vw`}
                        />
                        <span className="num-badge">{pad(track)}</span>
                      </div>
                      {item.caption && <figcaption className="type">{item.caption}</figcaption>}
                    </figure>
                  );
                })}
              </div>
            ))
          : PLACEHOLDER_ROWS.map((row, r) => (
              <div className="wp-row" key={r}>
                {row.map((label) => {
                  track++;
                  return (
                    <figure key={label} className="wp-track" style={{ flexGrow: 1, flexBasis: 0 }}>
                      <div className="wp-track-media">
                        <Placeholder label={label} className={`ph-row-${row.length}`} />
                        <span className="num-badge">{pad(track)}</span>
                      </div>
                    </figure>
                  );
                })}
              </div>
            ))}
      </section>

      {next && (
        <Link href={`/work/${next.slug}`} className="wp-next">
          <div>
            <span className="pen-note">up next:</span>
            <span className="wp-next-title">{next.title} →</span>
          </div>
          <div className="wp-next-disc">
            <Disc project={next} showLine={false} sizes="220px" />
          </div>
        </Link>
      )}
    </main>
  );
}
