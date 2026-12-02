(() => {
  const menu = document.getElementById("sorai-mobile-menu");
  const opener = document.querySelector(".sorai-menu-open");
  const search = menu.querySelector("#search-button-mobile");
  const mobile = window.matchMedia("(max-width: 1060px)");

  const dropdowns = document.querySelectorAll(".sorai-primary-nav .sorai-dropdown, .sorai-mobile-nav .sorai-dropdown");
  const pointerOpened = new WeakSet();
  for (const dropdown of dropdowns) {
    dropdown.querySelector("summary").addEventListener("click", event => {
      if (!dropdown.open && event.detail > 0) {
        pointerOpened.add(dropdown);
      } else {
        pointerOpened.delete(dropdown);
      }
    });
  }

  document.addEventListener("click", event => {
    for (const dropdown of dropdowns) {
      if (!dropdown.contains(event.target)) dropdown.open = false;
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    for (const dropdown of dropdowns) {
      if (dropdown.open && dropdown.getClientRects().length) {
        event.preventDefault();
        dropdown.open = false;
        const trigger = dropdown.querySelector("summary");
        if (pointerOpened.has(dropdown)) {
          trigger.blur();
        } else {
          trigger.focus();
        }
      }
    }
  });

  opener.addEventListener("click", () => {
    menu.showModal();
    opener.setAttribute("aria-expanded", "true");
  });

  menu.querySelector(".sorai-menu-close").addEventListener("click", () => menu.close());
  menu.addEventListener("close", () => {
    opener.setAttribute("aria-expanded", "false");
    if (mobile.matches && !document.getElementById("search-query")?.matches(":focus")) {
      opener.focus();
    }
  });

  mobile.addEventListener("change", () => {
    if (!mobile.matches && menu.open) {
      menu.close();
      document.querySelector(".sorai-primary-nav a").focus();
    }
  });

  // Release the dialog's focus trap before Blowfish opens its search overlay.
  search?.addEventListener("click", () => {
    menu.close();
    opener.focus();
  }, { capture: true });

  menu.addEventListener("keydown", (event) => {
    const searchShortcut = event.key === "/" ||
      (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey));
    if (search && searchShortcut) {
      event.preventDefault();
      event.stopPropagation();
      search.click();
    }
  });
})();
