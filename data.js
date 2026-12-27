// data.js — Pusat data profil, proyek, produk/layanan, dan tautan sosial.
// Edit file ini untuk menambah atau memperbarui isi etalase tanpa menyentuh struktur HTML.

window.SITE_DATA = {
  profile: {
    name: "Hishfal",
    brandTag: "byshafeeq.me",
    badge: "Terbuka untuk eksplorasi & kolaborasi",
    role: "AI Explorer & Indie Builder",
    bio: "Membangun proyek nyata dan mendokumentasikan perjalanan eksplorasi AI.",
    primaryCta: {
      label: "Lihat Proyek",
      href: "#proyek",
    },
    secondaryCta: {
      label: "GitHub",
      href: "https://github.com/shafeeq45",
    },
  },

  // Kartu visual kanan di bagian Hero (Status Kantor AI / Fokus Saat Ini)
  aiOfficeStatus: {
    title: "Status Kantor AI",
    statusLabel: "Aktif Bereksperimen",
    currentFocus: "Membangun web app ringan & workflow AI praktis",
    highlights: [
      {
        label: "Fokus Utama",
        value: "AI Tools & Micro-Apps",
      },
      {
        label: "Eksperimen Aktif",
        value: "Keuangan-ku (Live)",
      },
      {
        label: "Stack Andalan",
        value: "HTML5 • Tailwind • Vanilla JS",
      },
    ],
    footerNote: "Didokumentasikan secara terbuka untuk belajar & berbagi.",
  },

  // Daftar Proyek (tambahkan objek baru di dalam array ini untuk menambah kartu proyek)
  projects: [
    {
      title: "Keuangan-ku",
      status: "Live", // "Live" | "Segera Hadir" | "Beta"
      description:
        "Aplikasi manajemen keuangan ringan di browser dengan validasi input, filter dinamis, dan ekspor CSV.",
      techStack: ["HTML5", "Tailwind CSS", "Vanilla JS", "CSV Export"],
      // Isi dengan path/URL gambar jika sudah ada screenshot, misalnya: "assets/keuangan-ku.png"
      // Jika dikosongkan (""), akan tampil preview visual gradasi + ikon otomatis.
      thumbnail: "",
      accent: "cyan", // "cyan" | "indigo" | "emerald" | "violet"
      icon: "wallet", // "wallet" | "sparkles" | "code" | "layers"
      demoUrl: "https://shafeeq45.github.io/keuangan-trial/",
      githubUrl: "https://github.com/shafeeq45/keuangan-trial",
    },
  ],

  // Daftar Produk & Layanan (tambahkan objek baru di dalam array ini untuk menambah kartu)
  products: [
    {
      title: "AI Starter Kit",
      status: "Segera Hadir",
      description:
        "Panduan & template siap pakai untuk pemula eksplorasi AI agar bisa langsung praktik membangun alur kerja produktif.",
      tags: ["Panduan", "Prompt Template", "Pemula"],
      accent: "indigo",
      icon: "sparkles",
      actionLabel: "",
      actionUrl: "",
    },
    {
      title: "Jasa Web & Setup Sistem AI",
      status: "Segera Hadir",
      description:
        "Pembuatan web ringan yang cepat serta automasi sederhana berbasis AI untuk membantu operasional UMKM dan kreator.",
      tags: ["Web Ringan", "Automasi AI", "UMKM & Kreator"],
      accent: "cyan",
      icon: "layers",
      actionLabel: "",
      actionUrl: "",
    },
  ],

  // Tautan Kontak & Sosial yang sudah aktif
  // Untuk menambah sosial media baru nanti, cukup tambahkan objek { label, href, icon } ke array ini.
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/shafeeq45",
      icon: "github",
    },
    // Contoh tambahan nanti:
    // { label: "Instagram", href: "https://instagram.com/username", icon: "link" },
    // { label: "Email", href: "mailto:halo@byshafeeq.me", icon: "mail" },
  ],
};
