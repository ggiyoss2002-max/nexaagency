/* =========================================================
   НАСТРОЙКИ — впишите свои контакты здесь (одно место на весь сайт)
   ========================================================= */
const CONTACTS = {
  telegram: "GiyasovGiyas",            // Telegram без @ — сюда приходят заявки на русском и узбекском
  email: "ggiyoss2002@gmail.com",       // почта — сюда сами приходят заявки с английской версии (через FormSubmit)
  phone: "+998936543000",               // телефон (кнопка «позвонить» в контактах)
  instagram: "nexa_uzbekistan",         // Instagram без @
};

/* Категории портфолио: имя папки в Assets → как показывать на сайте.
   Новая папка появится на сайте сама, с названием как у папки. */
const CATEGORIES = [
  { folder: "Креативы",           id: "creatives", title: "Креативы",           note: "Посты и рекламные баннеры",             type: "post",  icon: "ads" },
  { folder: "ИИ ролики",          id: "ai-video",  title: "ИИ-ролики",          note: "Видео, созданные нейросетями",          type: "video", icon: "video" },
  { folder: "ИИ Фотосессии",      id: "ai-photo",  title: "ИИ-фотосессии",      note: "Предметная и фуд-съёмка без фотографа",   type: "photo", icon: "photo" },
  { folder: "Баннеры для сайтов", id: "web",       title: "Баннеры для сайтов", note: "Слайдеры и промо для сайтов и приложений", type: "wide",  icon: "banner" },
  { folder: "YouTube превью",     id: "youtube",   title: "YouTube-превью",     note: "Обложки, на которые кликают",            type: "wide",  icon: "youtube" },
  { folder: "Моушн Ролики",       id: "motion",    title: "Моушн-ролики",       note: "Анимация, Reels и рекламные видео",      type: "video", icon: "motion" },
  { folder: "Брендинг",          id: "branding",  title: "Брендинг",           note: "Логотипы и фирменный стиль",              type: "logo",  icon: "branding" },
  { folder: "Печатная Продукция", id: "print",     title: "Печатная продукция", note: "Упаковка, листовки, наружная реклама", icon: "print" },
];
/* 3D-карусель на первом экране: какие работы в ней и в каком порядке.
   file — путь к работе (как в works.js), title — подпись на карточке (можно не писать),
   cat — id ленты из CATEGORIES: по ней подпись-плашка и куда ведёт клик по центральной карточке.
   Работа, которой больше нет на сайте, пропускается сама. Ролик играет только у центральной. */
const CAROUSEL = [
  { file: "Assets/ИИ ролики/Compressed/00 Kia Sportage GTA.mp4", title: "Kia Sportage", cat: "ai-video" },
  { file: "Assets/Креативы/Product creative 1.jpg", title: "Cheers", cat: "creatives" },
  { file: "Assets/ИИ ролики/Compressed/newww.mp4", title: "Hochland", cat: "ai-video" },
  { file: "Assets/ИИ ролики/Compressed/hf_20260930_200625_bf77a3c0-aadb-48ab-8ee8-55b71e86103d.mp4", cat: "ai-video" },
  { file: "Assets/ИИ ролики/Compressed/01 Kia New Year.mp4", title: "Kia New Year", cat: "ai-video" },
  { file: "Assets/ИИ ролики/Compressed/111.mp4", cat: "ai-video" },
  { file: "Assets/ИИ ролики/Compressed/5555.mp4", cat: "ai-video" },
  { file: "Assets/ИИ Фотосессии/Compressed/magnific__using-img1-as-the-exact-dish-reshoot-this-country-__48878.png.webp", cat: "ai-photo" },
  { file: "Assets/Креативы/Compressed/3.png.webp", title: "BYD", cat: "creatives" },
  { file: "Assets/ИИ ролики/Compressed/IMG_6841.mp4", cat: "ai-video" },
  { file: "Assets/ИИ ролики/Compressed/IMG_4317.mp4", cat: "ai-video" },
];
const CAROUSEL_INTERVAL = 5000;             // автопрокрутка, мс
const CLIENTS_FOLDER = "Клиенты";          // логотипы клиентов → бегущая строка

/* Анимация первого экрана: видео из папки Assets/Главный экран, нарезанное на кадры (Frames) */
const HERO_FOLDER = "Главный экран";
const LOGO_FOLDER = "logo of the company";   // исходник логотипа NEXA — не показывается в портфолио (на сайте — brand/nexa-logo.png)
const RAIL_SPEED = 38;                     // скорость лент, px в секунду

