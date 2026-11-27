'use client';

import { useState } from 'react';

type HealthPayload = {
  ok: boolean;
  framework: string;
  mode: string;
  timestamp: string;
  runtimeGreeting: string;
  publicLabel: string;
};

export default function Home() {
  const [health, setHealth] = useState<HealthPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const checkHealth = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/health', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setHealth((await res.json()) as HealthPayload);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center gap-6 px-6 py-16 font-sans">
      <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          GarraCode Cloud · Server Mode Test
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Next.js App (SSR + API Routes)</h1>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
          Project ini berjalan di container Node.js via Railpack untuk menguji API Route &amp; Runtime Secrets.
        </p>

        <dl className="mt-6 grid gap-3 rounded-xl bg-zinc-50 p-4 text-sm dark:bg-zinc-900">
          <div className="flex justify-between gap-4">
            <dt className="text-zinc-500">Build Env (NEXT_PUBLIC_APP_LABEL)</dt>
            <dd className="font-mono">{process.env.NEXT_PUBLIC_APP_LABEL ?? 'not-set'}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-zinc-500">Health Endpoint</dt>
            <dd className="font-mono">/api/health</dd>
          </div>
        </dl>

        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={checkHealth}
            disabled={loading}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900"
          >
            {loading ? 'Memeriksa…' : 'Uji GET /api/health'}
          </button>
          <a href="/api/health" className="text-sm text-zinc-600 underline dark:text-zinc-400">
            Buka JSON langsung
          </a>
        </div>

        {error && <p className="mt-4 text-sm text-red-600">Error: {error}</p>}
        {health && (
          <pre className="mt-4 overflow-x-auto rounded-lg bg-zinc-900 p-4 font-mono text-xs text-emerald-300">
            {JSON.stringify(health, null, 2)}
          </pre>
        )}
      </div>
    </main>
  );
}
