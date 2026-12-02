(() => {
  const filter = document.querySelector(".sorai-entry-filter");
  const select = filter.querySelector("select");
  const entries = document.querySelectorAll("[data-entry-language]");
  function update() {
    for (const entry of entries) {
      entry.hidden = Boolean(select.value && entry.dataset.entryLanguage !== select.value);
    }
  }
  select.addEventListener("change", update);
  update();
  filter.hidden = false;
})();
