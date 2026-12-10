import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Admin Login — Adieska Digital Town" },
      { name: "description", content: "Masuk ke dashboard admin Adieska Digital Town." },
      { property: "og:title", content: "Admin Login" },
      { property: "og:description", content: "Dashboard admin Adieska Digital Town" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Login,
});

const schema = z.object({ email: z.string().trim().email("Email tidak valid").max(255), password: z.string().min(8, "Password minimal 8 karakter").max(72) });

function Login() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({ email: fd.get("email"), password: fd.get("password") });
    if (!parsed.success) { toast.error(parsed.error.issues[0]?.message ?? "Data tidak valid"); return; }
    setBusy(true);
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword(parsed.data);
      setBusy(false);
      if (error) { toast.error("Email atau password salah."); return; }
      await navigate({ to: "/admin" });
    } else {
      const { data, error } = await supabase.auth.signUp({ ...parsed.data, options: { emailRedirectTo: `${window.location.origin}/admin` } });
      setBusy(false);
      if (error) { toast.error(error.message); return; }
      if (data.session) await navigate({ to: "/admin" });
      else toast.success("Cek email kamu untuk konfirmasi akun, lalu masuk.");
    }
  };
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
        <h1 className="text-3xl font-bold text-primary">{mode === "in" ? "Masuk Admin" : "Buat Akun Admin"}</h1>
        <p className="mt-2 text-sm text-muted-foreground">Akun pertama yang dibuat otomatis menjadi administrator.</p>
        <form onSubmit={(e) => void submit(e)} className="mt-6 space-y-4">
          <label className="block"><span className="text-sm font-bold">Email</span><input name="email" type="email" required autoComplete="email" className="mt-1 h-11 w-full rounded-xl border border-input bg-background px-3" /></label>
          <label className="block"><span className="text-sm font-bold">Password</span><input name="password" type="password" required minLength={8} autoComplete={mode === "in" ? "current-password" : "new-password"} className="mt-1 h-11 w-full rounded-xl border border-input bg-background px-3" /></label>
          <button disabled={busy} className="h-12 w-full rounded-full bg-primary font-bold text-primary-foreground disabled:opacity-60">{busy ? "Memproses…" : mode === "in" ? "Masuk" : "Daftar"}</button>
        </form>
        <button onClick={() => setMode(mode === "in" ? "up" : "in")} className="mt-4 w-full text-sm font-bold text-primary hover:underline">
          {mode === "in" ? "Belum punya akun? Daftar" : "Sudah punya akun? Masuk"}
        </button>
      </div>
    </div>
  );
}
