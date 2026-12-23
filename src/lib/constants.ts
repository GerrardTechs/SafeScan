import type { ModuleKey } from "./types";
export const MODULES: { key: ModuleKey; name: string; desc: string }[] = [
  { key: "headers", name: "Security headers", desc: "Memeriksa CSP, HSTS, dan header pelindung browser." },
  { key: "ssl", name: "SSL/TLS", desc: "Memeriksa sertifikat, masa berlaku, dan koneksi HTTPS." },
  { key: "dns", name: "DNS", desc: "Memeriksa konfigurasi DNS dan perlindungan email domain." },
  { key: "exposedFiles", name: "File terekspos", desc: "Mencari file sensitif yang bisa diakses publik." },
];
export const GRADE_COLORS: Record<string, string> = {
  A: "#22C55E", B: "#84CC16", C: "#EAB308", D: "#F97316", F: "#DC2626",
};
export const scoreColor = (s: number) =>
  GRADE_COLORS[s >= 90 ? "A" : s >= 80 ? "B" : s >= 70 ? "C" : s >= 60 ? "D" : "F"];
