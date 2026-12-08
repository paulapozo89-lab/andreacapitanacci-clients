"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { t, type Lang } from "@/lib/i18n";

export default function Gate({ slug, client, lang }: { slug: string; client: string; lang?: Lang }) {
  const L = t(lang);
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!password.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, password }),
      });
      if (res.ok) {
        router.refresh();
        return;
      }
      setError(L.wrongPassword);
    } catch {
      setError(L.connectionError);
    }
    setBusy(false);
  }

  return (
    <main className="gate" lang={lang ?? "en"}>
      <div className="gate-card">
        <div className="gate-mark">AC</div>
        <p className="caps muted">{L.privateGallery}</p>
        <h1 className="display">{client}</h1>
        <div className="rule" />
        <form onSubmit={submit}>
          <label htmlFor="pw" className="caps muted" style={{ fontSize: 11 }}>
            {L.enterPassword}
          </label>
          <input
            id="pw"
            type="password"
            autoComplete="current-password"
            autoCapitalize="characters"
            autoFocus
            placeholder={L.passwordPlaceholder}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn" type="submit" disabled={busy}>
            {busy ? L.opening : L.viewPhotographs}
          </button>
          <p className="error" role="alert">{error}</p>
        </form>
        <p className="gate-foot">
          Andrea Capitanacci · Visual Storyteller
          <br />
          {L.needHelp} <a href="mailto:hola@andreacapitanacci.com">hola@andreacapitanacci.com</a>
        </p>
      </div>
    </main>
  );
}
