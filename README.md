# NovaStudio — UI/UX Portfolio Sayti

Sodda HTML + CSS + JavaScript bilan yasalgan, **Netlify'ga tayyor** statik portfolio sayt. Hech qanday framework ishlatilmagan — faqat o'rganilgan darslar texnikalari.

## Papka strukturasi

```
novastudio/
├── index.html        → Bosh sahifa (hero, ishlar, xizmatlar, maslahat, CTA)
├── about.html        → Men haqimda (ko'nikmalar, UX jarayoni)
├── portfolio.html    → Ishlar galereyasi (JS filtr bilan)
├── contact.html      → Aloqa (forma validatsiyasi + FAQ)
├── css/
│   └── style.css     → Barcha stillar (o'zgaruvchilar, grid, media queries)
├── js/
│   ├── data.js       → Ma'lumotlar (ishlar, xizmatlar ro'yxati)
│   └── main.js       → Barcha interaktivlik (vanilla JS)
├── data/
│   └── tips.json     → «Kunlik maslahat» uchun ma'lumot (fetch bilan o'qiladi)
├── favicon.svg       → Sayt belgisi
├── netlify.toml      → Netlify sozlamasi (build shart emas)
└── README.md         → Shu fayl
```

> **Rasmlar haqida**: 8 ta rasm (hero, about, 6 ta ish) tashqi image-CDN
> (pixhost.to) da joylashgan va havolalar to'g'ridan-to'g'ri kodga yozilgan.
> Shu sababli repoda `images/` papkasi yo'q — sayt baribir to'liq ishlaydi.
> O'z rasmlaringizni ishlatish uchun quyidagi «Rasmlar» qatoriga qarang.

## Netlify'ga joylash — 2 usul

### 1-usul: Netlify Drop (eng oson, Git kerak emas)

1. Brauzerda **https://app.netlify.com/drop** oching (bepul akkaunt kerak).
2. `novastudio` papkasini yoki shu papkaning **ZIP faylini** tashlang (drag & drop).
3. 10 soniyada sayt tayyor! Netlify sizga `https://tassodifiy-nom.netlify.app` ko'rinishida havola beradi.
4. Havolani o'zgartirish: Site settings → Site details → **Change site name**.

### 2-usul: GitHub orqali (keyingi o'zgarishlar avtomatik chiqadi)

1. GitHub'da yangi repo oching va shu papkadagi barcha fayllarni yuklang.
2. Netlify'da **Add new site → Import an existing project → GitHub**.
3. Reponi tanlang. Build command — bo'sh, Publish directory — `.` qoldiring.
4. Deploy tugmasini bosing. Har `git push` qilganda sayt avtomatik yangilanadi.

## Kompyuterda tekshirish (Netlify'dan oldin)

`fetch` faqat server orqali ishlaydi (faylni ikki marta bosib ochilganda brauzer bloklaydi), shuning uchun oddiy server ishga tushiring:

```bash
# 1-usul: Python bilan
cd novastudio
python -m http.server 8000
# Brauzerda oching: http://localhost:8000

# 2-usul: VS Code ishlatilsa
# index.html ustida o'ng tugma → "Open with Live Server"
```

## Saytni o'ziga moslashtirish

| Nima o'zgaradi | Qayerda |
|---|---|
| Ism va tanishtiruv matni | `about.html` (About bo'limi) |
| Brend nomi | Har sahifa headeri + footeri, `favicon.svg` |
| Telefon, email, manzil | `contact.html` + har sahifa footeri |
| Ishlar ro'yxati | `js/data.js` ichidagi `WORKS` massivi |
| Xizmatlar | `js/data.js` ichidagi `SERVICES` massivi |
| Ko'nikmalar foizi | `about.html` (skills bo'limi, `--w` qiymati) |
| Rasmlar | `index.html`, `about.html` va `js/data.js` ichidagi `img3.pixhost.to` havolalari (o'z rasmingiz URL'iga almashtirasiz) |

**Yangi ish qo'shish**: `js/data.js` dagi `WORKS` massiviga yangi obyekt nusxa ko'chirib qo'shing — sayt avtomatik chizib oladi.

## Qaysi dars qayerda ishlatilgan (qo'riqlash uchun)

| Dars mavzusi | Loyihadagi joyi |
|---|---|
| 5.1 Semantik HTML va accessibility | `header/nav/main/section/footer` teglari, `aria-label`, `alt`, skip-link, `:focus-visible` |
| 5.2 Media queries (responsiv) | `style.css` oxirida `@media (max-width: 960px)` va `640px` |
| 5.3 CSS animatsiya | Suzuvchi kartochkalar (`@keyframes float`), `transition`, scroll reveal |
| 5.4 / 6.1 JS interaktivlik + DOM | Hamburger menyu, filtr, `querySelector`, `addEventListener`, `classList`, `dataset` |
| 6.1 localStorage | Kontakt formadagi xabarlar saqlanadi (`nova_messages` kalit) |
| 6.2 fetch + async/await | «Daily Tip» bo'limi `data/tips.json` faylini o'qiydi, `try/catch` bilan |
| 6.3 Komponent yondashuvi | Bitta `workCard()` funksiyasi 7 ta kartochka uchun qayta ishlatiladi |
| 8.3 Dinamik kontent | Ishlar va xizmatlar massivdan `innerHTML` orqali chiziladi |
| 9.1 Optimallashtirish | Rasmlarda `loading="lazy"`, bitta CSS, bitta JS fayl |
| 9.2 Accessibility testlari | Lighthouse/WAVE bilan tekshirish uchun aria, alt, label, kontrast tayyor |
| 9.3 XSS, CSRF, validatsiya | `esc()` funksiyasi, `textContent` ishlatilishi, forma validatsiyasi (regex email) |
| 1–4 boblar (UX/UI nazariyasi) | UX jarayon timeline'i, rang 60-30-10, grid tizimi, vizual ierarxiya |

## Xavfsizlik izohi (9.3 dars)

- Foydalanuvchi kiritgan matn **hech qachon to'g'ridan-to'g'ri `innerHTML` ga qo'yilmaydi** — avval `esc()` funksiyasidan o'tadi yoki `textContent` ishlatiladi. Bu XSS (Cross-Site Scripting) hujumidan himoya qiladi.
- Forma `novalidate` + JS validatsiya bilan ishlaydi: ism (min 2 harf), email (regex), xabar (min 10 belgi).
- Xabarlar faqat **shu brauzerning `localStorage` xotirasida** saqlanadi — bu demo uchun. Haqiqiy pochtaga yuborish uchun Netlify Forms (`data-netlify="true"`) yoki backend kerak bo'ladi.
