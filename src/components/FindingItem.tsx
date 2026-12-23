"use client";
import { useState } from "react";
import { getRemediationGuide } from "@/lib/remediation";
import type { Finding } from "@/lib/types";

const SEVERITY_STYLE: Record<string, string> = {
  critical: "bg-red-500/20 text-red-300 border-red-400/30",
  high: "bg-red-500/15 text-red-300 border-red-400/25",
  medium: "bg-amber-500/15 text-amber-300 border-amber-400/25",
  low: "bg-emerald-500/15 text-emerald-300 border-emerald-400/25",
  info: "bg-blue-500/15 text-blue-300 border-blue-400/25",
};

export default function FindingItem({ finding }: { finding: Finding }) {
  const [activeTab, setActiveTab] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const sev = (finding.severity || "info").toLowerCase();
  const badgeClass = SEVERITY_STYLE[sev] || SEVERITY_STYLE.info;
  const guide = getRemediationGuide(finding.type, finding.title);

  async function copyText(text: string, setFlag: (v: boolean) => void) {
    try {
      await navigator.clipboard.writeText(text);
      setFlag(true);
      setTimeout(() => setFlag(false), 1800);
    } catch { /* diabaikan */ }
  }

  function buildDevMessage() {
    const tab = guide?.tabs[activeTab];
    return [
      `Halo, saya baru cek keamanan website kita dan menemukan isu berikut:`,
      `• Masalah: ${finding.title} (${sev.toUpperCase()})`,
      guide?.plainRisk ? `• Dampak: ${guide.plainRisk}` : "",
      tab ? `• Saran perbaikan (${tab.label}):\n${tab.code}` : "",
      `Mohon bantuannya untuk diterapkan ya, terima kasih!`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 backdrop-blur-md space-y-3">
      {/* Header Temuan */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h4 className="font-medium text-white text-sm sm:text-base">{finding.title}</h4>
        <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${badgeClass}`}>
          {sev}
        </span>
      </div>

      {/* Penjelasan Bahasa Awam */}
      {guide?.plainRisk && (
        <div className="rounded-xl border border-amber-400/20 bg-amber-500/10 px-3.5 py-2.5 text-xs sm:text-sm text-amber-200/90 leading-relaxed">
          <span className="font-semibold text-amber-300">Dampaknya: </span>
          {guide.plainRisk}
        </div>
      )}

      {/* Kondisi Terkunci */}
      {finding.locked ? (
        <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-3 text-xs text-slate-400 flex items-center gap-2">
          <span>🔒</span>
          <span>Buka laporan lengkap untuk melihat panduan perbaikan siap pakai & pesan siap kirim ke tim IT.</span>
        </div>
      ) : (
        <div className="space-y-3">
          {(finding.evidence || finding.path) && (
            <div className="rounded-xl border border-white/10 bg-black/40 px-3 py-2 font-mono text-xs text-slate-300 break-all">
              {finding.evidence || finding.path}
            </div>
          )}

          {guide && (
            <div className="rounded-xl border border-blue-400/20 bg-blue-500/[0.07] p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                  Cara Memperbaiki
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {guide.tabs.map((tab, idx) => (
                    <button
                      key={tab.label}
                      type="button"
                      onClick={() => setActiveTab(idx)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                        activeTab === idx
                          ? "bg-white text-slate-950"
                          : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative rounded-xl border border-white/10 bg-black/60 p-3.5 text-xs font-mono text-slate-200 overflow-x-auto">
                <pre className="whitespace-pre-wrap pr-16">{guide.tabs[activeTab]?.code}</pre>
                <button
                  type="button"
                  onClick={() => copyText(guide.tabs[activeTab]?.code || "", setCopiedCode)}
                  className="absolute right-2.5 top-2.5 rounded-md border border-white/15 bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[11px] font-sans font-medium text-white transition"
                >
                  {copiedCode ? "Tersalin ✓" : "Copy"}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-[11px] text-slate-400">
                  Tidak paham teknis? Kirim instruksi ini ke developer atau CS hosting Anda.
                </span>
                <button
                  type="button"
                  onClick={() => copyText(buildDevMessage(), setCopiedMsg)}
                  className="shrink-0 rounded-lg border border-blue-400/30 bg-blue-500/15 hover:bg-blue-500/25 px-3 py-1.5 text-xs font-medium text-blue-200 transition"
                >
                  {copiedMsg ? "Pesan Tersalin ✓" : "Salin Pesan untuk Tim IT"}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}