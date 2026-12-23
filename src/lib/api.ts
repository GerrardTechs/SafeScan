import type { Payment, Scan } from "./types";
export const API = process.env.NEXT_PUBLIC_API_URL;

const MESSAGES: Record<number, string> = {
  402: "Laporan belum dibuka. Selesaikan pembayaran dulu.",
  403: "Pemindaian ditolak. Pastikan Anda berizin memindai domain ini.",
  404: "Data pemindaian tidak ditemukan.",
  429: "Terlalu banyak permintaan. Tunggu beberapa menit, lalu coba lagi.",
  500: "Server gagal memproses permintaan. Coba lagi sebentar.",
};

async function request(path: string, init?: RequestInit): Promise<Response> {
  let res: Response;
  try {
    // Timeout panjang: server di Render bisa butuh waktu untuk bangun.
    res = await fetch(`${API}${path}`, { cache: "no-store", signal: AbortSignal.timeout(120_000), ...init });
  } catch {
    throw new Error("Server tidak merespons. Periksa koneksi Anda, lalu coba lagi.");
  }
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || MESSAGES[res.status] || `Permintaan gagal (${res.status}).`);
  }  return res;
}
const post = (path: string, body: object) =>
  request(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

export const createScan = async (url: string): Promise<Scan> => (await post("/api/scan", { url, consent: true })).json();
export const getScan = async (id: string): Promise<Scan> => (await request(`/api/scan/${encodeURIComponent(id)}`)).json();
export const createPayment = async (scanId: string, customerName: string, customerEmail: string): Promise<Payment> =>
  (await post("/api/payments/create", { scanId, customerName, customerEmail })).json();

export async function downloadPdf(id: string) {
  const blob = await (await request(`/api/scan/${encodeURIComponent(id)}/pdf`)).blob();
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `safescan-${id}.pdf`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
