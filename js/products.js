// Mağaza ayarları — kendi bilgilerinizle değiştirin.
const STORE = {
  whatsapp: "905000000000", // Ülke koduyla, başında + olmadan
  currency: "₺",
  coupons: { HOSGELDIN: 0.15, PASAM20: 0.2 } // kod: indirim oranı
};

// Ürün listesi. "colors" önizleme ikonlarının renkleri, "bg" duvar kağıdı gradyanıdır.
const PRODUCTS = [
  { id: "midnight-gold", name: "Midnight Gold", category: "Lüks", price: 149, oldPrice: 199, icons: 240, popular: 98, date: "2026-11-20",
    bg: "linear-gradient(160deg,#0b0b0f,#1c1a14 60%,#3a2f12)", colors: ["#d4af37", "#b8962e", "#f1d27a", "#8c6d1f"],
    desc: "Siyah zemin üzerinde altın detaylı, şık ve minimal bir lüks tema." },
  { id: "pastel-dream", name: "Pastel Dream", category: "Pastel", price: 99, icons: 200, popular: 95, date: "2026-10-02",
    bg: "linear-gradient(160deg,#ffd6e8,#e3d5ff 50%,#c9f1ff)", colors: ["#ffb3d1", "#c8b6ff", "#a0e7ff", "#ffe5a8"],
    desc: "Yumuşak pastel tonlar ve yuvarlak hatlı ikonlarla tatlı bir ana ekran." },
  { id: "neon-city", name: "Neon City", category: "Neon", price: 129, icons: 260, popular: 92, date: "2026-11-28",
    bg: "linear-gradient(160deg,#0a0221,#2b0a4d 55%,#00213a)", colors: ["#ff2bd6", "#00f0ff", "#9d4dff", "#39ff88"],
    desc: "Cyberpunk esintili parlak neon ikonlar ve gece şehri duvar kağıtları." },
  { id: "earth-tone", name: "Earth Tone", category: "Minimal", price: 89, icons: 180, popular: 88, date: "2026-08-14",
    bg: "linear-gradient(160deg,#efe6da,#d9c3a5 60%,#a68a64)", colors: ["#8a6a4a", "#c49a6c", "#5e4b3c", "#e0cfb1"],
    desc: "Toprak ve bej tonlarında sade, sıcak, estetik bir görünüm." },
  { id: "mono-black", name: "Mono Black", category: "Minimal", price: 79, icons: 300, popular: 90, date: "2026-07-01",
    bg: "linear-gradient(160deg,#000,#1a1a1a)", colors: ["#ffffff", "#bdbdbd", "#7a7a7a", "#e8e8e8"],
    desc: "Siyah-beyaz çizgisel ikonlarla dikkat dağıtmayan, odaklı bir ekran." },
  { id: "ocean-breeze", name: "Ocean Breeze", category: "Doğa", price: 99, icons: 210, popular: 80, date: "2026-09-10",
    bg: "linear-gradient(160deg,#c9f2ff,#4fb3d9 55%,#0f4c75)", colors: ["#0f4c75", "#3282b8", "#bbe1fa", "#1b9aaa"],
    desc: "Deniz ve gökyüzü tonlarında ferah ve sakin bir tema." },
  { id: "sakura", name: "Sakura", category: "Pastel", price: 119, oldPrice: 149, icons: 220, popular: 93, date: "2026-11-05",
    bg: "linear-gradient(160deg,#fff0f5,#ffc8dd 60%,#cdb4db)", colors: ["#ff8fab", "#fb6f92", "#cdb4db", "#ffe5ec"],
    desc: "Kiraz çiçeği esintili, Japon estetiğinde zarif bir paket." },
  { id: "forest", name: "Deep Forest", category: "Doğa", price: 109, icons: 190, popular: 76, date: "2026-06-22",
    bg: "linear-gradient(160deg,#0f2417,#1e4d2b 55%,#3f7d4e)", colors: ["#a7c957", "#6a994e", "#f2e8cf", "#386641"],
    desc: "Orman yeşilleri ve doğal dokularla huzurlu bir ana ekran." },
  { id: "retro-wave", name: "Retro Wave", category: "Neon", price: 119, icons: 230, popular: 84, date: "2026-10-18",
    bg: "linear-gradient(160deg,#2d0b59,#d6336c 60%,#ffb347)", colors: ["#ffb347", "#ff6b9d", "#7b2ff7", "#ffe66d"],
    desc: "80'ler sentwave havası: gün batımı, ızgara ve retro ikonlar." },
  { id: "glass-ui", name: "Liquid Glass", category: "Lüks", price: 159, icons: 280, popular: 97, date: "2026-12-01",
    bg: "linear-gradient(160deg,#a1c4fd,#c2e9fb 50%,#e0c3fc)", colors: ["rgba(255,255,255,.75)", "rgba(255,255,255,.55)", "rgba(255,255,255,.9)", "rgba(255,255,255,.4)"],
    desc: "Buzlu cam efekti ve yarı saydam ikonlarla modern iOS görünümü." },
  { id: "coffee", name: "Coffee House", category: "Minimal", price: 89, icons: 170, popular: 72, date: "2026-05-30",
    bg: "linear-gradient(160deg,#3e2723,#6d4c41 60%,#a1887f)", colors: ["#d7ccc8", "#bcaaa4", "#efebe9", "#8d6e63"],
    desc: "Kahve tonlarında sıcak ve samimi bir tema." },
  { id: "mega-bundle", name: "Mega Paket (Tümü)", category: "Paket", price: 499, oldPrice: 1338, icons: 2500, popular: 99, date: "2026-12-03",
    bg: "conic-gradient(from 200deg,#ff2bd6,#ffb347,#a7c957,#4fb3d9,#c8b6ff,#ff2bd6)", colors: ["#d4af37", "#ff2bd6", "#a0e7ff", "#a7c957"],
    desc: "Tüm tema paketleri tek seferde, gelecek güncellemeler dahil." }
];

// Paket içeriği (tüm ürünlerde ortak)
const INCLUDES = [
  "Yüksek çözünürlüklü PNG ikon seti",
  "Uyumlu 4K duvar kağıtları (kilit + ana ekran)",
  "Widget tasarımları (küçük, orta, büyük)",
  "Türkçe adım adım kurulum rehberi",
  "Ücretsiz güncellemeler ve destek"
];
