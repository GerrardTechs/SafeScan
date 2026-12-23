import CosmicBackground from "@/components/CosmicBackground";
import ScanForm from "@/components/ScanForm";

const MODULES = [
  {
    code: "01",
    title: "HTTP Security Headers",
    desc: "Memastikan proteksi HSTS, CSP, X-Frame-Options, dan nosniff aktif melindungi browser pengunjung.",
  },
  {
    code: "02",
    title: "SSL / TLS Configuration",
    desc: "Memverifikasi validitas sertifikat, masa berlaku, dan kekuatan protokol enkripsi HTTPS.",
  },
  {
    code: "03",
    title: "DNS Email Security",
    desc: "Mengecek konfigurasi SPF dan DMARC agar domain bisnis Anda tidak disalahgunakan untuk phishing.",
  },
  {
    code: "04",
    title: "Exposed Sensitive Files",
    desc: "Mendeteksi kebocoran file sensitif seperti .env atau .git yang tidak sengaja terbuka ke publik.",
  },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen text-white selection:bg-blue-500/40">
      <CosmicBackground />

      {/* HERO FULLSCREEN (100vh ala referensi) */}
      <section className="relative flex min-h-screen flex-col justify-between px-6 py-7 sm:px-12">
        {/* Top Minimal Navbar */}
        <header className="flex items-center justify-between">
          {/* Logo Geometris Kiri */}
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/30 text-xs font-bold tracking-tighter group-hover:border-white transition">
              S
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/90">
              SafeScan
            </span>
          </a>

          {/* Nav Links Tengah */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400">
            <a href="#" className="border-b border-white pb-1 text-white">
              Introduction
            </a>
            <a href="#teknologi" className="hover:text-white transition">
              The Technology
            </a>
            <a href="#cara-kerja" className="hover:text-white transition">
              How It Works
            </a>
          </nav>

          {/* Indikator Status Kanan */}
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="hidden sm:inline">Passive Audit</span>
          </div>
        </header>

        {/* Centerpiece: Headline + Scanner */}
        <div className="my-auto py-12 text-center space-y-8">
          <div className="mx-auto max-w-3xl space-y-2">
            <h1 className="text-3xl sm:text-5xl font-light tracking-tight leading-tight text-white">
              Keamanan website Anda,
              <span className="block text-white/70">terukur secara objektif</span>
              <span className="block text-white/45">dalam hitungan detik.</span>
            </h1>
            <p className="pt-2 text-xs sm:text-sm italic tracking-wide text-slate-400">
              — SafeScan Automated Security Health-Check
            </p>
          </div>

          <ScanForm />
        </div>

        {/* Bottom Bar: Editorial Micro-copy (kiri) + Scroll Down (tengah) */}
        <div className="relative flex flex-col sm:flex-row items-center sm:items-end justify-between gap-6 pb-1">
          <div className="max-w-xs space-y-2 text-[11px] leading-relaxed text-slate-400 text-center sm:text-left">
            <p>
              <strong className="text-slate-200 font-medium">SafeScan</strong> memindai konfigurasi
              publik website Anda secara pasif dan aman tanpa mengganggu trafik maupun server.
            </p>
            <p className="hidden sm:block text-slate-500">
              Dilengkapi skor objektif A–F, laporan PDF eksekutif, serta panduan perbaikan siap
              pakai untuk tim IT maupun pemilik bisnis.
            </p>
          </div>

          {/* Scroll Indicator Tengah */}
          <a
            href="#teknologi"
            className="sm:absolute sm:left-1/2 sm:-translate-x-1/2 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-slate-400 hover:text-white transition"
          >
            <span className="flex h-6 w-4 justify-center rounded-full border border-white/30 pt-1">
              <span className="h-1.5 w-0.5 rounded-full bg-white/80 animate-bounce" />
            </span>
            <span>Scroll Down</span>
          </a>

          <div className="hidden sm:block w-40 text-right text-[10px] uppercase tracking-[0.18em] text-slate-500">
            Zero-Impact Check
          </div>
        </div>
      </section>

      {/* SECTION 2: THE TECHNOLOGY (4 Modul) */}
      <section id="teknologi" className="mx-auto max-w-5xl px-6 py-24 sm:px-12">
        <div className="mb-12 space-y-2">
          <p className="text-[11px] uppercase tracking-[0.24em] text-blue-400">The Technology</p>
          <h2 className="text-2xl sm:text-3xl font-light text-white">
            Empat lapis pemeriksaan keamanan dasar
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {MODULES.map((m) => (
            <div
              key={m.code}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md hover:border-white/25 hover:bg-white/[0.05] transition"
            >
              <span className="font-mono text-xs text-blue-400">{m.code}</span>
              <h3 className="mt-2 text-base font-medium text-white">{m.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: HOW IT WORKS */}
      <section id="cara-kerja" className="mx-auto max-w-5xl px-6 pb-24 sm:px-12">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-slate-400">Siap Dicek?</p>
            <h3 className="text-xl font-light text-white">
              Ketahui celah konfigurasi sebelum dimanfaatkan pihak lain.
            </h3>
          </div>
          <a
            href="#"
            className="shrink-0 rounded-xl border border-white/25 px-5 py-3 text-center text-xs font-medium uppercase tracking-[0.16em] text-white hover:bg-white hover:text-slate-950 transition"
          >
            Mulai Scan ↑
          </a>
        </div>
      </section>
    </div>
  );
}