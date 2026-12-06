"use server";

import { randomBytes } from "crypto";
import { redirect } from "next/navigation";
import { requireAdmin, signIn, signOut } from "@/lib/auth";
import { updateContent } from "@/lib/content";
import type { Project, Settings } from "@/lib/types";
import { cleanProject, cleanSettings } from "@/lib/validate";

export type ActionResult = { ok: true; id?: string; slug?: string } | { ok: false; error: string };

async function run(fn: () => Promise<ActionResult | void>): Promise<ActionResult> {
  try {
    await requireAdmin();
    return (await fn()) ?? { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: (e as Error).message || "Something went wrong" };
  }
}

export async function loginAction(_: string | null, form: FormData): Promise<string | null> {
  const ok = await signIn(String(form.get("password") ?? ""));
  if (!ok) {
    await new Promise((r) => setTimeout(r, 700)); // slow down guessing
    return process.env.NODE_ENV === "production" && !process.env.ADMIN_PASSWORD
      ? "ADMIN_PASSWORD isn't set on the server yet."
      : "That's not the password.";
  }
  redirect("/admin");
}

export async function logoutAction() {
  await signOut();
  redirect("/admin/login");
}

export async function saveProjectAction(input: Partial<Project> & { id?: string }): Promise<ActionResult> {
  return run(async () => {
    const clean = cleanProject(input);
    let id = input.id && input.id !== "new" ? input.id : "";
    let slug = clean.slug;
    await updateContent((c) => {
      const taken = new Set(c.projects.filter((p) => p.id !== id).map((p) => p.slug));
      let n = 2;
      while (taken.has(slug)) slug = `${clean.slug}-${n++}`;
      const i = id ? c.projects.findIndex((p) => p.id === id) : -1;
      if (i === -1) {
        id = randomBytes(6).toString("hex");
        c.projects.push({ ...clean, id, slug });
      } else {
        c.projects[i] = { ...clean, id, slug };
      }
    });
    return { ok: true, id, slug };
  });
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  return run(async () => {
    await updateContent((c) => {
      c.projects = c.projects.filter((p) => p.id !== id);
    });
  });
}

export async function moveProjectAction(id: string, dir: -1 | 1): Promise<ActionResult> {
  return run(async () => {
    await updateContent((c) => {
      const i = c.projects.findIndex((p) => p.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= c.projects.length) return;
      [c.projects[i], c.projects[j]] = [c.projects[j], c.projects[i]];
    });
  });
}

export async function togglePublishedAction(id: string): Promise<ActionResult> {
  return run(async () => {
    await updateContent((c) => {
      const p = c.projects.find((x) => x.id === id);
      if (p) p.published = !p.published;
    });
  });
}

export async function saveSettingsAction(input: Partial<Settings>): Promise<ActionResult> {
  return run(async () => {
    const settings = cleanSettings(input);
    await updateContent((c) => {
      c.settings = settings;
    });
  });
}
