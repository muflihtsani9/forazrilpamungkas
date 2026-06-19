/**
 * BUCIN — Cinematic Love Experience
 * Core Configuration System
 */

const CONFIG = {
  version: '2.0.0',
  debug: false,

  // ─── TIMING ───────────────────────────────────────────────────────
  timing: {
    preloaderMin: 2800,
    fadeIn: 1200,
    sectionTransition: 800,
    hoverDelay: 60,
    scrollThrottle: 16,
  },

  // ─── EASING ───────────────────────────────────────────────────────
  easing: {
    cinematic:   'power4.inOut',
    soft:        'power2.out',
    elastic:     'elastic.out(1, 0.4)',
    bounce:      'back.out(1.7)',
    silk:        'expo.out',
    brutal:      'power4.out',
    romantic:    'sine.inOut',
  },

  // ─── PARTICLES ────────────────────────────────────────────────────
  particles: {
    desktop: { count: 180, speed: 0.28, size: [0.8, 2.4] },
    tablet:  { count: 90,  speed: 0.22, size: [0.6, 1.8] },
    mobile:  { count: 45,  speed: 0.16, size: [0.5, 1.4] },
  },

  // ─── THREE.JS ─────────────────────────────────────────────────────
  three: {
    fov: 75,
    near: 0.1,
    far: 1000,
    cameraZ: 5,
    orbs: {
      desktop: 12,
      mobile: 6,
    },
    mouseInfluence: 0.035,
    scrollInfluence: 0.001,
  },

  // ─── BREAKPOINTS ──────────────────────────────────────────────────
  breakpoints: {
    mobile: 640,
    tablet: 1024,
    desktop: 1440,
  },

  // ─── PERFORMANCE ──────────────────────────────────────────────────
  performance: {
    fpsTarget: 60,
    fpsLow: 30,
    adaptiveQuality: true,
    maxDegradationLevel: 3,
  },

  // ─── QUOTES ───────────────────────────────────────────────────────
  loadingQuotes: [
    "The Boy I Admire...",
    "The Boy I Pray For.",
    "The Boy I Call Home.",
    "The Boy Who Keeps Growing.",
    "The Boy I Still Choose.",
    "The Boy I Hope Returns.",
  ],

  // ─── LOVE STORY DATA ──────────────────────────────────────────────
  timeline: [
    {
      date: "The Boy I Admire",
      title: "Your Strength",
      quote: "Kamu mungkin tidak selalu merasa kuat. Tapi aku melihat seseorang yang tetap berdiri setelah banyak hal mencoba menjatuhkannya. Dan bagiku, itu adalah bentuk kekuatan yang paling indah.",
      icon: "✦",
    },
    {
      date: "The Boy I Pray For",
      title: "Your Heart",
      quote: "Aku suka bagaimana kamu selalu memikirkan orang lain. Bagaimana kamu ingin melihat orang-orang yang kamu sayangi bahagia. Hatimu selalu lebih besar daripada yang kamu tunjukkan.",
      icon: "◈",
    },
    {
      date: "The Boy I Call Home",
      title: "Your Love For Family",
      quote: "Aku selalu kagum melihat bagaimana kamu mencintai keluargamu. Terutama mamahmu. Cara kamu berusaha membuat beliau bangga membuatku sadar bahwa kamu adalah seseorang yang memiliki cinta yang begitu tulus.",
      icon: "◉",
    },
    {
      date: "The Boy Who Keeps Growing",
      title: "Your Warmth",
      quote: "Kehadiranmu selalu terasa hangat. Kamu membuat orang merasa nyaman. Kamu membuat orang merasa diterima. Dan tanpa sadar, kamu menjadi tempat pulang bagi banyak orang. Termasuk aku.",
      icon: "✧",
    },
    {
      date: "The Boy I Hope Returns",
      title: "Your Growth",
      quote: "Mungkin kamu tidak menyadarinya. Tapi aku melihat setiap langkah yang sudah kamu tempuh. Aku melihat semua usaha yang sudah kamu lakukan. Aku melihat seseorang yang terus belajar menjadi lebih baik. Dan aku bangga pada setiap prosesmu.",
      icon: "♡",
    },
    {
      date: "The Boy I Still Choose",
      title: "Simply You",
      quote: "Dari semua alasan yang bisa aku tuliskan. Dari semua hal yang bisa aku kagumi. Pada akhirnya, alasan terbesarku tetap sama. Aku mencintaimu karena kamu adalah Azril.",
      icon: "∞",
    },
  ],

  // ─── GALLERY CAPTIONS ─────────────────────────────────────────────
  gallery: [
    { img: '', caption: "Aku tidak pernah tahu bahwa seseorang yang awalnya hanya bagian kecil dari hariku, perlahan akan menjadi seseorang yang begitu berarti.", tag: "The Beginning"   },
    { img: '', caption: "Terima kasih karena pernah menjadi tempat yang membuatku merasa aman.",     tag: "The Comfort"  },
    { img: '', caption: "Di antara semua hal yang terjadi, salah satu hal yang paling aku syukuri adalah pernah tertawa bersamamu.",     tag: "The Laughter"   },
    { img: '', caption: "Mungkin aku tidak bisa mengulang waktu. Tapi aku masih menyimpan harapan.",          tag: "The Hope"},
    { img: '', caption: "Aku berharap kita terus bertumbuh. Menjadi pribadi yang lebih baik.",             tag: "The Growth"    },
    { img: '', caption: "Karena dari semua tempat yang pernah aku temui, kamu selalu terasa seperti rumah.",    tag: "The Home"},
  ],
};

// Freeze to prevent accidental mutations
Object.freeze(CONFIG);
Object.freeze(CONFIG.timing);
Object.freeze(CONFIG.easing);
Object.freeze(CONFIG.particles);
Object.freeze(CONFIG.three);
Object.freeze(CONFIG.breakpoints);
Object.freeze(CONFIG.performance);

window.CONFIG = CONFIG;
