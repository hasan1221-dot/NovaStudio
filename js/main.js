/* ============================================
   NovaStudio — main.js
   Barcha interaktivlik sodda JavaScript bilan.

   Darslar bo'yicha:
   - 6.1: DOM, querySelector, addEventListener, classList
   - 6.2: fetch + async/await, try/catch
   - 8.3: dinamik kontent (massivdan HTML yasash)
   - 9.3: XSS dan himoya (esc funksiyasi, textContent), validatsiya
   ============================================ */

/* 1) XSS DAN HIMOYA (9.3 dars)
   Foydalanuvchi kiritgan matnni HTML ga chiqarishdan oldin
   maxsus belgilarni tozalaymiz — aks holda <script> kiritib
   saytga zarar yetkazish mumkin (XSS hujumi). */
function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* 2) HAMBURGER MENYU (6.1 dars)
   Mobil ekranlarda burger tugma bosilganda classList.toggle
   orqali menyuni ochamiz/yopamiz. */
const burger = document.querySelector('#burger');
const nav = document.querySelector('#siteNav');

if (burger && nav) {
  burger.addEventListener('click', () => {
    const ochilgan = nav.classList.toggle('open');
    burger.classList.toggle('open', ochilgan);
    burger.setAttribute('aria-expanded', ochilgan);
  });
}

/* 3) FOOTER YILI
   Har yili qo'lda o'zgartirmaslik uchun JS avtomatik yozadi. */
document.querySelectorAll('.js-year').forEach(el => {
  el.textContent = new Date().getFullYear();
});

/* 4) SCROLL REVEAL (5.3 + 6.1 darslar)
   Element ekranga ko'rinsa .show class qo'shamiz —
   CSS transition bilan yumshoq paydo bo'ladi.

   MUHIM (xavfsizlik): elementni yashiradigan .will-reveal
   classini JSning o'zi qo'shadi. Agar JS umuman ishlamasa,
   kontent baribir ko'rinib turadi — hech narsa yashirin qolmaydi. */
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        io.unobserve(entry.target); // bir marta ishlasa yetarli
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => {
    el.classList.add('will-reveal');
    io.observe(el);
  });
}
// IntersectionObserver bo'lmasa — hech narsa yashirilmaydi,
// elementlar darhol ko'rinadi (eski brauzerlar uchun ham xavfsiz).

/* 5) ISHLARNI CHIZISH (8.3 dars — dinamik kontent)
   data.js dagi WORKS massivi asosida kartochka HTML'i
   yasaladi (template literal) va grid ichiga qo'yiladi. */
function workCard(w) {
  return `
    <article class="work-card">
      <img src="${w.img}" alt="${esc(w.title)} loyihasining dizayni" loading="lazy">
      <div class="work-body">
        <span class="chip">${w.cat.toUpperCase()}</span>
        <h3>${esc(w.title)}</h3>
        <p>${esc(w.desc)}</p>
        <div class="tags">
          ${w.tags.map(t => `<span>${esc(t)}</span>`).join('')}
        </div>
      </div>
    </article>
  `;
}

// 5.1) Bosh sahifadagi "Featured Works" (faqat featured: true)
const featuredGrid = document.querySelector('#featuredGrid');
if (featuredGrid) {
  const featured = WORKS.filter(w => w.featured);
  featuredGrid.innerHTML = featured.map(workCard).join('');
}

// 5.2) Portfolio sahifasi — barcha ishlar + filtrlash
const worksGrid = document.querySelector('#worksGrid');
const worksCount = document.querySelector('#worksCount');

function renderWorks(cat) {
  const list = cat === 'all' ? WORKS : WORKS.filter(w => w.cat === cat);
  worksGrid.innerHTML = list.map(workCard).join('');
  worksCount.textContent = `${list.length} ta loyiha`;
}

if (worksGrid) {
  renderWorks('all');

  /* 6) FILTR TUGMALARI (6.1 dars — event delegation)
     Har tugmaga alohida listener yozmasdan, ota-elementga
     bitta listener qo'yamiz va dataset orqali kategoriya olamiz. */
  const filters = document.querySelector('#filters');

  filters.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    // Aktiv tugmani ko'rsatish
    filters.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.toggle('active', b === btn);
    });

    renderWorks(btn.dataset.cat);
  });
}

