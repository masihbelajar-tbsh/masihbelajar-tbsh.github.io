/**
 * ============================================================
 *  KONFIGURASI KONTEN — "MASIH BELAJAR"
 *  Ubah judul, deskripsi, label, atau tautan TikTok di sini
 *  tanpa perlu menyentuh kode HTML.
 * ============================================================
 */
const SITE_CONFIG = {
  brandName: "Masih Belajar",
  tagline: "Tumbuh Bersama Setiap Hari",
  tiktokHandle: "@masih.belajar.tbsh",
  tiktokProfileUrl:
    "https://www.tiktok.com/@masih.belajar.tbsh?_r=1&_t=ZS-9CbZ1Bb8T1I",
  youtubeHandle: "@masihbelajar-tbsh",
  youtubeChannelUrl:
    "https://youtube.com/@masihbelajar-tbsh?si=buxj5Ek4TKFol1N_",

  // 3 Konten Unggulan — silakan ubah judul & deskripsi kapan saja
  featuredContent: [
    {
      number: "01",
      typeLabel: "Postingan TikTok",
      title: "Wahyu Mukutharama",
      description:
        "Refleksi nilai dan kebijaksanaan klasik sebagai bahan belajar untuk menata diri.",
      url: "https://vt.tiktok.com/ZSt2XTESy/",
      tone: "sky", // Pilihan warna: "sky" | "orange" | "green"
      icon: "book",
    },
    {
      number: "02",
      typeLabel: "Postingan TikTok",
      title: "Mendengar Tanpa Menilai",
      description:
        "Belajar menyimak dengan utuh dan jernih sebelum buru-buru memberi label atau menghakimi.",
      url: "https://vt.tiktok.com/ZSt2485QX/",
      tone: "orange",
      icon: "bulb",
    },
    {
      number: "03",
      typeLabel: "Postingan TikTok",
      title: "Tenang adalah hasil dari Sadar & Fokus",
      description:
        "Pengingat sederhana bahwa ketenangan lahir saat pikiran hadir penuh pada apa yang dijalani.",
      url: "https://vt.tiktok.com/ZSt2411ya/",
      tone: "green",
      icon: "sprout",
    },
  ],
};

// Ikon SVG ringan untuk setiap kartu konten unggulan
const ICONS = {
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
    <path d="M9 7h6"></path>
    <path d="M9 11h6"></path>
  </svg>`,
  bulb: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M9 18h6"></path>
    <path d="M10 22h4"></path>
    <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"></path>
  </svg>`,
  sprout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 22V12"></path>
    <path d="M12 12C12 7 7 4 3 4c0 4 3 8 9 8z"></path>
    <path d="M12 12c0-5 5-8 9-8 0 4-3 8-9 8z"></path>
  </svg>`,
  arrowUpRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M7 17L17 7"></path>
    <path d="M8 7h9v9"></path>
  </svg>`,
};

// Render 3 kartu konten unggulan dari SITE_CONFIG
function renderFeaturedContent() {
  const grid = document.getElementById("featured-grid");
  if (!grid) return;

  grid.innerHTML = SITE_CONFIG.featuredContent
    .map(
      (item, index) => `
      <a
        id="featured-card-${index + 1}"
        class="content-card tone-${item.tone}"
        href="${item.url}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${item.title} — Buka di TikTok"
      >
        <div class="card-visual tone-${item.tone}">
          <div class="card-badge-row">
            <span class="card-index">${item.number}</span>
            <span class="card-type-label">${item.typeLabel}</span>
          </div>
          <div class="card-icon-circle">
            ${ICONS[item.icon] || ICONS.book}
          </div>
        </div>
        <div class="card-body">
          <h3 class="card-title">${item.title}</h3>
          <p class="card-desc">${item.description}</p>
          <span class="card-cta">
            <span>Buka di TikTok</span>
            <span class="card-cta-arrow">${ICONS.arrowUpRight}</span>
          </span>
        </div>
      </a>
    `
    )
    .join("");
}

// Pengaturan Kotak Saran & Kritik (Salin Pesan + Arahkan ke DM TikTok)
function initFeedbackForm() {
  const pills = document.querySelectorAll(".topic-pill");
  const form = document.getElementById("feedback-form");
  const nameInput = document.getElementById("sender-name");
  const msgInput = document.getElementById("sender-message");
  const statusBox = document.getElementById("feedback-status");
  const statusText = document.getElementById("feedback-status-text");
  const openDmAfterCopy = document.getElementById("open-dm-after-copy");

  let selectedTopic = "Saran";

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => {
        p.classList.remove("active");
        p.setAttribute("aria-pressed", "false");
      });
      pill.classList.add("active");
      pill.setAttribute("aria-pressed", "true");
      selectedTopic = pill.dataset.topic || "Saran";
    });
  });

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const sender = nameInput.value.trim();
    const message = msgInput.value.trim();

    if (!message) {
      msgInput.focus();
      statusBox.classList.remove("show");
      return;
    }

    const formatted = [
      `Halo ${SITE_CONFIG.brandName} (${SITE_CONFIG.tiktokHandle}),`,
      `Kategori: ${selectedTopic}`,
      sender ? `Dari: ${sender}` : null,
      "",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(formatted);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const temp = document.createElement("textarea");
      temp.value = formatted;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      document.body.removeChild(temp);
    }

    statusText.textContent = copied
      ? "Pesan berhasil disalin! Tempelkan saat mengirim DM ke @masih.belajar.tbsh."
      : "Format pesan siap. Silakan buka DM TikTok @masih.belajar.tbsh untuk mengirim.";
    statusBox.classList.add("show");
    if (openDmAfterCopy) {
      openDmAfterCopy.href = SITE_CONFIG.tiktokProfileUrl;
    }
  });
}

// Animasi halus saat menggulir
function initScrollReveal() {
  const nodes = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  nodes.forEach((n) => observer.observe(n));
}

document.addEventListener("DOMContentLoaded", () => {
  renderFeaturedContent();
  initFeedbackForm();
  initScrollReveal();
});
