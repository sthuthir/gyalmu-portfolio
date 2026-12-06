import Link from "next/link";
import { redirect } from "next/navigation";
import { logoutAction } from "@/app/admin/actions";
import { isAuthed } from "@/lib/auth";
import { storageMode } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function DeskLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAuthed())) redirect("/admin/login");
  const mode = storageMode();
  return (
    <>
      <header className="admin-top">
        <Link href="/admin" className="admin-logo">gyalmu&apos;s studio desk</Link>
        <nav>
          <Link href="/admin">CDs</Link>
          <Link href="/admin/settings">about &amp; playlist</Link>
          <a href="/" target="_blank" rel="noreferrer">view site ↗</a>
          <form action={logoutAction}>
            <button type="submit" className="link-btn">log out</button>
          </form>
        </nav>
      </header>
      {mode === "local" && (
        <p className="banner">
          Local mode: changes save to <code>content/content.json</code> and images to <code>public/uploads/</code> on this
          computer.
        </p>
      )}
      {mode === "readonly" && (
        <p className="banner warn">
          Saving is off: this site has no storage yet. In Vercel, open the project → Storage → Create → Blob, connect it
          to this project (Production and Preview), then redeploy.
        </p>
      )}
      <main className="admin-main">{children}</main>
    </>
  );
}
