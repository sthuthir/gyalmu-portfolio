import Link from "next/link";
import { ProjectList } from "@/components/admin/ProjectList";
import { getContentFresh, storageMode } from "@/lib/content";

export default async function AdminHome() {
  const { projects } = await getContentFresh();
  const live = projects.filter((p) => p.published).length;
  return (
    <div className="editor">
      <div className="editor-head row">
        <div>
          <h1>my CDs</h1>
          <p className="muted">
            {projects.length} total · {live} live. They spin on the site in this order.
          </p>
        </div>
        <Link href="/admin/projects/new" className="btn primary">+ new CD</Link>
      </div>
      <ProjectList projects={projects} readonly={storageMode() === "readonly"} />
    </div>
  );
}