/* ---------- Ссылки на контакты ---------- */
const LINKS = {
  telegram: `https://t.me/${CONTACTS.telegram}`,
  email: `mailto:${CONTACTS.email}`,
  phone: `tel:${CONTACTS.phone.replace(/[^\d+]/g, "")}`,
  instagram: `https://www.instagram.com/${CONTACTS.instagram}/`,
};
document.querySelectorAll("[data-link]").forEach((a) => {
  const href = LINKS[a.dataset.link];
  if (href) a.href = href;
});
// видимый текст телефона и почты берётся из CONTACTS выше: +998936543000 → +998 93 654 30 00
const prettyPhone = (p) => p.replace(/^\+?(998)(\d{2})(\d{3})(\d{2})(\d{2})$/, "+$1 $2 $3 $4 $5");
document.querySelectorAll("[data-contact]").forEach((el) => {
  const v = CONTACTS[el.dataset.contact];
  if (v) el.textContent = el.dataset.contact === "phone" ? prettyPhone(v) : v;
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const norm = (s) => s.toLowerCase().replace(/[\s_-]+/g, " ").trim();
const VIDEO_EXT = /\.(mp4|webm|mov|m4v)$/i;
const MONO_EXT = /\.(png|svg|webp|avif|gif)$/i;   // логотипы с прозрачным фоном
const toUrl = (p) => p.split("/").map(encodeURIComponent).join("/");
const prettyName = (p) => p.split("/").pop().replace(/\.[^.]+$/, "").replace(/^\d+[\s._-]*/, "").replace(/[_-]+/g, " ").trim();

/* Матовые 3D-иконки лент: своя картинка для каждой палитры — icons/clay/<палитра>/<имя>.png.
   При смене палитры скрипт подставляет нужную (см. setClayIcons). */
const currentTheme = () => document.documentElement.getAttribute("data-theme") || "lynx";
const iconClay = (name, cls = "") =>
  `<span class="icon-clay ${cls}" aria-hidden="true"><img data-icon="${name}" src="icons/clay/${currentTheme()}/${name}.png" alt="" onerror="this.parentNode.hidden=true"></span>`;
function setClayIcons(theme) {
  document.querySelectorAll(".icon-clay img[data-icon]").forEach((img) => {
    img.src = `icons/clay/${theme}/${img.dataset.icon}.png`;
  });
}

/* ---------- Header: фон при скролле ---------- */
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- Мобильное меню ---------- */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const setMenu = (open) => {
  nav.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", t(open ? "menu.close" : "menu.open"));
};
burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

/* ---------- Активный пункт меню ---------- */
const navLinks = [...document.querySelectorAll('.nav a[href^="#"]:not(.btn)')];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((s) => spy.observe(s));

/* =========================================================
   ПОРТФОЛИО
   ========================================================= */
const groups = (window.WORKS || []).filter((g) => g.files && g.files.length);
const findGroup = (folder) => groups.find((g) => norm(g.folder) === norm(folder));

/* Примеры-заглушки — показываются, пока папки Assets пустые */
const PLACEHOLDERS = [
  { cls: "ph--burger",   ar: "1/1",  brand: "GRILL HOUSE", title: "2+1",                  sub: "на все бургеры по будням" },
  { cls: "ph--fashion",  ar: "16/9", brand: "MAISON",      title: "Осень<br>в новом свете", sub: "Новая коллекция", wide: true },
  { cls: "ph--delivery", ar: "9/16", brand: "FASTBOX",     title: "30<br>минут",           sub: "или доставка бесплатно" },
  { cls: "ph--reels",    ar: "9/16", brand: "REELS · 0:24", title: "Продукт<br>в 3D",      sub: "анимация без съёмки", play: true },
  { cls: "ph--coffee",   ar: "4/5",  brand: "ROAST&CO",    title: "Утро<br>начинается<br>здесь", sub: "новый сезонный раф" },
  { cls: "ph--avatar",   ar: "4/5",  brand: "AI HOST",     title: "Цифровой<br>ведущий",   sub: "5 видео в неделю без камеры" },
  { cls: "ph--estate",   ar: "16/9", brand: "SKYLINE",     title: "Дом с видом<br>на город", sub: "Рассрочка 0%", wide: true },
  { cls: "ph--auto",     ar: "1/1",  brand: "MOTORS",      title: "Тест-<br>драйв",        sub: "запишитесь за 1 минуту" },
  { cls: "ph--beauty",   ar: "4/5",  brand: "GLOW LAB",    title: "Уход<br>24/7",          sub: "сыворотка нового поколения" },
  { cls: "ph--sale",     ar: "9/16", brand: "MEGA SALE",   title: "−30%",                  sub: "только 3 дня" },
];

/* Список лент: известные категории по порядку, затем любые новые папки */
const railDefs = [];
CATEGORIES.forEach((c) => {
  const g = findGroup(c.folder);
  if (g) railDefs.push({ ...c, files: g.files });
});
groups.forEach((g) => {
  const known = CATEGORIES.some((c) => norm(c.folder) === norm(g.folder)) || [CLIENTS_FOLDER, HERO_FOLDER, LOGO_FOLDER].some((n) => norm(g.folder) === norm(n));
  if (!known) railDefs.push({ folder: g.folder, id: `cat-${railDefs.length}`, title: g.folder, note: "", files: g.files });
});

/* видео грузятся и играют только когда карточка видна — даже внутри длинной ленты.
   Одновременно играют не больше MAX_PLAYING роликов, ближайших к центру экрана: остальные стоят на кадре.
   На телефоне берётся лёгкая копия <имя>.m.mp4 (её делает update-works.bat); если её нет — обычная. */
const MAX_PLAYING = 3;
const PHONE = window.matchMedia("(max-width: 820px)").matches;
const visibleVideos = new Set();
function loadVideo(v) {
  if (v.getAttribute("src") || !v.dataset.src) return;
  const full = v.dataset.src;
  if (PHONE && /\.mp4$/i.test(full)) {
    v.addEventListener("error", () => { if (v.getAttribute("src") !== full) { v.src = full; v.play().catch(() => {}); } }, { once: true });
    v.src = full.replace(/\.mp4$/i, ".m.mp4");
  } else v.src = full;
}
function updatePlaying() {
  const cx = innerWidth / 2, cy = innerHeight / 2;
  const ranked = [...visibleVideos].map((v) => {
    const r = v.getBoundingClientRect();
    return { v, d: Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy) };
  }).sort((a, b) => a.d - b.d);
  ranked.forEach(({ v }, k) => {
    if (k < MAX_PLAYING) { loadVideo(v); if (v.paused) v.play().catch(() => {}); }
    else if (!v.paused) v.pause();
  });
}
const videoIO = new IntersectionObserver((entries) => {
  entries.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting) visibleVideos.add(v);
    else { visibleVideos.delete(v); if (!v.paused) v.pause(); }
  });
  updatePlaying();
}, { threshold: 0.6 });   // играют только видео, которые почти целиком на экране — меньше нагрузка

/* состояние бегущих лент */
const rails = [];
let scrollBoost = 0;
let lastScrollY = window.scrollY;

const railsRoot = document.getElementById("rails");
const railNav = document.getElementById("railNav");

const plural = (n) => {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "работа";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "работы";
  return "работ";
};

// Формат карточек по типу ленты: post — пост 4:5, logo — горизонтальный 5:4
const FIXED_AR = { post: "4 / 5", logo: "5 / 4" };

