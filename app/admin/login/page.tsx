import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { Fig } from "@/components/Doodles";
import { isAuthed } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await isAuthed()) redirect("/admin");
  return (
    <main className="login">
      <Fig className="login-fig boil" />
      <h1>studio desk</h1>
      <p className="muted">only gyalmu past this point</p>
      <LoginForm devHint={process.env.NODE_ENV !== "production" && !process.env.ADMIN_PASSWORD} />
    </main>
  );
}
