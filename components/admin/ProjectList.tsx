"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { deleteProjectAction, moveProjectAction, togglePublishedAction, type ActionResult } from "@/app/admin/actions";
import { Disc } from "@/components/Disc";
import type { Project } from "@/lib/types";

export function ProjectList({ projects, readonly }: { projects: Project[]; readonly: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  const act = (fn: () => Promise<ActionResult>) =>
    start(async () => {
      const res = await fn();
      if (!res.ok) alert(res.error);
      router.refresh();
    });

  if (!projects.length) {
    return <p className="empty">No CDs yet. Press &quot;+ new CD&quot; to add the first one.</p>;
  }

  return (
    <ol className={`cd-list ${pending ? "is-busy" : ""}`}>
      {projects.map((p, i) => (
        <li key={p.id} className={`cd-row ${p.published ? "" : "is-draft"}`}>
          <span className="cd-row-num">{String(i + 1).padStart(2, "0")}</span>
          <Link href={`/admin/projects/${p.id}`} className="cd-row-disc" aria-label={`Edit ${p.title}`}>
            <Disc project={p} showLine={false} sizes="64px" />
          </Link>
          <Link href={`/admin/projects/${p.id}`} className="cd-row-title">
            <strong>{p.title}</strong>
            <span>
              {[p.category, p.year].filter(Boolean).join(" · ")} · {p.gallery.length} tracks
            </span>
          </Link>
          <button
            type="button"
            className={`pill ${p.published ? "on" : ""}`}
            disabled={readonly || pending}
            onClick={() => act(() => togglePublishedAction(p.id))}
            title="Show or hide on the site"
          >
            {p.published ? "live" : "hidden"}
          </button>
          <div className="cd-row-actions">
            <button type="button" className="icon-btn" disabled={readonly || pending || i === 0} onClick={() => act(() => moveProjectAction(p.id, -1))} aria-label="Move up">↑</button>
            <button type="button" className="icon-btn" disabled={readonly || pending || i === projects.length - 1} onClick={() => act(() => moveProjectAction(p.id, 1))} aria-label="Move down">↓</button>
            <Link href={`/admin/projects/${p.id}`} className="btn small">edit</Link>
            <button
              type="button"
              className="icon-btn danger"
              disabled={readonly || pending}
              aria-label="Delete"
              onClick={() => {
                if (confirm(`Delete "${p.title}" and all its images? This can't be undone.`)) act(() => deleteProjectAction(p.id));
              }}
            >
              ×
            </button>
          </div>
        </li>
      ))}
    </ol>
  );
}
