export interface FixTab {
    label: string;
    code: string;
  }
  
  export interface RemediationGuide {
    plainRisk: string; // Penjelasan bahasa awam untuk pemilik bisnis
    tabs: FixTab[];
  }
  
  const GUIDES: Record<string, RemediationGuide> = {
    // === HTTP SECURITY HEADERS ===
    hsts: {
      plainRisk:
        "Pengunjung bisa dialihkan ke versi website tidak terenkripsi (HTTP), sehingga data login atau formulir lebih mudah disadap di Wi-Fi publik.",
      tabs: [
        {
          label: "Cloudflare",
          code: "Dashboard Cloudflare → SSL/TLS → Edge Certificates → Aktifkan HSTS (Max-Age: 12 months)",
        },
        {
          label: "WordPress",
          code: "Install plugin 'Headers Security Advanced & HSTS WP' → Aktifkan → HSTS otomatis terpasang.",
        },
        {
          label: "Nginx",
          code: `add_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" always;`,
        },
      ],
    },
    csp: {
      plainRisk:
        "Website lebih rentan disusupi skrip asing (seperti iklan judi, pop-up penipuan, atau pencuri data form) jika ada celah di halaman.",
      tabs: [
        {
          label: "Cloudflare",
          code: `Rules → Transform Rules → Modify Response Header → Set static:\nHeader: Content-Security-Policy\nValue: default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-inline';`,
        },
        {
          label: "WordPress",
          code: "Install plugin 'Headers Security Advanced & HSTS WP' atau atur lewat menu Security Headers di plugin keamanan (Wordfence/Solid Security).",
        },
        {
          label: "Nginx",
          code: `add_header Content-Security-Policy "default-src 'self'; upgrade-insecure-requests;" always;`,
        },
      ],
    },
    x_frame: {
      plainRisk:
        "Website Anda bisa diselipkan secara diam-diam di dalam situs penipu (Clickjacking) untuk menipu pengunjung agar mengklik tombol palsu.",
      tabs: [
        {
          label: "Cloudflare",
          code: `Transform Rules → Modify Response Header → Set static:\nHeader: X-Frame-Options\nValue: SAMEORIGIN`,
        },
        {
          label: "cPanel (.htaccess)",
          code: `Header always set X-Frame-Options "SAMEORIGIN"`,
        },
        {
          label: "Nginx",
          code: `add_header X-Frame-Options "SAMEORIGIN" always;`,
        },
      ],
    },
    nosniff: {
      plainRisk:
        "Browser bisa salah membaca file gambar/dokumen sebagai kode program berbahaya yang langsung dijalankan di perangkat pengunjung.",
      tabs: [
        {
          label: "Cloudflare",
          code: `Transform Rules → Modify Response Header → Set static:\nHeader: X-Content-Type-Options\nValue: nosniff`,
        },
        {
          label: "cPanel (.htaccess)",
          code: `Header always set X-Content-Type-Options "nosniff"`,
        },
        {
          label: "Nginx",
          code: `add_header X-Content-Type-Options "nosniff" always;`,
        },
      ],
    },
    referrer: {
      plainRisk:
        "Alamat halaman internal website Anda bisa ikut terbaca oleh situs pihak ketiga saat pengunjung mengklik tautan keluar.",
      tabs: [
        {
          label: "Cloudflare",
          code: `Transform Rules → Modify Response Header → Set static:\nHeader: Referrer-Policy\nValue: strict-origin-when-cross-origin`,
        },
        {
          label: "cPanel (.htaccess)",
          code: `Header always set Referrer-Policy "strict-origin-when-cross-origin"`,
        },
        {
          label: "Nginx",
          code: `add_header Referrer-Policy "strict-origin-when-cross-origin" always;`,
        },
      ],
    },
    permissions: {
      plainRisk:
        "Fitur sensitif seperti kamera, mikrofon, dan lokasi pengunjung tidak dibatasi secara tegas oleh website Anda.",
      tabs: [
        {
          label: "Cloudflare",
          code: `Transform Rules → Modify Response Header → Set static:\nHeader: Permissions-Policy\nValue: camera=(), microphone=(), geolocation=()`,
        },
        {
          label: "Nginx",
          code: `add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;`,
        },
      ],
    },
  
    // === DNS EMAIL SECURITY ===
    spf: {
      plainRisk:
        "Orang lain bisa mengirim email penipuan (phishing) mengatasnamakan domain bisnis Anda, dan email resmi Anda lebih mudah masuk folder Spam.",
      tabs: [
        {
          label: "DNS (Tidak kirim email)",
          code: `Buka menu DNS Management di penyedia domain/Cloudflare, tambah record:\nType: TXT\nName: @ (atau nama subdomain)\nContent: v=spf1 -all`,
        },
        {
          label: "DNS (Google Workspace)",
          code: `Type: TXT\nName: @\nContent: v=spf1 include:_spf.google.com ~all`,
        },
      ],
    },
    dmarc: {
      plainRisk:
        "Email palsu yang mencatut nama domain Anda tidak akan otomatis ditolak oleh Gmail/Outlook penerima.",
      tabs: [
        {
          label: "DNS (Proteksi Penuh)",
          code: `Buka menu DNS Management, tambah record:\nType: TXT\nName: _dmarc (atau _dmarc.subdomain)\nContent: v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s;`,
        },
        {
          label: "DNS (Mode Pantau)",
          code: `Type: TXT\nName: _dmarc\nContent: v=DMARC1; p=none; rua=mailto:admin@domainanda.com;`,
        },
      ],
    },
  
    // === SSL / TLS ===
    ssl: {
      plainRisk:
        "Browser pengunjung bisa menampilkan peringatan merah 'Situs Tidak Aman', yang langsung menurunkan kepercayaan pelanggan.",
      tabs: [
        {
          label: "Cloudflare",
          code: "SSL/TLS → Overview: pilih Full (Strict)\nSSL/TLS → Edge Certificates → Minimum TLS Version: TLS 1.2",
        },
        {
          label: "cPanel",
          code: "Masuk cPanel → SSL/TLS Status → Pilih domain Anda → Klik 'Run AutoSSL'.",
        },
      ],
    },
  
    // === EXPOSED FILES ===
    exposed_files: {
      plainRisk:
        "File rahasia server (seperti password database atau kode sumber) berisiko bisa diunduh siapa saja dari internet.",
      tabs: [
        {
          label: "cPanel (.htaccess)",
          code: `<FilesMatch "^\\.(env|git)">\n  Require all denied\n</FilesMatch>`,
        },
        {
          label: "Nginx",
          code: `location ~ /\\.(env|git|htaccess) {\n  deny all;\n  return 404;\n}`,
        },
      ],
    },
  };
  
  export function getRemediationGuide(type = "", title = ""): RemediationGuide | null {
    const text = `${type} ${title}`.toLowerCase();
  
    if (text.includes("hsts") || text.includes("strict-transport")) return GUIDES.hsts;
    if (text.includes("csp") || text.includes("content-security-policy")) return GUIDES.csp;
    if (text.includes("x-frame") || text.includes("clickjack")) return GUIDES.x_frame;
    if (text.includes("nosniff") || text.includes("content-type-options")) return GUIDES.nosniff;
    if (text.includes("referrer")) return GUIDES.referrer;
    if (text.includes("permissions-policy")) return GUIDES.permissions;
    if (text.includes("spf")) return GUIDES.spf;
    if (text.includes("dmarc")) return GUIDES.dmarc;
    if (text.includes("ssl") || text.includes("tls") || text.includes("cert")) return GUIDES.ssl;
    if (text.includes("env") || text.includes("git") || text.includes("exposed") || text.includes("backup")) {
      return GUIDES.exposed_files;
    }
  
    return null;
  }