// Карточка только показывает работу: по ней нельзя кликнуть и открыть крупно
function makeCard(file, type) {
  const isVideo = VIDEO_EXT.test(file);
  const card = document.createElement("div");
  card.className = "card is-loading";
  // в лентах креативов и брендинга все карточки одного формата: лишнее обрезается по краям
  const fixedAr = !isVideo && FIXED_AR[type];
  card.style.setProperty("--ar", fixedAr || (isVideo ? "9 / 16" : type === "wide" ? "16 / 9" : "4 / 5"));

  if (isVideo) {
    const v = document.createElement("video");
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
    v.dataset.src = toUrl(file);
    v.poster = toUrl(file.replace(/\.[^.]+$/, ".poster.jpg"));   // обложка из Compressed
    card.classList.remove("is-loading");
    v.addEventListener("loadedmetadata", () => {
      if (v.videoWidth) card.style.setProperty("--ar", `${v.videoWidth} / ${v.videoHeight}`);
      card.classList.remove("is-loading");
    });
    card.append(v);
  } else {
    const img = new Image();
    img.decoding = "async"; img.draggable = false;   // без lazy: лента сама привозит карточки в кадр
    img.alt = prettyName(file);
    img.addEventListener("load", () => {
      if (img.naturalWidth && !fixedAr) card.style.setProperty("--ar", `${img.naturalWidth} / ${img.naturalHeight}`);
      card.classList.remove("is-loading");
    });
    img.addEventListener("error", () => card.remove());
    img.src = toUrl(file);
    card.append(img);
  }
  return card;
}

function makePlaceholderCard(p) {
  const card = document.createElement("div");
  card.className = "card" + (p.wide ? " card--wide" : "");
  card.style.setProperty("--ar", p.ar.replace("/", " / "));
  card.innerHTML = `<div class="ph ${p.cls}"><span class="ph__brand">${p.brand}</span><strong class="ph__title">${p.title}</strong><span class="ph__sub">${p.sub}</span><i class="ph__obj"></i>${p.play ? '<span class="play" aria-hidden="true"></span>' : ""}</div>`;
  return card;
}

// атрибут перевода — только если такой ключ есть в i18n.js (у новых папок его нет, остаётся имя папки)
const i18nKey = (key) => (hasT(key) ? ` data-i18n="${key}"` : "");

function buildRail(def, i) {
  const block = document.createElement("div");
  block.className = "rail-block";
  block.id = def.id;
  block.innerHTML = `
    <div class="container rail-block__head">
      <h3 class="rail-block__title">${def.icon ? iconClay(def.icon, "icon-clay--rail") : ""}<span${i18nKey(`cat.${def.id}.title`)}>${def.title}</span></h3>
      <p class="rail-block__note">${def.note ? `<span${i18nKey(`cat.${def.id}.note`)}>${def.note}</span> · ` : ""}<span data-i18n="rail.drag">тяните ← →</span></p>
    </div>`;
  const rail = document.createElement("div");
  rail.className = "rail" + (def.type ? ` rail--${def.type}` : "");
  rail.dataset.dir = i % 2 ? "1" : "-1";   // соседние ленты едут в разные стороны
  const track = document.createElement("div");
  track.className = "rail__track";
  const set = document.createElement("div");
  set.className = "rail__set";

  if (def.files) {
    def.files.forEach((f) => set.append(makeCard(f, def.type)));
  } else {
    PLACEHOLDERS.forEach((p) => set.append(makePlaceholderCard(p)));
  }
  track.append(set);
  rail.append(track);
  block.append(rail);
  railsRoot.append(block);

  // ссылка-чип над лентами
  const chip = document.createElement("a");
  chip.className = "tab"; chip.href = `#${def.id}`; chip.textContent = def.title;
  if (hasT(`cat.${def.id}.title`)) chip.dataset.i18n = `cat.${def.id}.title`;
  railNav.append(chip);

  initRail(rail, track, set);
}

if (railDefs.length) {
  railDefs.forEach(buildRail);
} else {
  buildRail({ id: "examples", title: "Примеры", note: "Скоро здесь будут новые работы" }, 0);
  railNav.hidden = true;
  if (/^(localhost|127\.0\.0\.1|)$/.test(location.hostname)) document.getElementById("worksHint").hidden = false;
}

/* ---------- Бесконечная лента: авто-движение, перетаскивание, ускорение от скролла ---------- */
window.addEventListener("scroll", () => {
  const dy = window.scrollY - lastScrollY;
  lastScrollY = window.scrollY;
  scrollBoost = Math.max(-600, Math.min(600, scrollBoost + dy * 4));
}, { passive: true });

function initRail(rail, track, set) {
  const state = { rail, track, set, x: 0, setW: 0, dir: Number(rail.dataset.dir), visible: false, hover: false, drag: null };

  // клонируем набор, чтобы лента была бесконечной
  const fill = () => {
    state.setW = set.offsetWidth;
    if (!state.setW) return;
    const need = Math.ceil((rail.offsetWidth * 2) / state.setW) + 1;
    while (track.children.length < need) {
      const clone = set.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll("button, a").forEach((el) => el.setAttribute("tabindex", "-1"));
      clone.querySelectorAll("video").forEach((v) => { v.muted = true; videoIO.observe(v); });
      track.append(clone);
    }
    // ширина клонов следует за оригиналом после загрузки картинок
    [...track.children].slice(1).forEach((c) => {
      [...c.children].forEach((card, k) => {
        const src = set.children[k];
        if (src) card.style.cssText = src.style.cssText;
        if (src && !src.classList.contains("is-loading")) card.classList.remove("is-loading");
      });
    });
  };
  state.fill = fill;
  set.addEventListener("load", fill, true);
  set.addEventListener("loadedmetadata", fill, true);
  new ResizeObserver(fill).observe(set);

  // лента двигается, только когда видна на экране
  new IntersectionObserver(([e]) => { state.visible = e.isIntersecting; }, { rootMargin: "200px 0px" }).observe(rail);
  set.querySelectorAll("video").forEach((v) => videoIO.observe(v));

  rail.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") state.hover = true; });
  rail.addEventListener("pointerleave", () => { state.hover = false; });

  // перетаскивание мышью и пальцем
  rail.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    state.drag = { startX: e.clientX, lastX: e.clientX, moved: 0, id: e.pointerId, v: 0, t: performance.now() };
  });
  rail.addEventListener("pointermove", (e) => {
    const d = state.drag;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.lastX;
    d.moved += Math.abs(dx);
    if (d.moved > 6 && !rail.classList.contains("is-dragging")) {
      rail.classList.add("is-dragging");
      try { rail.setPointerCapture(e.pointerId); } catch {}
    }
    const now = performance.now();
    d.v = dx / Math.max(1, now - d.t) * 1000;
    d.t = now;
    d.lastX = e.clientX;
    state.x += dx;
  });
  const endDrag = (e) => {
    const d = state.drag;
    if (!d || d.id !== e.pointerId) return;
    if (d.moved > 6) state.fling = d.v;         // инерция после броска
    rail.classList.remove("is-dragging");
    state.drag = null;
  };
  rail.addEventListener("pointerup", endDrag);
  rail.addEventListener("pointercancel", endDrag);

  rails.push(state);
  fill();
}

