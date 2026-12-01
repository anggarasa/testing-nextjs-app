'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate } from 'motion';

type HealthPayload = {
  ok: boolean;
  framework: string;
  mode: string;
  timestamp: string;
  runtimeGreeting: string;
  publicLabel: string;
};

const ORIGINS = [
  { name: 'Aceh Gayo Pantan Musara', altitude: '1.650 mdpl', roast: 'Medium Light', note: 'Dark Berry · Cocoa' },
  { name: 'Toraja Sapan Minanga', altitude: '1.700 mdpl', roast: 'Medium', note: 'Herbal Spice · Caramel' },
  { name: 'Java Preanger Malabar', altitude: '1.500 mdpl', roast: 'Omni Roast', note: 'Mandarin · Brown Sugar' }
];

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const metricRef = useRef<HTMLParagraphElement>(null);
  const [outlets, setOutlets] = useState(6);
  const [cupsPerDay, setCupsPerDay] = useState(180);
  const [health, setHealth] = useState<HealthPayload | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  const monthlyRevenue = outlets * cupsPerDay * 28000 * 30;
  const beanKgNeeded = Math.round((outlets * cupsPerDay * 18 * 30) / 1000);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-stagger', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, stagger: 0.1, ease: 'power3.out' });
      gsap.utils.toArray<SVGPathElement>('.draw-line').forEach((path) => {
        const len = path.getTotalLength();
        gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: path, start: 'top 88%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('.reveal-card').forEach((card, i) => {
        gsap.fromTo(card, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, delay: (i % 3) * 0.08, ease: 'power2.out', scrollTrigger: { trigger: card, start: 'top 90%', once: true } });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!metricRef.current) return;
    animate(metricRef.current, { scale: [0.96, 1] }, { duration: 0.25 });
  }, [outlets, cupsPerDay]);

  const checkServerTelemetry = async () => {
    setChecking(true);
    setHealthError(null);
    try {
      const res = await fetch('/api/health', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setHealth((await res.json()) as HealthPayload);
    } catch (err) {
      setHealthError(err instanceof Error ? err.message : 'Gagal menghubungi server');
    } finally {
      setChecking(false);
    }
  };

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#0d0a08] text-[#f5efe6]">
      <div className="espresso-grid pointer-events-none fixed inset-0 opacity-60" />

      <header className="sticky top-0 z-30 border-b border-[#e09f5a]/15 bg-[#0d0a08]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e09f5a]/40 bg-[#e09f5a]/15 font-mono text-xs font-bold text-[#e09f5a]">
              AR
            </span>
            <span className="font-semibold tracking-tight">Aruna Roastery Cloud</span>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-[#c4b5a3] sm:flex">
            <a href="#supply" className="hover:text-[#e09f5a]">Supply Lines</a>
            <a href="#estimator" className="hover:text-[#e09f5a]">Simulator POS</a>
            <a href="#telemetry" className="hover:text-[#e09f5a]">Server API</a>
          </nav>
          <a href="#telemetry" className="rounded-full border border-[#e09f5a]/40 bg-[#e09f5a] px-4 py-1.5 text-xs font-semibold text-[#18100a] transition hover:bg-[#f0b475]">
            Cek Runtime SSR
          </a>
        </div>
      </header>

      <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-16 sm:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#e09f5a]/30 bg-[#e09f5a]/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-widest text-[#e09f5a]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Next.js 16 SSR · Coffee Supply &amp; POS SaaS
            </div>
            <h1 className="hero-stagger mt-5 text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-[1.05]">
              Dari kebun Gayo hingga <span className="text-[#e09f5a]">kasir multi-outlet</span> dalam satu garis data.
            </h1>
            <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-[#bcae9e]">
              Aruna menyinkronkan profil sangrai, pengiriman green bean, dan transaksi POS ratusan kedai secara real-time di container Next.js server.
            </p>
            <div className="hero-stagger mt-8 flex flex-wrap gap-3">
              <a href="#estimator" className="rounded-xl bg-[#e09f5a] px-5 py-3 text-sm font-semibold text-[#170f09] transition hover:bg-[#ebb173]">
                Hitung Kapasitas Outlet
              </a>
              <button
                type="button"
                onClick={checkServerTelemetry}
                className="rounded-xl border border-[#e09f5a]/30 bg-white/5 px-5 py-3 text-sm font-medium text-[#f5efe6] transition hover:border-[#e09f5a]"
              >
                Ping /api/health →
              </button>
            </div>
          </div>

          <div className="hero-stagger relative rounded-2xl border border-[#e09f5a]/25 bg-[#17120e]/90 p-6 shadow-2xl">
            <div className="flex items-center justify-between text-xs text-[#bcae9e]">
              <span className="font-mono uppercase tracking-wider">ROAST TELEMETRY PIPELINE</span>
              <span className="font-mono text-emerald-400">LIVE NODE SSR</span>
            </div>
            <svg viewBox="0 0 420 200" className="mt-4 w-full" aria-label="Diagram alur supply chain kopi">
              <path d="M 30 155 C 120 155, 130 45, 210 45 C 290 45, 300 135, 390 135" fill="none" stroke="rgba(224,159,90,0.22)" strokeWidth="2" />
              <path className="draw-line" d="M 30 155 C 120 155, 130 45, 210 45 C 290 45, 300 135, 390 135" fill="none" stroke="#e09f5a" strokeWidth="2.5" />
              <path className="pulse-trace" d="M 30 155 C 120 155, 130 45, 210 45 C 290 45, 300 135, 390 135" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
              <line x1="30" y1="180" x2="390" y2="180" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
              {[
                { x: 30, y: 155, label: 'Origin Lot' },
                { x: 210, y: 45, label: 'Roaster 204°C' },
                { x: 390, y: 135, label: 'POS Outlets' }
              ].map((pt) => (
                <g key={pt.label}>
                  <circle cx={pt.x} cy={pt.y} r="7" fill="#0d0a08" stroke="#e09f5a" strokeWidth="2.5" />
                  <text x={pt.x} y={pt.y - 16} textAnchor="middle" fill="#f5efe6" fontSize="11" fontFamily="monospace">
                    {pt.label}
                  </text>
                </g>
              ))}
            </svg>
            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-center">
              <div>
                <p className="font-mono text-lg font-semibold text-[#e09f5a]">142</p>
                <p className="text-[11px] text-[#bcae9e]">Kedai Aktif</p>
              </div>
              <div>
                <p className="font-mono text-lg font-semibold text-emerald-400">99.98%</p>
                <p className="text-[11px] text-[#bcae9e]">Sync POS</p>
              </div>
              <div>
                <p className="font-mono text-lg font-semibold">4.2t</p>
                <p className="text-[11px] text-[#bcae9e]">Sangrai/Bln</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-[#e09f5a]/20 bg-[#14100d] py-3">
        <div className="marquee-track font-mono text-xs tracking-widest text-[#e09f5a]/85">
          <span className="mx-8">ARUNA CLOUD POS</span>
          <span className="mx-8">• GAYO SINGLE ORIGIN</span>
          <span className="mx-8">• AUTO STOCK DEDUCTION</span>
          <span className="mx-8">• QRIS &amp; EDC SETTLEMENT</span>
          <span className="mx-8">• NEXT.JS SERVER API</span>
          <span className="mx-8">ARUNA CLOUD POS</span>
          <span className="mx-8">• GAYO SINGLE ORIGIN</span>
          <span className="mx-8">• AUTO STOCK DEDUCTION</span>
          <span className="mx-8">• QRIS &amp; EDC SETTLEMENT</span>
          <span className="mx-8">• NEXT.JS SERVER API</span>
        </div>
      </div>

      <section id="supply" className="relative mx-auto max-w-6xl px-6 py-16">
        <p className="font-mono text-xs uppercase tracking-widest text-[#e09f5a]">01 · BATCH ROAST TERKINI</p>
        <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Inventori Biji Kopi Siap Kirim</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ORIGINS.map((item) => (
            <article key={item.name} className="reveal-card rounded-2xl border border-[#e09f5a]/20 bg-[#17120e]/85 p-6 transition hover:border-[#e09f5a]/60">
              <p className="font-mono text-xs text-[#e09f5a]">{item.altitude}</p>
              <h3 className="mt-2 text-lg font-semibold">{item.name}</h3>
              <p className="mt-1 text-xs text-[#bcae9e]">Profil: {item.roast}</p>
              <div className="mt-4 border-t border-white/10 pt-3 font-mono text-xs text-emerald-300">{item.note}</div>
            </article>
          ))}
        </div>
      </section>

      <section id="estimator" className="relative mx-auto max-w-6xl px-6 pb-16">
        <div className="reveal-card rounded-2xl border border-[#e09f5a]/25 bg-[#17120e]/90 p-7">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#e09f5a]">02 · KALKULATOR KEBUTUHAN ROAST &amp; POS</p>
              <h2 className="mt-2 text-2xl font-semibold">Simulasi Skala Bisnis Kedai Anda</h2>
              <div className="mt-6 space-y-5">
                <label className="block text-sm">
                  <span className="flex justify-between">
                    <span>Jumlah Outlet Cabang</span>
                    <strong className="font-mono text-[#e09f5a]">{outlets} outlet</strong>
                  </span>
                  <input type="range" min={1} max={30} value={outlets} onChange={(e) => setOutlets(Number(e.target.value))} className="mt-2 w-full accent-[#e09f5a]" />
                </label>
                <label className="block text-sm">
                  <span className="flex justify-between">
                    <span>Rata-rata Cup / Hari / Outlet</span>
                    <strong className="font-mono text-[#e09f5a]">{cupsPerDay} cup</strong>
                  </span>
                  <input type="range" min={50} max={500} step={10} value={cupsPerDay} onChange={(e) => setCupsPerDay(Number(e.target.value))} className="mt-2 w-full accent-[#e09f5a]" />
                </label>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0d0a08] p-6">
              <div>
                <p className="font-mono text-xs text-[#bcae9e]">PROYEKSI OMZET BULANAN</p>
                <p ref={metricRef} className="mt-2 font-mono text-3xl font-bold text-[#e09f5a]">
                  Rp {monthlyRevenue.toLocaleString('id-ID')}
                </p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-sm">
                <div>
                  <span className="text-xs text-[#bcae9e]">Kebutuhan Roasted Bean</span>
                  <p className="font-mono text-lg font-semibold text-emerald-400">{beanKgNeeded} kg / bln</p>
                </div>
                <div>
                  <span className="text-xs text-[#bcae9e]">Build Env Label</span>
                  <p className="truncate font-mono text-xs text-[#f5efe6]">{process.env.NEXT_PUBLIC_APP_LABEL ?? 'production'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="telemetry" className="relative mx-auto max-w-6xl px-6 pb-20">
        <div className="reveal-card rounded-2xl border border-emerald-400/25 bg-[#121613] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">03 · NEXT.JS SERVER RUNTIME CHECK</p>
              <h3 className="mt-1 text-lg font-semibold">Live Endpoint &amp; Runtime Secrets (<code className="font-mono text-sm">/api/health</code>)</h3>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={checkServerTelemetry} disabled={checking} className="rounded-lg bg-emerald-400 px-4 py-2 text-xs font-semibold text-[#09140c] transition hover:bg-emerald-300 disabled:opacity-60">
                {checking ? 'Memanggil API…' : 'Tes GET /api/health'}
              </button>
              <a href="/api/health" className="text-xs text-emerald-300 underline">Buka JSON</a>
            </div>
          </div>
          {healthError && <p className="mt-3 text-sm text-red-400">Error: {healthError}</p>}
          {health && (
            <pre className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-4 font-mono text-xs text-emerald-300">
              {JSON.stringify(health, null, 2)}
            </pre>
          )}
        </div>
      </section>
    </div>
  );
}
