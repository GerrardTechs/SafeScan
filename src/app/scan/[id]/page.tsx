"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getScan } from "@/lib/api";
import type { Finding, Scan } from "@/lib/types";
import CosmicBackground from "@/components/CosmicBackground";
import Summary from "@/components/Summary";
import UnlockPanel from "@/components/UnlockPanel";
import FindingItem from "@/components/FindingItem";
import HelpBanner from "@/components/HelpBanner";

const MODULE_SECTIONS: { key: keyof Scan["results"]; title: string }[] = [
  { key: "headers", title: "Security Headers" },
  { key: "ssl", title: "SSL / TLS Configuration" },
  { key: "dns", title: "DNS Email Security" },
  { key: "exposedFiles", title: "File Terekspos" },
  { key: "webHygiene", title: "Web Hygiene & Passive Audit" },
];

export default function ScanResultPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [scan, setScan] = useState<Scan | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    let active = true;

    (async () => {
      try {
        const data = await getScan(id);
        if (active) setScan(data);
      } catch (err) {
        if (active) setError((err as Error).message);
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [id]);

  return (
    <div className="relative min-h-screen text-white selection:bg-blue-500/40">
      <CosmicBackground />

      {/* Top Minimal Navbar */}
      <header className="mx-auto flex max-w-4xl items-center justify-between px-6 py-7">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/30 text-xs font-bold group-hover:border-white transition">
            S
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/90">
            SafeScan
          </span>
        </Link>

        <Link
          href="/"
          className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-slate-300 hover:border-white/30 hover:text-white transition"
        >
          ← Scan Baru
        </Link>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl space-y-6 px-6 pb-20">
        {loading && (
          <div className="card text-center py-12 space-y-2">
            <p className="text-sm text-slate-300 animate-pulse">
              Memuat hasil pemindaian…
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="card border-red-400/30 bg-red-500/10 text-center py-10 space-y-4">
            <p className="text-sm text-red-200">{error}</p>
            <Link href="/" className="btn">
              Kembali ke Beranda
            </Link>
          </div>
        )}

        {!loading && scan && (
          <>
            <Summary scan={scan} />
            <UnlockPanel scan={scan} onUpdate={setScan} />

            {/* Daftar Temuan per Modul */}
            <div className="space-y-8 pt-2">
              {MODULE_SECTIONS.map(({ key, title }) => {
                const mod = scan.results?.[key];
                if (!mod) return null;

                const findings: Finding[] = mod.findings || [];

                return (
                  <section key={key} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm sm:text-base font-medium tracking-wide text-slate-200">
                        {title}
                      </h2>
                      <span className="text-xs font-mono text-slate-400">
                        {findings.length === 0
                          ? "Aman"
                          : `${findings.length} temuan`}
                      </span>
                    </div>

                    {findings.length === 0 ? (
                      <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.06] px-4 py-3 text-xs sm:text-sm text-emerald-200/90">
                        ✓ Tidak ditemukan celah pada pemeriksaan {title}.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {findings.map((finding, idx) => (
                          <FindingItem
                            key={`${key}-${finding.type || idx}-${idx}`}
                            finding={finding}
                          />
                        ))}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>

            <HelpBanner
              target={scan.target}
              score={scan.overallScore}
              scanId={scan.scanId}
            />
          </>
        )}
      </main>
    </div>
  );
}