/* 7) XIZMATLARNI CHIZISH (Services) */
const servicesGrid = document.querySelector('#servicesGrid');
if (servicesGrid) {
  servicesGrid.innerHTML = SERVICES.map(s => `
    <div class="service-card">
      <div class="icon">${s.icon}</div>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.desc)}</p>
    </div>
  `).join('');
}

/* 8) KUNLIK MASLAHAT (6.2 dars — fetch + async/await)
   data/tips.json faylini serverdan o'qiydi.
   fetch faqat server (yoki internet) orqali ishlaydi —
   shuning uchun try/catch bilan xatoni ushlaymiz. */
const tipBtn = document.querySelector('#newTipBtn');
const tipText = document.querySelector('#tipText');

async function loadTip() {
  if (!tipText) return;

  try {
    const res = await fetch('data/tips.json');
    if (!res.ok) throw new Error('Javob OK emas: ' + res.status);

    const tips = await res.json();
    const tasodifiy = tips[Math.floor(Math.random() * tips.length)];

    // textContent — XSS dan himoya (9.3 dars)
    tipText.textContent = tasodifiy.text;
  } catch (err) {
    tipText.textContent = 'Maslahat yuklanmadi. Sahifani qaytadan ochib ko\'ring.';
  }
}

if (tipBtn) tipBtn.addEventListener('click', loadTip);
loadTip(); // sahifa ochilganda ham bitta ko'rsatamiz

/* 9) KONTAKT FORMASI (9.3 dars — validatsiya + XSS himoya)
   Formani submit qilganda sahifa yangilanmasligi uchun
   preventDefault() chaqiramiz va maydonlarni JS bilan tekshiramiz. */
const form = document.querySelector('#contactForm');
const successBox = document.querySelector('#successBox');
const savedNote = document.querySelector('#savedNote');

// Xato xabarini ko'rsatish / yashirish
function setErr(input, msg) {
  const field = input.closest('.field');
  field.classList.toggle('invalid', Boolean(msg));
  field.querySelector('.err').textContent = msg;
}

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const nameEl = form.querySelector('#fName');
    const emailEl = form.querySelector('#fEmail');
    const msgEl = form.querySelector('#fMessage');

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const message = msgEl.value.trim();

    let ok = true;

    // Validatsiya qoidalari (9.3 dars)
    if (name.length < 2) {
      setErr(nameEl, 'Ismingizni to\'liq kiriting (kamida 2 harf).');
      ok = false;
    } else setErr(nameEl, '');

    const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailFormat.test(email)) {
      setErr(emailEl, 'Email formati noto\'g\'ri. Masalan: ali@gmail.com');
      ok = false;
    } else setErr(emailEl, '');

    if (message.length < 10) {
      setErr(msgEl, 'Xabar juda qisqa. Kamida 10 belgi yozing.');
      ok = false;
    } else setErr(msgEl, '');

    if (!ok) return; // xato bo'lsa — keyingi qadam bajarilmaydi

    /* 10) LOCALSTORAGE GA SAQLASH (6.1 dars)
       Backend yo'q, shuning uchun xabar brauzer xotirasiga
       yoziladi. localStorage faqat shu brauzerda ishlaydi. */
    try {
      const key = 'nova_messages';
      const messages = JSON.parse(localStorage.getItem(key) || '[]');
      messages.push({
        name: name,
        email: email,
        subject: form.querySelector('#fSubject').value.trim(),
        message: message,
        date: new Date().toLocaleString('uz-UZ')
      });
      localStorage.setItem(key, JSON.stringify(messages));
    } catch (err) {
      console.error('localStorage xatosi:', err);
    }

    // Muvaffaqiyat xabari — esc() bilan XSS dan himoyalangan
    successBox.innerHTML = `
      Rahmat, <b>${esc(name)}</b>!
      Xabaringiz qabul qilindi va tez orada siz bilan bog'lanamiz.
    `;
    successBox.hidden = false;

    form.reset();
    showSavedNote();
  });
}

// Saqlangan xabarlar sonini ko'rsatish (localStorage o'qish)
function showSavedNote() {
  if (!savedNote) return;
  try {
    const messages = JSON.parse(localStorage.getItem('nova_messages') || '[]');
    savedNote.textContent = messages.length
      ? `Shu brauzerda saqlangan xabarlar: ${messages.length} ta.`
      : '';
  } catch (err) {
    savedNote.textContent = '';
  }
}

showSavedNote();
