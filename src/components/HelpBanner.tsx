"use client";

export default function HelpBanner({
  target,
  score,
  scanId,
}: {
  target: string;
  score: number;
  scanId: string;
}) {
  const waNumber = process.env.NEXT_PUBLIC_ADMIN_WA || "6281234567890";
  const text = encodeURIComponent(
    `Halo tim SafeScan, saya butuh bantuan perbaikan keamanan / audit lanjutan untuk website ${target} (Skor saat ini: ${score}/100, ID: ${scanId}).`
  );
  const waUrl = `https://wa.me/${waNumber}?text=${text}`;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-blue-400/20 bg-white/[0.04] p-5 sm:p-6 backdrop-blur-xl space-y-4">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-blue-400">
            Done-For-You Fix & Manual Pentest
          </p>
          <h3 className="text-base sm:text-lg font-medium text-white">
            Bingung cara memperbaikinya atau butuh audit mendalam?
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Serahkan ke tim kami. Kami bantu rapikan konfigurasi keamanan website
            Anda sampai skor meningkat ke Grade A — terima beres.
          </p>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center justify-center rounded-xl border border-white/20 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-slate-950 hover:bg-blue-50 transition"
        >
          Konsultasi & Bantu Perbaiki →
        </a>
      </div>

      {/* Catatan cakupan passive scan vs manual pentest */}
      <div className="relative border-t border-white/10 pt-3 text-[11px] leading-relaxed text-slate-400">
        <span className="font-semibold text-slate-300">Catatan Cakupan Audit: </span>
        Pemindaian otomatis ini memeriksa lapisan konfigurasi & permukaan publik secara pasif (tanpa mengganggu server). Untuk pengujian celah tingkat lanjut seperti{" "}
        <span className="text-slate-300">SQL Injection, IDOR, Broken Access Control, dan Business Logic</span>, diperlukan pengujian penetrasi (pentest) manual dengan izin tertulis.
      </div>
    </section>
  );
}