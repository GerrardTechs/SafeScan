"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createScan } from "@/lib/api";

const STEPS = [
  "Memeriksa HTTP Security Headers…",
  "Memvalidasi Sertifikat SSL/TLS…",
  "Mengecek DNS SPF & DMARC…",
  "Memindai Exposed Sensitive Files…",
];

export default function ScanForm() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!busy) return;
    const timer = setInterval(() => {
      setStepIdx((i) => (i + 1) % STEPS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [busy]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!consent) return setError("Centang pernyataan izin kepemilikan domain terlebih dahulu.");

    let target = url.trim();
    if (!target) return setError("Masukkan URL website yang ingin dipindai.");
    if (!/^https?:\/\//i.test(target)) target = `https://${target}`;

    setBusy(true);
    setError("");
    setStepIdx(0);

    try {
      const scan = await createScan(target);
      router.push(`/scan/${scan.scanId}`);
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto w-full max-w-xl space-y-3.5">
      {/* Bar Input Glassmorphism */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] p-1.5 backdrop-blur-xl shadow-[0_0_40px_rgba(37,99,235,0.12)] focus-within:border-white/35 transition">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={busy}
          placeholder="https://domain-anda.com"
          aria-label="URL Website"
          className="w-full bg-transparent px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none font-mono"
        />
        <button
          type="submit"
          disabled={busy || !consent}
          className="shrink-0 rounded-xl bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-950 hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          {busy ? "Scanning…" : "Scan Sekarang"}
        </button>
      </div>

      {/* Checkbox Izin */}
      <label className="flex items-center justify-center gap-2.5 text-xs text-slate-400 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          disabled={busy}
          className="h-3.5 w-3.5 rounded border-white/30 bg-transparent accent-blue-500"
        />
        <span>Saya adalah pemilik sah atau memiliki izin untuk memindai domain ini.</span>
      </label>

      {/* Progress State */}
      {busy && (
        <div className="rounded-xl border border-blue-400/20 bg-blue-500/10 px-4 py-2.5 text-center backdrop-blur-md">
          <p className="text-xs font-medium text-blue-200 animate-pulse">{STEPS[stepIdx]}</p>
          <p className="mt-1 text-[11px] text-slate-400">
            Pemindaian pertama kali dapat memakan waktu 20–40 detik.
          </p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-center text-xs text-red-200 backdrop-blur-md"
        >
          {error}
        </p>
      )}
    </form>
  );
}