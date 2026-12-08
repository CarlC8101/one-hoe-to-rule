// 支援頁、隱私權政策的四語切換：網址 ?lang= ＞ 上次選的（與首頁共用）＞ 瀏覽器語言 ＞ 英文
(function () {
  const LANGS = { zh: 'zh-Hant', en: 'en', ja: 'ja', ko: 'ko' };
  const TITLES = JSON.parse(document.getElementById('titles').textContent);
  function pick() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q && LANGS[q]) return q;
    try { const s = localStorage.getItem('lang'); if (s && LANGS[s]) return s; } catch (e) {}
    for (const l of (navigator.languages || [navigator.language || ''])) {
      const c = (l || '').toLowerCase().slice(0, 2);
      if (LANGS[c]) return c;
    }
    return 'en';
  }
  function set(lang, remember) {
    document.documentElement.lang = LANGS[lang];
    document.title = TITLES[lang];
    document.querySelectorAll('[data-section]').forEach(s => { s.hidden = s.dataset.section !== lang; });
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    document.querySelectorAll('a[data-keep-lang]').forEach(a => { a.href = a.getAttribute('href').split('?')[0] + '?lang=' + lang; });
    if (remember) { try { localStorage.setItem('lang', lang); } catch (e) {} }
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => set(b.dataset.lang, true)));
  set(pick(), false);
})();