let lastT = performance.now();
function tick(t) {
  const dt = Math.min(0.1, (t - lastT) / 1000);
  lastT = t;
  scrollBoost *= Math.pow(0.04, dt);              // плавное затухание ускорения от скролла
  rails.forEach((s) => {
    if (!s.setW) return;
    if (!s.drag) {
      const auto = reduceMotion ? 0 : (s.hover ? RAIL_SPEED * 0.15 : RAIL_SPEED);
      s.x += s.dir * (auto + Math.abs(scrollBoost)) * dt;
      if (s.fling) { s.x += s.fling * dt; s.fling *= Math.pow(0.02, dt); if (Math.abs(s.fling) < 5) s.fling = 0; }
    }
    // зацикливание
    while (s.x <= -s.setW) s.x += s.setW;
    while (s.x > 0) s.x -= s.setW;
    if (s.visible || s.drag) s.track.style.transform = `translate3d(${s.x}px,0,0)`;
  });
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

/* ---------- Логотипы клиентов: бегущая лента, как в портфолио ---------- */
// Логотипы приходят разные: чёрные на белом, цветные, на прозрачном фоне.
// Скрипт убирает фон, перекрашивает знак в один цвет и обрезает пустые поля,
// чтобы в ленте все логотипы были одинаковыми силуэтами.
const LOGO_COLOR = [255, 255, 255];   // цвет силуэта; яркость задаёт opacity в styles.css

function logoSilhouette(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onerror = reject;
    img.onload = () => {
      try {
        const k = Math.min(1, 600 / Math.max(img.naturalWidth, img.naturalHeight));
        const W = Math.max(1, Math.round(img.naturalWidth * k));
        const H = Math.max(1, Math.round(img.naturalHeight * k));
        const c = document.createElement("canvas");
        c.width = W; c.height = H;
        const ctx = c.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, W, H);
        const px = ctx.getImageData(0, 0, W, H), d = px.data;
        const lum = (i) => 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];

        // фон определяем по пикселям на краю картинки
        const edge = [];
        for (let x = 0; x < W; x++) edge.push(x * 4, ((H - 1) * W + x) * 4);
        for (let y = 0; y < H; y++) edge.push(y * W * 4, (y * W + W - 1) * 4);
        const transparentBg = edge.filter((i) => d[i + 3] < 16).length / edge.length > 0.3;
        const solid = edge.filter((i) => d[i + 3] >= 16).map(lum).sort((a, b) => a - b);
        const bg = solid.length ? solid[solid.length >> 1] : 255;

        let x0 = W, y0 = H, x1 = -1, y1 = -1;
        for (let y = 0; y < H; y++) {
          for (let x = 0; x < W; x++) {
            const i = (y * W + x) * 4;
            let a = d[i + 3] / 255;
            // на сплошном фоне знак — всё, что заметно отличается от фона по яркости
            if (!transparentBg) a *= Math.min(1, Math.max(0, (Math.abs(lum(i) - bg) - 40) / 30));
            d[i] = LOGO_COLOR[0]; d[i + 1] = LOGO_COLOR[1]; d[i + 2] = LOGO_COLOR[2];
            d[i + 3] = Math.round(a * 255);
            if (a > 0.1) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
          }
        }
        if (x1 < 0) throw new Error("empty logo");
        ctx.putImageData(px, 0, 0);
        const w = x1 - x0 + 1, h = y1 - y0 + 1, pad = 2;
        const out = document.createElement("canvas");
        out.width = w + pad * 2; out.height = h + pad * 2;
        out.getContext("2d").drawImage(c, x0, y0, w, h, pad, pad, w, h);
        resolve({ url: out.toDataURL("image/png"), ar: out.width / out.height });
      } catch (e) { reject(e); }
    };
    img.src = src;
  });
}

// применяем результат к логотипу и всем его копиям в бесконечной ленте.
// Логотипы белые на прозрачном фоне; приглушённый серый тон задаёт opacity в styles.css (.client-logo).
function applyLogo(src, url, ar, raw) {
  // выравниваем «визуальный вес»: широкие логотипы ниже, квадратные выше
  const h = Math.round(Math.max(30, Math.min(64, Math.sqrt((150 * 60) / (ar || 1)))));
  document.querySelectorAll(".client-logo").forEach((el) => {
    if (el.dataset.src !== src) return;
    el.src = url;
    el.style.setProperty("--lh", h);
    el.classList.add("is-ready");
    el.classList.toggle("is-raw", !!raw);
  });
}

const clients = findGroup(CLIENTS_FOLDER);
if (clients) {
  const marquee = document.getElementById("marquee");
  marquee.setAttribute("aria-label", t("marquee.clients"));
  marquee.dataset.i18nAttr = "aria-label:marquee.clients";
  marquee.classList.add("marquee--clients");
  const rail = document.createElement("div");
  rail.className = "rail rail--clients";
  rail.dataset.dir = "-1";
  const track = document.createElement("div");
  track.className = "rail__track";
  const set = document.createElement("div");
  set.className = "rail__set";
  clients.files.filter((f) => !VIDEO_EXT.test(f)).forEach((f) => {
    const item = document.createElement("div");
    item.className = "client";
    const logo = new Image();
    logo.className = "client-logo";
    logo.alt = "";
    logo.draggable = false;
    const src = toUrl(f);
    logo.dataset.src = src;
    if (/\/compressed\//i.test(f)) {
      // готовый белый логотип без фона (его делает update-works.bat)
      const probe = new Image();
      probe.onload = () => applyLogo(src, src, probe.naturalWidth / probe.naturalHeight);
      probe.src = src;
    } else {
      // логотип ещё не обработан — убираем фон прямо в браузере
      const probe = new Image();
      logoSilhouette(src)
        .then(({ url, ar }) => applyLogo(src, url, ar))
        .catch(() => { probe.onload = () => applyLogo(src, src, probe.naturalWidth / probe.naturalHeight, true); probe.src = src; });
    }
    item.append(logo);
    set.append(item);
  });
  track.append(set);
  rail.append(track);
  marquee.replaceChildren(rail);
  initRail(rail, track, set);
}

