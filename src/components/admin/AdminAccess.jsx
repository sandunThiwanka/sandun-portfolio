import { useEffect, useState } from "react";

export default function AdminAccess({ children, onExit }) {
  const [status, setStatus] = useState("checking");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/admin", { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Admin sign-in is not configured or is unavailable.");
        const result = await response.json();
        setStatus(result.authenticated ? "authenticated" : "login");
      })
      .catch((err) => {
        if (err.name !== "AbortError") { setError(err.message); setStatus("login"); }
      });
    return () => controller.abort();
  }, []);

  async function request(action) {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, ...(action === "login" ? { password } : {}) }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Sign-in failed.");
      setPassword("");
      setStatus(result.authenticated ? "authenticated" : "login");
    } catch (err) {
      setError(err.message || "Unable to connect.");
    } finally { setBusy(false); }
  }

  if (status === "authenticated") {
    return <>{children(() => request("logout"))}{error && <p role="alert">{error}</p>}</>;
  }
  return (
    <main className="flex min-h-screen items-center justify-center bg-bg p-6 text-text">
      <div className="w-full max-w-sm rounded-2xl border border-text/15 bg-text/[0.03] p-7">
        <h1 className="font-heading text-2xl font-bold">Owner sign-in</h1>
        {status === "checking" ? <p className="mt-4">Checking session…</p> : (
          <form className="mt-5 space-y-4" onSubmit={(event) => { event.preventDefault(); request("login"); }}>
            <label className="block text-sm">Password
              <input type="password" autoComplete="current-password" required value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 block w-full rounded-lg border border-text/20 bg-bg px-3 py-2" />
            </label>
            {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
            <button disabled={busy} className="w-full rounded-lg bg-accent px-4 py-2 font-semibold disabled:opacity-50">
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>
        )}
        <button type="button" onClick={onExit} className="mt-4 text-sm text-text/65 hover:text-text">Back to website</button>
      </div>
    </main>
  );
}
