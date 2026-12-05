(() => {
  // Treat the public domain and the legacy WordPress domain as site links,
  // including when viewing the site on localhost.
  const siteHosts = new Set([
    location.hostname,
    "pages.soraitech.com",
    "soraitech.com",
    "www.soraitech.com",
  ]);

  for (const link of document.querySelectorAll("a[href]")) {
    if (!["http:", "https:"].includes(link.protocol) || siteHosts.has(link.hostname)) {
      continue;
    }
    link.target = "_blank";
    link.relList.add("noopener");
  }
})();
