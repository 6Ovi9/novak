// Galerías activas en producción (0 bytes descargados hasta que el visitante pulsa "+ Ver fotos...")
const FOTOS_ACTIVAS = true;

(() => {
  const d = document, $ = (id) => d.getElementById(id), qs = (e, s) => e.querySelector(s), qa = (s) => d.querySelectorAll(s), on = (e, k, f) => e?.addEventListener(k, f);
  const params = new URLSearchParams(location.search);
  const showGalleries = FOTOS_ACTIVAS || params.get("proyectos") === "1";

  if (showGalleries) {
    qa(".gallery-block").forEach((b) => { b.hidden = false; });
  }

  // Si alguien entra a la portada con un ?ref= antiguo de cartel específico, resalta su tarjeta
  const rawRef = (params.get("ref") || "").toLowerCase();
  const refTarget = rawRef.includes("magic") ? "magic"
    : rawRef.includes("repuesto") || rawRef.includes("repar") ? "repuestos"
    : rawRef.includes("regalo") ? "regalos"
    : rawRef.includes("general") ? "proyectos"
    : "";
  if (refTarget) {
    qa(`[data-door="${refTarget}"]`).forEach((card) => card.classList.add("is-featured"));
  }

  // Conservar ?proyectos=1 al navegar entre páginas internas durante pruebas
  if (params.get("proyectos") === "1") {
    qa("a[href]").forEach((a) => {
      const h = a.getAttribute("href") || "";
      if (!h || h.startsWith("#") || h.startsWith("http") || h.startsWith("mailto:") || h.startsWith("//")) return;
      const [pathPart, hashPart] = h.split("#");
      const sep = pathPart.includes("?") ? "&" : "?";
      a.setAttribute("href", pathPart + sep + "proyectos=1" + (hashPart ? "#" + hashPart : ""));
    });
  }

  // Idioma ES / EN sin cookies
  const btn = $("lang-toggle"), esT = d.title, enT = d.documentElement.dataset.titleEn || esT;
  const swaps = [];
  qa("[data-en]").forEach((e) => swaps.push([e, 0, e.textContent, e.dataset.en]));
  qa("[data-page-link]").forEach((e) => {
    const h = e.getAttribute("href");
    const [pathPart, hashPart] = h.split("#");
    const enHref = pathPart + (pathPart.includes("?") ? "&" : "?") + "lang=en" + (hashPart ? "#" + hashPart : "");
    swaps.push([e, "href", h, enHref]);
  });
  [["[data-href-en]", "href", "hrefEn"], ["[data-label-en]", "aria-label", "labelEn"], ["[data-alt-en]", "alt", "altEn"]].forEach(([s, a, k]) =>
    qa(s).forEach((e) => swaps.push([e, a, e.getAttribute(a), e.dataset[k]]))
  );

  let cur = "es";
  const updateGalleryBtnLabels = () => {
    const en = cur === "en";
    qa("[data-gallery-toggle]").forEach((b) => {
      const open = b.getAttribute("aria-expanded") === "true";
      const lbl = qs(b, ".toggle-label");
      if (!lbl) return;
      if (open) {
        lbl.textContent = en ? (lbl.dataset.openEn || "Hide photo gallery") : (lbl.dataset.openEs || "Ocultar galería de fotos");
      } else {
        lbl.textContent = en ? (lbl.dataset.closedEn || lbl.dataset.en || lbl.textContent) : (lbl.dataset.closedEs || lbl.textContent);
      }
    });
  };

  const setLang = (lang, save) => {
    cur = lang === "en" ? "en" : "es";
    const en = cur === "en";
    d.documentElement.lang = cur;
    d.title = en ? enT : esT;
    swaps.forEach(([e, k, es, v]) => (k ? e.setAttribute(k, en ? v : es) : (e.textContent = en ? v : es)));
    updateGalleryBtnLabels();
    qa(".work-card").forEach((fig) => {
      const b = qs(fig, ".work-trigger"), t = qs(fig, ".work-title");
      if (b && t) b.ariaLabel = t.textContent;
    });
    if (btn) {
      btn.hidden = false;
      btn.textContent = en ? "ES" : "EN";
      btn.ariaLabel = en ? "Cambiar a español" : "Switch to English";
    }
    if (save) {
      const next = new URLSearchParams(location.search);
      if (en) next.set("lang", "en"); else next.delete("lang");
      const q = next.toString();
      history.replaceState(null, "", location.pathname + (q ? "?" + q : "") + location.hash);
    }
  };

  // Guardar texto cerrado original de los botones de galería antes del primer setLang
  qa("[data-gallery-toggle] .toggle-label").forEach((lbl) => {
    lbl.dataset.closedEs = lbl.textContent;
    lbl.dataset.closedEn = lbl.dataset.en || lbl.textContent;
  });

  const p = params.get("lang");
  const b = (navigator.languages?.[0] || navigator.language || "es").toLowerCase();
  const bot = /bot|crawl|spider|slurp|google|bing|whatsapp/i.test(navigator.userAgent);
  setLang(p === "en" || p === "es" ? p : !bot && b.startsWith("en") ? "en" : "es", false);
  on(btn, "click", () => setLang(cur === "es" ? "en" : "es", true));

  // Lightbox para ampliar fotos
  const dlg = $("lightbox");
  const dImg = $("lightbox-img"), lock = (v) => d.body.classList.toggle("is-locked", v);
  let last = null;
  if (dlg) {
    on($("lightbox-close"), "click", () => dlg.close());
    on(dlg, "click", (e) => e.target === dlg && dlg.close());
    on(dlg, "close", () => {
      lock(false);
      if (dImg) dImg.removeAttribute("src");
      last?.focus();
      last = null;
    });
  }

  const wireCard = (fig) => {
    if (fig.dataset.wired === "1") return;
    fig.dataset.wired = "1";
    const m = qs(fig, ".work-media"), img = m && qs(m, "img");
    if (!img) return;
    const txt = (s) => qs(fig, s)?.textContent || "";
    const miss = () => {
      fig.classList.remove("is-loading");
      fig.classList.add("is-missing");
    };
    const ready = () => {
      fig.classList.remove("is-loading", "is-missing");
      if (!dlg || qs(m, "button")) return;
      const trig = d.createElement("button");
      trig.type = "button";
      trig.className = "work-trigger";
      trig.ariaLabel = txt(".work-title") || img.alt || "NOVAK3D";
      m.insertBefore(trig, img);
      trig.appendChild(img);
      on(trig, "click", () => {
        last = trig;
        dImg.src = img.currentSrc || img.src;
        dImg.alt = img.alt;
        $("lightbox-title").textContent = txt(".work-title");
        $("lightbox-tag").textContent = txt(".work-tag");
        lock(true);
        dlg.showModal();
      });
    };
    on(img, "error", miss);
    on(img, "load", () => (img.naturalWidth ? ready() : miss()));
    if (img.dataset.src) {
      fig.classList.add("is-loading");
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
    } else if (img.complete) {
      img.naturalWidth ? ready() : miss();
    }
  };

  // Galerías desplegables bajo demanda: 0 bytes descargados hasta que el usuario pulsa el botón
  const BATCH_SIZE = 8;
  const loadBatch = (drawer) => {
    const pending = Array.from(drawer.querySelectorAll(".work-card[data-deferred]"));
    const slice = pending.slice(0, BATCH_SIZE);
    slice.forEach((fig) => {
      fig.hidden = false;
      fig.removeAttribute("data-deferred");
      wireCard(fig);
    });
    const moreBtn = qs(drawer, "[data-gallery-more]");
    const remaining = pending.length - slice.length;
    if (moreBtn) {
      if (remaining > 0) {
        moreBtn.hidden = false;
        moreBtn.textContent = cur === "en" ? `Load more photos (+${remaining})` : `Cargar más fotos (+${remaining})`;
      } else {
        moreBtn.hidden = true;
      }
    }
  };

  qa("[data-gallery-toggle]").forEach((toggleBtn) => {
    const targetId = toggleBtn.dataset.galleryToggle;
    const drawer = $(targetId);
    if (!drawer) return;
    // Marcar todas las tarjetas con data-src como diferidas
    drawer.querySelectorAll(".work-card").forEach((fig) => {
      if (qs(fig, "img[data-src]")) {
        fig.dataset.deferred = "1";
        fig.hidden = true;
      }
    });
    const moreBtn = qs(drawer, "[data-gallery-more]");
    if (moreBtn) on(moreBtn, "click", () => loadBatch(drawer));

    on(toggleBtn, "click", () => {
      const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      const nextOpen = !isOpen;
      toggleBtn.setAttribute("aria-expanded", String(nextOpen));
      const ico = qs(toggleBtn, ".toggle-icon");
      if (ico) ico.textContent = nextOpen ? "−" : "+";
      drawer.hidden = !nextOpen;
      if (nextOpen && drawer.dataset.loaded !== "1") {
        drawer.dataset.loaded = "1";
        loadBatch(drawer);
      }
      updateGalleryBtnLabels();
    });
  });
})();