/* ---------- Появление блоков ---------- */
const revealer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-in");
      revealer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => {
  const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
  el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 5) * 70}ms`;
  revealer.observe(el);
});

/* ---------- Подсветка карточек услуг за курсором ---------- */
document.querySelectorAll(".service").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

/* ---------- Форма заявки ---------- */
const toastEl = document.getElementById("toast");
let toastTimer;
const toast = (msg) => {
  toastEl.textContent = msg;
  toastEl.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 5000);
};

const form = document.getElementById("leadForm");
const success = document.getElementById("formSuccess");

const validateField = (input) => {
  const ok = input.value.trim().length > 1;
  const field = input.closest(".field");
  const err = document.getElementById(`${input.id}-err`);
  field.classList.toggle("has-error", !ok);
  input.setAttribute("aria-invalid", String(!ok));
  if (err) {
    err.hidden = ok;
    if (!ok) input.setAttribute("aria-describedby", err.id);
  }
  return ok;
};
form.querySelectorAll("[required]").forEach((input) => {
  input.addEventListener("blur", () => { if (input.value) validateField(input); });
  input.addEventListener("input", () => {
    if (input.closest(".field").classList.contains("has-error")) validateField(input);
  });
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const required = [...form.querySelectorAll("[required]")];
  const results = required.map(validateField);
  if (results.includes(false)) {
    required[results.indexOf(false)].focus();
    return;
  }

  const d = new FormData(form);
  const text = [
    t("lead.hello"),
    `${t("lead.name")}: ${d.get("name").trim()}`,
    `${t("lead.contact")}: ${d.get("contact").trim()}`,
  ].filter(Boolean).join("\n");

  const name = d.get("name").trim();
  const contact = d.get("contact").trim();
  const showResult = (msg, extra) => {
    success.hidden = false;
    success.style.whiteSpace = "pre-line";
    success.textContent = msg;
    if (extra) success.append(extra);
  };

  if (LANG === "en") {
    // английская версия: заявка сама уходит вам на почту (сервис FormSubmit), посетителю ничего открывать не нужно
    const btn = form.querySelector('[type="submit"]');
    const label = btn.querySelector("[data-i18n]");
    const subject = `${t("lead.subject")}: ${name}`;
    btn.disabled = true;
    label.textContent = t("form.sending");
    let sent = false;
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACTS.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ Name: name, Contact: contact, _subject: subject, _template: "table", _captcha: "false" }),
      });
      const data = await res.json().catch(() => ({}));
      sent = res.ok && String(data.success) === "true";
      if (!sent) console.warn("FormSubmit:", data.message || res.status);
    } catch (err) { console.warn("FormSubmit:", err); }
    btn.disabled = false;
    label.textContent = t("form.submit");

    if (sent) {
      form.reset();
      showResult(t("lead.sent"));
      toast(t("toast.sent"));
    } else {
      // не получилось — даём кнопку, которая открывает Gmail с готовым письмом
      const gmail = document.createElement("a");
      gmail.className = "btn btn--ghost form__gmail";
      gmail.target = "_blank"; gmail.rel = "noopener";
      gmail.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACTS.email)}` +
        `&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      gmail.textContent = t("form.gmail");
      showResult(t("lead.failed"), gmail);
      toast(t("toast.manual"));
    }
    return;
  }

  // русский и узбекский: открываем ваш чат в Telegram с уже вписанной заявкой — посетителю остаётся нажать «Отправить»
  let copied = false;
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
  } catch { /* буфер недоступен — покажем текст ниже */ }
  window.open(`${LINKS.telegram}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  showResult(copied ? t("lead.copied") : `${t("lead.manual")}\n${text}`);
  toast(t(copied ? "toast.copied" : "toast.manual"));
});

/* Цвет сайта — только лайм (палитра в :root, styles.css). Убираем сохранённый ранее выбор другой палитры. */
try { localStorage.removeItem("lynx-theme"); } catch {}

/* ---------- Год в футере ---------- */
document.getElementById("year").textContent = new Date().getFullYear();


/* ---------- Фон: Dotted Surface ----------
   Сетка точек в перспективе, по которой бегут волны (как в three.js-версии Dotted Surface),
   нарисована на обычном canvas — без библиотек, работает и при открытии index.html файлом.
   Цвет точек — из палитры сайта, меняется вместе с ней. */
