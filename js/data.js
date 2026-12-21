/* ============================================
   NovaStudio — data.js
   8.3 dars: dinamik kontent — ma'lumotlar massivda
   saqlanadi va main.js yordamida sahifaga chiziladi.
   Yangi ish qo'shish uchun shunchaki massivga
   yangi obyekt qo'shing — sayt avtomatik yangilanadi.
   ============================================ */

// Portfolio ishlari ro'yxati (cat: 'web' | 'mobile' | 'brand')
const WORKS = [
  {
    id: 1,
    title: 'BankPay — Mobil Banking',
    cat: 'mobile',
    desc: 'To\'lovlar va transferlar uchun qulay banking ilovasi. Onboardingdan to card managementgacha to\'liq UX jarayoni o\'tkazildi.',
    tags: ['UX Research', 'UI Design', 'Figma'],
    img: 'https://img3.pixhost.to/images/8078/831525415_work1.jpg',
    featured: true
  },
  {
    id: 2,
    title: 'FoodGo — Oziq-ovqat yetkazish',
    cat: 'mobile',
    desc: '3 bosishda buyurtma beriladigan yetkazish ilovasi. User flow va prototip Figma\'da ishlandi, keyin HTML\'ga aylantirildi.',
    tags: ['User Flow', 'Wireframe', 'UI Design'],
    img: 'https://img3.pixhost.to/images/8078/831525423_work2.jpg',
    featured: false
  },
  {
    id: 3,
    title: 'Insight — Analitika Dashboard',
    cat: 'web',
    desc: 'Biznes ko\'rsatkichlarini bitta ekranda ko\'rsatuvchi dashboard. Grid tizimi va vizual ierarxiyaga alohida e\'tibor qaratildi.',
    tags: ['Dashboard', 'Grid System', 'Charts'],
    img: 'https://img3.pixhost.to/images/8078/831525435_work3.jpg',
    featured: true
  },
  {
    id: 4,
    title: 'Mode — Online Do\'kon',
    cat: 'web',
    desc: 'Moda do\'koni uchun responsiv internet-do\'kon dizayni. Mahsulot kartochkasi va checkout jarayoni qulaylashtirildi.',
    tags: ['E-commerce', 'Responsive', 'HTML/CSS'],
    img: 'https://img3.pixhost.to/images/8078/831525440_work4.jpg',
    featured: true
  },
  {
    id: 5,
    title: 'Lumen — Brend Identifikatsiyasi',
    cat: 'brand',
    desc: 'Yangi startap uchun to\'liq brend uslubi: logotip, rang palitrasi, tipografiya va brend qo\'llanmasi.',
    tags: ['Logotype', 'Brand Book', 'Colors'],
    img: 'https://img3.pixhost.to/images/8078/831525447_work5.jpg',
    featured: false
  },
  {
    id: 6,
    title: 'TripNow — Sayohat Ilovasi',
    cat: 'mobile',
    desc: 'Yo\'nalish tanlash va xarita asosida mehmonxona topish ilovasi. Empatiya xaritasi asosida persona yaratildi.',
    tags: ['Persona', 'Prototype', 'UI Kit'],
    img: 'https://img3.pixhost.to/images/8078/831525456_work6.jpg',
    featured: false
  }
];

// Xizmatlar (Services)
const SERVICES = [
  {
    icon: '🔍',
    title: 'UX Research',
    desc: 'Intervyu, so\'rovnoma va kuzatish orqali foydalanuvchi ehtiyojlarini aniqlayman.'
  },
  {
    icon: '🎨',
    title: 'UI Design',
    desc: 'Rang, tipografiya va grid tizimi asosida toza zamonaviy interfeys yasayman.'
  },
  {
    icon: '🧩',
    title: 'Prototiplash',
    desc: 'Figma\'da wireframe va interaktiv prototip qilib, g\'oyani koddan oldin sinab ko\'raman.'
  },
  {
    icon: '💻',
    title: 'Front-end Kod',
    desc: 'Semantik HTML, CSS va JavaScript bilan dizaynni ishlaydigan saytga aylantiraman.'
  }
];
