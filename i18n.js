/* =========================================================
   ЯЗЫКИ САЙТА: английский (en), русский (ru) и узбекский (uz)
   ---------------------------------------------------------
   Сами тексты — в файле «ТЕКСТЫ САЙТА.txt» (его и правьте).
   update-works.bat превращает его в texts.js, а этот файл
   расставляет тексты по странице и переключает язык.
   ========================================================= */
window.I18N = window.I18N || { en: {}, ru: {}, uz: {} };

/* ---------- Движок переводов ---------- */
(() => {
  const LANGS = ["en", "ru", "uz"];
  const pick = () => {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    try { const saved = localStorage.getItem("lynx-lang"); if (LANGS.includes(saved)) return saved; } catch {}
    const nav = (navigator.language || "").slice(0, 2).toLowerCase();
    return LANGS.includes(nav) ? nav : "ru";
  };
  window.LANG = pick();

  // перевод по ключу; если ключа нет — русский текст, если и его нет — undefined
  window.t = (key) => window.I18N[window.LANG]?.[key] ?? window.I18N.ru[key];
  window.hasT = (key) => key in window.I18N.ru;

  window.applyLang = (lang) => {
    if (LANGS.includes(lang)) window.LANG = lang;
    const L = window.LANG;
    document.documentElement.lang = L;
    document.title = t("meta.title");
    document.querySelector('meta[name="description"]')?.setAttribute("content", t("meta.desc"));
    document.querySelectorAll("[data-i18n]").forEach((el) => { const v = t(el.dataset.i18n); if (v != null) el.textContent = v; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { const v = t(el.dataset.i18nHtml); if (v != null) el.innerHTML = v; });
    // data-i18n-attr="aria-label:ключ; data-name:ключ"
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        const v = attr && key ? t(key) : null;
        if (v != null) el.setAttribute(attr, v);
      });
    });
    document.querySelectorAll("[data-lang]").forEach((b) => {
      const on = b.dataset.lang === L;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    try { localStorage.setItem("lynx-lang", L); } catch {}
    document.dispatchEvent(new CustomEvent("langchange", { detail: L }));
  };
})();