(() => {
  const cv = document.getElementById("bgDots");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const heroEl = document.querySelector(".hero, .c3d");
  let lastDraw = 0;
  const small = window.matchMedia("(max-width: 700px)").matches;
  const AX = small ? 30 : 40, AY = small ? 44 : 60, SEP = 150;   // точки по ширине / в глубину, шаг
  const CAM_Y = 355, CAM_Z = 1220, FOV = 60 * Math.PI / 180;      // камера как в оригинале
  const FOG_NEAR = 2000, FOG_FAR = 10000, DOT = 8;
  let W = 0, H = 0, dpr = 1, f = 1, color = "255,255,255", count = 0;

  const readColor = () => {
    const hex = getComputedStyle(document.documentElement).getPropertyValue("--a1").trim().replace("#", "");
    const n = parseInt(hex.length === 3 ? hex.replace(/./g, "$&$&") : hex, 16);
    if (!isNaN(n)) color = `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
  };
  const resize = () => {
    dpr = 1;   // точки мелкие и мягкие — повышенная чёткость не нужна, а нагрузка в 2–4 раза меньше
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    f = (H / 2) / Math.tan(FOV / 2);
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = `rgb(${color})`;
    for (let ix = 0; ix < AX; ix++) {
      const x = ix * SEP - (AX * SEP) / 2;
      for (let iy = 0; iy < AY; iy++) {
        const z = iy * SEP - (AY * SEP) / 2;
        const d = CAM_Z - z;                                   // расстояние до камеры
        if (d < 50) continue;
        const y = Math.sin((ix + count) * 0.3) * 50 + Math.sin((iy + count) * 0.5) * 50;
        const sx = W / 2 + (x * f) / d;
        const sy = H / 2 - ((y - CAM_Y) * f) / d;
        if (sx < -10 || sx > W + 10 || sy < -10 || sy > H + 10) continue;
        const fog = Math.min(1, Math.max(0, (FOG_FAR - d) / (FOG_FAR - FOG_NEAR)));
        const r = Math.max(0.4, (DOT * (H / 2)) / d / 2);
        ctx.globalAlpha = 0.55 * fog;
        ctx.fillRect(sx - r, sy - r, r * 2, r * 2);   // квадратик вместо круга — в разы быстрее, на глаз не отличить
      }
    }
    ctx.globalAlpha = 1;
  };

  readColor(); resize(); draw();
  window.addEventListener("resize", () => { resize(); draw(); });
  // смена палитры → новый цвет точек
  new MutationObserver(() => { readColor(); draw(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  if (reduceMotion) return;
  let last = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    count += dt * 6;                                         // 0.1 за кадр при 60 fps, как в оригинале
    // рисуем 30 раз в секунду и только когда фон виден (первый экран целиком закрывает его кристаллом)
    const heroCovers = heroEl && heroEl.getBoundingClientRect().bottom >= innerHeight;
    if (!document.hidden && !heroCovers && now - lastDraw >= 33) { lastDraw = now; draw(); }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();

/* ---------- Языки: русский / узбекский ----------
   Тексты — в i18n.js. Выбор языка запоминается; ссылка с ?lang=en / ru / uz сразу открывает нужный язык. */
document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
applyLang(LANG);




/* ---------- Курсор-прожектор (Spotlight cursor) ----------
   Пятно света следует за мышью с лёгким сглаживанием; гаснет, когда мышь уходит с окна. */
(() => {
  const spot = document.getElementById("spotlight");
  if (!spot || !window.matchMedia("(hover: hover)").matches) return;
  const SMOOTHING = reduceMotion ? 1 : 0.25;          // 1 — без задержки, меньше — плавнее
  let x = -1000, y = -1000, tx = -1000, ty = -1000, raf = 0;
  const step = () => {
    x += (tx - x) * SMOOTHING; y += (ty - y) * SMOOTHING;
    spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(step) : 0;
  };
  window.addEventListener("mousemove", (e) => {
    tx = e.clientX; ty = e.clientY;
    if (x < -500) { x = tx; y = ty; }                 // первое появление — сразу под курсором
    spot.classList.add("is-on");
    if (!raf) raf = requestAnimationFrame(step);
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => spot.classList.remove("is-on"));
})();

/* ---------- Первый экран: кристалл, который «заряжается» от движения мыши ----------
   Кадры видео лежат в Assets/Главный экран/Frames (f001.webp …), их делает update-works.bat.
   Мышь слева — первый кадр (тёмный кристалл), справа — последний (светится лаймом).
   Кадры грузятся от грубых к точным, чтобы анимация отзывалась сразу; между соседними
   кадрами — плавное наложение. На телефоне (без мыши) анимация сама идёт туда-обратно. */
(() => {
  const canvas = document.getElementById("heroScene");
  if (!canvas) return;
  const scene = canvas.parentNode;
  const hint = document.querySelector(".hero__hint");
  const hero = canvas.closest(".hero");
  const group = findGroup(HERO_FOLDER);
  // два набора кадров: полный (компьютеры, большие экраны) и лёгкий Frames/m (телефоны)
  const all = group ? group.files : [];
  const fullSet = all.filter((f) => /\/frames\/f\d+\.(webp|jpe?g|png)$/i.test(f));
  const lightSet = all.filter((f) => /\/frames\/m\/f\d+\.(webp|jpe?g|png)$/i.test(f));
  // вертикальный экран (телефон, iPad стоя): кристалл сверху целиком, текст под ним (см. styles.css)
  const stacked = window.matchMedia("(orientation: portrait) and (max-width: 1100px)");
  const frames = stacked.matches && lightSet.length ? lightSet : fullSet;
  if (!frames.length) { scene.hidden = true; if (hint) hint.hidden = true; return; }

  // где в кадре стоит кристалл (доли ширины кадра): левый край, центр, правый край
  const OBJ = { left: 0.46, center: 0.69, right: 0.93 };
  const SCREEN_X = 0.66;          // куда на широком экране ставить центр кристалла (доля ширины экрана)
  const BG = "#050506";           // цвет фона вокруг кадра
  const EASE = 0.08;              // плавность следования за мышью (меньше — плавнее)
  const N = frames.length;
  const imgs = new Array(N);
  const ctx = canvas.getContext("2d");
  const touch = !window.matchMedia("(hover: hover)").matches;

  // порядок загрузки: 0, последний, середина, четверти… — грубо, потом точнее
  const order = [];
  const seen = new Set();
  for (let step = 2 ** Math.ceil(Math.log2(N)); step >= 1; step /= 2) {
    for (let i = 0; i < N; i += step) if (!seen.has(i)) { seen.add(i); order.push(i); }
  }
  if (!seen.has(N - 1)) order.splice(1, 0, N - 1);
  let next = 0;
  const loadMore = () => {
    if (next >= order.length) return;
    const i = order[next++];
    const img = new Image();
    img.decoding = "async";
    img.onload = () => { imgs[i] = img; dirty = true; loadMore(); };
    img.onerror = loadMore;
    img.src = toUrl(frames[i]);
  };
  for (let k = 0; k < 6; k++) loadMore();   // 6 загрузок параллельно

  const nearest = (i) => {
    for (let d = 0; d < N; d++) {
      if (imgs[i - d]) return i - d;
      if (imgs[i + d]) return i + d;
    }
    return -1;
  };

  let W = 1, H = 1, dpr = 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    box = null;
    dirty = true;
  };

  // Раскладка кадра: кристалл всегда виден целиком.
  // Широкий экран — кадр по высоте экрана, кристалл справа от текста.
  // Узкий/вертикальный экран — кристалл целиком по ширине, внизу первого экрана.
  let box = null;
  const layout = (iw, ih) => {
    let s, x, y;
    if (!stacked.matches) {
      s = H / ih;
      const w = iw * s;
      x = w > W ? Math.min(0, Math.max(W - w, W * SCREEN_X - w * OBJ.center)) : W - w;
      y = 0;
    } else {
      s = Math.min(H / ih, (W * 0.96) / ((OBJ.right - OBJ.left) * iw));
      x = W / 2 - iw * s * OBJ.center;
      y = H - ih * s;
    }
    return { x, y, w: iw * s, h: ih * s };
  };
  const drawImg = (img, alpha) => {
    if (!box) box = layout(img.naturalWidth, img.naturalHeight);
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, box.x, box.y, box.w, box.h);
  };
  // мягкие края, если кадр не на весь экран (чтобы не было видно границы картинки)
  const fadeEdges = () => {
    if (!box) return;
    ctx.globalAlpha = 1;
    if (box.x > 0.5) {
      const g = ctx.createLinearGradient(box.x, 0, box.x + 160, 0);
      g.addColorStop(0, BG); g.addColorStop(1, "rgba(5,5,6,0)");
      ctx.fillStyle = g; ctx.fillRect(box.x - 1, 0, 161, H);
    }
    if (box.y > 0.5) {
      const g = ctx.createLinearGradient(0, box.y, 0, box.y + 140);
      g.addColorStop(0, BG); g.addColorStop(1, "rgba(5,5,6,0)");
      ctx.fillStyle = g; ctx.fillRect(0, box.y - 1, W, 141);
    }
  };

  let cur = 0, target = 0, dirty = true, lastDrawn = -1, moved = false;
  const draw = () => {
    const f = cur * (N - 1);
    const a = Math.floor(f), b = Math.min(N - 1, a + 1), t = f - a;
    const ia = nearest(a);
    if (ia < 0) return;
    const key = ia * 1000 + Math.round(t * 50) + (imgs[b] ? 0.5 : 0);
    if (!dirty && key === lastDrawn) return;
    ctx.clearRect(0, 0, W, H);
    drawImg(imgs[ia], 1);
    if (t > 0.02 && imgs[b] && b !== ia) drawImg(imgs[b], t);         // мягкий переход к следующему кадру
    fadeEdges();
    ctx.globalAlpha = 1;
    lastDrawn = key; dirty = false;
  };

  // мышь: левая часть экрана — тёмный кристалл, правая — полностью заряжен
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    target = Math.min(1, Math.max(0, (e.clientX / window.innerWidth - 0.12) / 0.76));
    moved = true;
    if (hint && target > 0.6) hint.classList.add("is-hidden");
  }, { passive: true });

  let visible = true, raf = 0, last = 0;
  const start0 = performance.now();
  const loop = (now) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    if (touch) {
      target = 0.5 - 0.5 * Math.cos(((now - start0) / 6000) * Math.PI * 2);   // туда-обратно за 6 с
    } else if (!moved) {
      // пока мышью не двигали — лёгкий намёк: кристалл чуть загорается и гаснет
      const s = (now - start0) / 1000;
      target = s > 1 && s < 2.6 ? 0.35 : 0;
    }
    cur += (target - cur) * (1 - Math.pow(1 - EASE, dt * 60));
    draw();
    raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
  };
  const start = () => { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } };

  resize();
  window.addEventListener("resize", resize);
  if (hero) new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(hero);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) start(); });
  if (reduceMotion) { target = cur = 0.6; }   // без анимаций — просто красивый кадр
  start();
})();


/* ---------- 3D-карусель работ (первый экран) ----------
   Карточки стоят веером: у каждой своё место по отступу от центральной (-2…2),
   дальние скрыты. Движение — CSS-переход с пружинной кривой, без библиотек.
   Листается сама, свайпом/перетаскиванием, клавишами ← → и нажатием на боковую карточку.
   Ролик грузится и играет только у центральной карточки и только пока карусель на экране. */
(() => {
  const section = document.querySelector(".c3d");
  const deck = document.getElementById("c3dDeck");
  if (!section || !deck) return;

  const onSite = new Set(groups.flatMap((g) => g.files));
  const items = CAROUSEL.filter((w) => onSite.has(w.file));
  const N = items.length;
  if (!N) { section.hidden = true; return; }

  const catTitle = (id) => (hasT(`cat.${id}.title`) ? t(`cat.${id}.title`) : (CATEGORIES.find((c) => c.id === id) || {}).title || "");

  // пружина (жёсткость 280, затухание 28) как CSS-кривая linear(); старые браузеры — обычная плавная
  const SPRING = (() => {
    if (!CSS.supports("transition-timing-function", "linear(0, 1)")) return { ms: 650, ease: "cubic-bezier(.22,1,.36,1)" };
    const k = 280, c = 28, z = c / (2 * Math.sqrt(k)), w0 = Math.sqrt(k), wd = w0 * Math.sqrt(1 - z * z);
    const at = (t) => 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + ((z * w0) / wd) * Math.sin(wd * t));
    const sec = Math.log(1000) / (z * w0), pts = [];
    for (let i = 0; i <= 40; i++) pts.push(i === 40 ? "1" : at((i / 40) * sec).toFixed(4));
    return { ms: Math.round(sec * 1000), ease: `linear(${pts.join(",")})` };
  })();
  const MOVE = reduceMotion ? "none" : `transform ${SPRING.ms}ms ${SPRING.ease}, opacity 400ms ease`;

  // карточки
  const cards = items.map((w, i) => {
    const el = document.createElement("a");
    el.className = "c3d__card";
    el.href = `#${w.cat}`;
    el.draggable = false;
    el.innerHTML = `<span class="c3d__face"><img alt="" decoding="async" draggable="false"><span class="c3d__shade"></span>
      <span class="c3d__meta"><span class="c3d__tag"></span><b class="c3d__name"></b></span></span>`;
    const isVideo = VIDEO_EXT.test(w.file);
    const img = el.querySelector("img");
    img.src = toUrl(isVideo ? w.file.replace(/\.[^.]+$/, ".poster.jpg") : w.file);
    img.alt = w.title || catTitle(w.cat);
    const name = el.querySelector(".c3d__name");
    if (w.title) name.textContent = w.title; else name.remove();
    let video = null;
    if (isVideo) {
    video = document.createElement("video");
    video.muted = true; video.loop = true; video.playsInline = true; video.preload = "none";
    video.setAttribute("aria-hidden", "true");
    video.addEventListener("playing", () => video.classList.add("is-on"));
    video.addEventListener("error", () => {   // нет лёгкой копии — берём обычную
      const full = toUrl(w.file);
      if (video.getAttribute("src") !== full) video.src = full;
    });
    img.after(video);
    }
    el.addEventListener("click", (e) => {
      e.preventDefault();
      if (dragged) return;
      if (i === active) document.getElementById(w.cat)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      else go(i);
    });
    deck.append(el);
    return { el, face: el.querySelector(".c3d__face"), video, w, off: null };
  });

  const labelTags = () => cards.forEach((c) => {
    c.el.querySelector(".c3d__tag").textContent = catTitle(c.w.cat);
    c.el.querySelector("img").alt = c.w.title || catTitle(c.w.cat);
  });

  let active = 0, spacing = 200, depth = 140, dragX = 0, dragged = false;

  function measure() {
    const w = cards[0].el.offsetWidth || 240;
    const phone = innerWidth < 640;
    spacing = w * (phone ? 0.46 : 0.66);
    depth = w * 0.42;
    layout(true);
  }

  function offsetOf(i) {
    let d = (i - active) % N;
    if (d > Math.floor(N / 2)) d -= N;
    if (d < -Math.floor(N / 2)) d += N;
    return d;
  }

  function layout(instant) {
    cards.forEach((c, i) => {
      const o = offsetOf(i), a = Math.abs(o), hidden = a > 2;
      const was = c.off, wasHidden = was === null || Math.abs(was) > 2;
      const show = Math.max(-3, Math.min(3, o));   // скрытые ждут сразу за краем веера
      c.el.style.transition = instant || (hidden && wasHidden) ? "none" : MOVE;
      const x = show * spacing + (o === 0 ? dragX : 0);
      const scale = o === 0 ? 1 : Math.max(0.7, 1 - a * 0.15);
      c.el.style.transform = `translateX(${x}px) translateZ(${-Math.min(a, 3) * depth}px) scale(${scale}) rotateY(${show * -22}deg)`;
      c.el.style.opacity = hidden ? "0" : String(o === 0 ? 1 : Math.max(0.3, 1 - a * 0.35));
      c.el.style.zIndex = String(30 - Math.min(a, 3) * 10);
      c.el.style.visibility = hidden ? "hidden" : "visible";
      c.el.tabIndex = hidden ? -1 : 0;
      c.el.classList.toggle("is-center", o === 0);
      c.el.setAttribute("aria-hidden", hidden ? "true" : "false");
      c.off = o;
    });
    syncVideo();
  }

  // ролик: только центральный, только пока карусель видна и вкладка открыта
  let inView = true;
  function syncVideo() {
    cards.forEach((c, i) => {
      const v = c.video;
      if (!v) return;
      if (i === active && inView && !document.hidden) {
        if (!v.getAttribute("src")) v.src = toUrl(PHONE ? c.w.file.replace(/\.mp4$/i, ".m.mp4") : c.w.file);
        if (v.paused) v.play().catch(() => {});
      } else if (!v.paused) { v.pause(); }
      if (i !== active) v.classList.remove("is-on");
    });
  }

  function go(i) {
    active = ((i % N) + N) % N;
    layout(false);
    restart();
  }
  const next = () => go(active + 1);
  const prev = () => go(active - 1);

  // автопрокрутка каждые CAROUSEL_INTERVAL: стоит только вне экрана, в скрытой вкладке и если просили меньше анимаций
  const playing = !reduceMotion;
  let timer = 0;
  function restart() {
    clearInterval(timer);
    if (playing && inView && !document.hidden) timer = setInterval(next, CAROUSEL_INTERVAL);
  }
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; syncVideo(); restart(); }, { threshold: 0.25 }).observe(section);
  document.addEventListener("visibilitychange", () => { syncVideo(); restart(); });

  // клавиши ← →, когда карусель на экране и фокус не в поле ввода
  addEventListener("keydown", (e) => {
    if (!inView || e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "")) return;
    if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft") prev();
  });

  // свайп / перетаскивание: центральная карточка идёт за пальцем в 0.2 раза, дальше 50 px — листаем
  let startX = 0, startY = 0, down = false, axis = "";
  deck.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button) return;
    down = true; axis = ""; dragged = false; startX = e.clientX; startY = e.clientY;
  });
  addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (!axis && Math.hypot(dx, dy) > 6) axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    if (axis !== "x") return;
    dragged = true;
    dragX = dx * 0.2;
    const c = cards[active];
    c.el.style.transition = "none";
    c.el.style.transform = `translateX(${dragX}px) scale(1)`;
  });
  const up = (e) => {
    if (!down) return;
    down = false;
    const dx = (e.clientX ?? startX) - startX;
    dragX = 0;
    if (axis === "x" && dx < -50) next();
    else if (axis === "x" && dx > 50) prev();
    else layout(false);
    setTimeout(() => { dragged = false; }, 0);
  };
  addEventListener("pointerup", up);
  addEventListener("pointercancel", up);

  // лёгкий наклон центральной карточки за мышью
  deck.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || down) return;
    const c = cards[active], r = c.el.getBoundingClientRect();
    const clamp = (v) => Math.max(-10, Math.min(10, v));
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { c.face.style.transform = ""; return; }
    const rx = clamp(((e.clientY - (r.top + r.height / 2)) / 150) * -10);
    const ry = clamp(((e.clientX - (r.left + r.width / 2)) / 150) * 10);
    c.face.style.transform = `scale(1.02) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  deck.addEventListener("pointerleave", () => cards.forEach((c) => { c.face.style.transform = ""; }));

  document.addEventListener("langchange", labelTags);
  labelTags();
  addEventListener("resize", measure);
  measure();
  restart();
})();
