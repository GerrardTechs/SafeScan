import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { canvas: "#F4F6FB", line: "#E2E8F0", brand: "#2563EB" },
    fontFamily: { sans: ["var(--font-sans)", "sans-serif"], mono: ["var(--font-mono)", "monospace"] },
  } },
} satisfies Config;
