import type { Scan } from "@/lib/types";

const GRADE_STYLE: Record<string, string> = {
  A: "bg-emerald-500/20 text-emerald-300 border-emerald-400/40 shadow-[0_0_30px_rgba(16,185,129,0.2)]",
  B: "bg-lime-500/20 text-lime-300 border-lime-400/40 shadow-[0_0_30px_rgba(132,204,22,0.2)]",
  C: "bg-amber-500/20 text-amber-300 border-amber-400/40 shadow-[0_0_30px_rgba(245,158,11,0.2)]",
  D: "bg-orange-500/20 text-orange-300 border-orange-400/40 shadow-[0_0_30px_rgba(249,115,22,0.2)]",
  F: "bg-red-500/20 text-red-300 border-red-400/40 shadow-[0_0_30px_rgba(239,68,68,0.2)]",
};

function barColor(score: number) {
  if (score >= 80) return "bg-emerald-400";
  if (score >= 60) return "bg-amber-400";
  return "bg-red-400";
}

export default function Summary({ scan }: { scan: Scan }) {
  const grade = scan.grade || "F";
  const badgeClass = GRADE_STYLE[grade] || GRADE_STYLE.F;

  const modules = [
    { label: "Security Headers", score: scan.results?.headers?.score ?? 0 },
    { label: "SSL / TLS", score: scan.results?.ssl?.score ?? 0 },
    { label: "DNS", score: scan.results?.dns?.score ?? 0 },
    { label: "File Terekspos", score: scan.results?.exposedFiles?.score ?? 0 },
    ...(scan.results?.webHygiene
      ? [{ label: "Web Hygiene", score: scan.results.webHygiene.score }]
      : []),
  ];

  const scannedDate = scan.scannedAt
    ? new Date(scan.scannedAt).toLocaleString("id-ID")
    : "-";

  return (
    <div className="space-y-4">
      {/* Executive Score Card */}
      <section className="card flex flex-col sm:flex-row sm:items-center gap-5">
        <div
          className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border text-4xl font-semibold ${badgeClass}`}
        >
          {grade}
        </div>

        <div className="min-w-0 space-y-1">
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-semibold tracking-tight text-white">
              {scan.overallScore}
            </span>
            <span className="text-base text-slate-400">/100</span>
          </div>
          <p className="truncate font-mono text-sm text-blue-300">{scan.target}</p>
          <p className="text-xs text-slate-400">
            Status: <span className="text-slate-200">{scan.status}</span> • Dipindai {scannedDate}
          </p>
        </div>
      </section>

      {/* Module Score Cards (Otomatis 4 atau 5 kolom) */}
      <div
        className={`grid gap-3 grid-cols-2 ${
          modules.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"
        }`}
      >
        {modules.map((m) => (
          <div key={m.label} className="card !p-4 space-y-2.5">
            <p className="text-xs font-medium text-slate-400 truncate">{m.label}</p>
            <p className="font-mono text-2xl font-semibold text-white">{m.score}</p>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full rounded-full transition-all duration-500 ${barColor(m.score)}`}
                style={{ width: `${Math.max(4, Math.min(100, m.score))}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}