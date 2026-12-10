(() => {
  const d = document, $ = (id) => d.getElementById(id), qs = (e, s) => e.querySelector(s), qa = (s) => d.querySelectorAll(s), on = (e, k, f) => e?.addEventListener(k, f);
  const btn = $("lang-toggle"), esT = d.title, enT = qs(d, ".legal-main") ? "Legal notice — NOVAK3D" : "NOVAK3D — Custom 3D printing and design";
  const swaps = [];
  qa("[data-en]").forEach((e) => swaps.push([e, 0, e.textContent, e.dataset.en]));
  qa("[data-page-link]").forEach((e) => {
    const h = e.getAttribute("href");
    swaps.push([e, "href", h, `${h}?lang=en`]);
  });
  qa("[data-href-en]").forEach((e) => swaps.push([e, "href", e.getAttribute("href"), e.dataset.hrefEn]));
  qa("[data-label-en]").forEach((e) => swaps.push([e, "aria-label", e.ariaLabel, e.dataset.labelEn]));

  let cur = "es";
  const setLang = (lang, save) => {
    cur = lang === "en" ? "en" : "es";
    const en = cur === "en";
    d.documentElement.lang = cur;
    d.title = en ? enT : esT;
    swaps.forEach(([e, k, es, v]) => (k ? e.setAttribute(k, en ? v : es) : (e.textContent = en ? v : es)));
    if (btn) {
      btn.hidden = false;
      btn.textContent = en ? "ES" : "EN";
      btn.ariaLabel = en ? "Cambiar a español" : "Switch to English";
    }
    if (save) history.replaceState(null, "", location.pathname + (en ? "?lang=en" : "") + location.hash);
  };

  const p = new URLSearchParams(location.search).get("lang");
  const b = (navigator.languages?.[0] || navigator.language || "es").toLowerCase();
  setLang(p === "en" || p === "es" ? p : b.startsWith("en") ? "en" : "es", false);
  on(btn, "click", () => setLang(cur === "es" ? "en" : "es", true));

  const dlg = $("lightbox"), dImg = $("lightbox-img"), lock = (v) => d.body.classList.toggle("is-locked", v);
  let last = null;
  on($("lightbox-close"), "click", () => dlg.close());
  on(dlg, "click", (e) => e.target === dlg && dlg.close());
  on(dlg, "close", () => {
    lock(false);
    dImg.removeAttribute("src");
    last?.focus();
    last = null;
  });

  qa(".work-card").forEach((fig) => {
    const m = qs(fig, ".work-media"), img = m && qs(m, "img");
    if (!img) return;
    const miss = () => fig.classList.add("is-missing");
    const ready = () => {
      if (fig.classList.contains("is-missing") || qs(m, "button")) return;
      const b = d.createElement("button"), t = qs(fig, ".work-title")?.textContent || "";
      b.type = "button";
      b.className = "work-trigger";
      b.ariaLabel = t || img.alt || "NOVAK3D";
      m.insertBefore(b, img);
      b.appendChild(img);
      on(b, "click", () => {
        if (!dlg?.showModal) return;
        last = b;
        dImg.src = img.currentSrc || img.src;
        dImg.alt = img.alt;
        $("lightbox-title").textContent = t;
        $("lightbox-tag").textContent = qs(fig, ".work-tag")?.textContent || "";
        lock(true);
        dlg.showModal();
      });
    };
    on(img, "error", miss);
    on(img, "load", () => (img.naturalWidth ? ready() : miss()));
    if (img.complete) img.naturalWidth ? ready() : miss();
  });
})();
