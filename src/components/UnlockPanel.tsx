"use client";
import { useEffect, useRef, useState } from "react";
import { createPayment, downloadPdf, getScan } from "@/lib/api";
import type { Scan } from "@/lib/types";

export default function UnlockPanel({
  scan,
  onUpdate,
}: {
  scan: Scan;
  onUpdate: (s: Scan) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  async function poll() {
    setBusy(true);
    setMessage("Memverifikasi pembayaran…");
    for (let i = 0; i < 30 && alive.current; i++) {
      try {
        const next = await getScan(scan.scanId);
        if (next.isUnlocked) {
          onUpdate(next);
          setBusy(false);
          setMessage("");
          return;
        }
      } catch {
        /* coba lagi pada putaran berikutnya */
      }
      await new Promise((r) => setTimeout(r, 2000));
    }
    setBusy(false);
    setMessage(
      "Pembayaran belum terkonfirmasi. Muat ulang halaman beberapa saat lagi."
    );
  }

  async function pay(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const payment = await createPayment(
        scan.scanId,
        name.trim(),
        email.trim()
      );

      // Admin bypass atau laporan sudah terbuka: langsung ambil data terbaru
      if (payment.bypassed || payment.isUnlocked) {
        const next = await getScan(scan.scanId);
        onUpdate(next);
        setBusy(false);
        setMessage("Akses admin aktif. Laporan berhasil dibuka.");
        return;
      }

      // Alur pembayaran normal via Midtrans Snap
      if (window.snap && payment.snapToken) {
        window.snap.pay(payment.snapToken, {
          onSuccess: () => void poll(),
          onPending: () => void poll(),
          onError: () => {
            setBusy(false);
            setMessage("Pembayaran gagal. Silakan coba lagi.");
          },
          onClose: () => setBusy(false),
        });
      } else if (payment.redirectUrl) {
        window.location.href = payment.redirectUrl;
      } else {
        setBusy(false);
        setMessage("Midtrans belum termuat. Muat ulang halaman.");
      }
    } catch (err) {
      setBusy(false);
      setMessage((err as Error).message);
    }
  }

  async function download() {
    setBusy(true);
    setMessage("");
    try {
      await downloadPdf(scan.scanId);
    } catch (err) {
      setMessage((err as Error).message);
    }
    setBusy(false);
  }

  return (
    <section className="card space-y-3">
      {scan.isUnlocked ? (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-emerald-300">
              Laporan Lengkap Terbuka
            </p>
            <p className="text-xs text-slate-400">
              Semua bukti teknis, panduan perbaikan, dan laporan PDF siap digunakan.
            </p>
          </div>
          <button
            className="btn shrink-0"
            onClick={download}
            disabled={busy}
          >
            {busy ? "Menyiapkan PDF…" : "Unduh Laporan PDF"}
          </button>
        </div>
      ) : (
        <form onSubmit={pay} className="grid gap-3 sm:grid-cols-2">
          <input
            className="input"
            aria-label="Nama"
            placeholder="Nama"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            className="input"
            type="email"
            aria-label="Email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button className="btn sm:col-span-2" disabled={busy}>
            {busy ? "Memproses…" : "Buka Laporan Lengkap (Rp29.000)"}
          </button>
        </form>
      )}
      {message && (
        <p role="status" className="text-sm text-slate-300">
          {message}
        </p>
      )}
    </section>
  );
}