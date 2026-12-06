import { notFound } from "next/navigation";
import { ProjectEditor } from "@/components/admin/ProjectEditor";
import { getContentFresh, storageMode } from "@/lib/content";
import type { Project } from "@/lib/types";

export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { projects } = await getContentFresh();
  const isNew = id === "new";
  const project: Project | undefined = isNew
    ? {
        id: "new",
        slug: "",
        title: "",
        published: false,
        discLabel: `no.${projects.length + 1}`,
        discColor: "#F1EBB4",
        discTextColor: "#1C1B19",
        discArt: null,
        category: "",
        year: String(new Date().getFullYear()),
        client: "",
        role: "brand designer",
        description: "",
        cover: null,
        gallery: [],
      }
    : projects.find((p) => p.id === id);
  if (!project) notFound();
  return <ProjectEditor key={project.id} initial={project} mode={storageMode()} isNew={isNew} />;
}
