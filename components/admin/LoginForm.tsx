"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/admin/actions";

export function LoginForm({ devHint }: { devHint: boolean }) {
  const [error, action, pending] = useActionState(loginAction, null);
  return (
    <form action={action} className="login-form">
      <input className="input" type="password" name="password" placeholder="password" autoFocus required />
      <button className="btn primary" disabled={pending}>{pending ? "checking…" : "come in"}</button>
      {error && <span className="field-error">{error}</span>}
      {devHint && <span className="field-hint">Local password is &quot;figs&quot; (set ADMIN_PASSWORD to change it).</span>}
    </form>
  );
}
