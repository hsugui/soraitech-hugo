// Anchor destinations come from Hugo's translation table and work without JS.
(() => {
  const key = "sorai-interface";
  document.addEventListener("click", event => {
    const link = event.target.closest("a[data-interface]");
    if (link) {
      try { localStorage.setItem(key, link.dataset.interface); } catch {}
    }
  });
  if (location.pathname !== "/") return;
  let language;
  try { language = localStorage.getItem(key); } catch {}
  if (!language) {
    const preferred = (navigator.languages || [navigator.language])
      .find(value => /^(en|pt)(-|$)/i.test(value));
    language = /^pt/i.test(preferred || "") ? "pt-br" : "en";
  }
  if (language === "pt-br") {
    const target = document.querySelector('a[data-interface="pt-br"]');
    if (target) location.replace(target.href + location.search + location.hash);
  }
})();
