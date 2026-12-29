(() => {
  const d = document, $ = (id) => d.getElementById(id), qs = (e, s) => e.querySelector(s), qa = (s) => d.querySelectorAll(s), on = (e, k, f) => e?.addEventListener(k, f);
  const params = new URLSearchParams(location.search);

  // Resaltar tarjeta correspondiente si se entra a la portada desde el ?ref= de un cartel
  const rawRef = (params.get("ref") || "").toLowerCase();
  const refTarget = rawRef.includes("magic") ? "magic"
    : rawRef.includes("repuesto") || rawRef.includes("repar") ? "repuestos"
    : rawRef.includes("regalo") ? "regalos"
    : rawRef.includes("general") ? "proyectos"
    : "";
  if (refTarget) {
    qa(`[data-door="${refTarget}"]`).forEach((card) => card.classList.add("is-featured"));
  }

  // Idioma ES / EN sin cookies (conservando ?ref= al cambiar idioma)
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
  const setLang = (lang, save) => {
    cur = lang === "en" ? "en" : "es";
    const en = cur === "en";
    d.documentElement.lang = cur;
    d.title = en ? enT : esT;
    swaps.forEach(([e, k, es, v]) => (k ? e.setAttribute(k, en ? v : es) : (e.textContent = en ? v : es)));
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

  const p = params.get("lang");
  let robotsMeta = null;
  const syncRobots = (en) => {
    if (d.querySelector('meta[name="robots"][content*="noindex"]')) return;
    if (en) {
      if (!robotsMeta) {
        robotsMeta = d.createElement("meta");
        robotsMeta.name = "robots";
        robotsMeta.content = "noindex, follow";
        d.head.appendChild(robotsMeta);
      }
    } else if (robotsMeta) {
      robotsMeta.remove();
      robotsMeta = null;
    }
  };
  setLang(p === "en" ? "en" : "es", false);
  syncRobots(cur === "en");
  on(btn, "click", () => {
    setLang(cur === "es" ? "en" : "es", true);
    syncRobots(cur === "en");
  });

  // Botón "Copiar correo" con confirmación "Copiado" / "Copied"
  qa("[data-copy-email]").forEach((copyBtn) => {
    let timer = null;
    on(copyBtn, "click", async () => {
      const mail = copyBtn.dataset.copyEmail;
      try {
        await navigator.clipboard.writeText(mail);
      } catch {
        const ta = d.createElement("textarea");
        ta.value = mail;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        d.body.appendChild(ta);
        ta.select();
        d.execCommand("copy");
        ta.remove();
      }
      copyBtn.classList.add("is-copied");
      copyBtn.textContent = cur === "en" ? "Copied" : "Copiado";
      clearTimeout(timer);
      timer = setTimeout(() => {
        copyBtn.classList.remove("is-copied");
        copyBtn.textContent = cur === "en" ? (copyBtn.dataset.en || "Copy email") : "Copiar correo";
      }, 2000);
    });
  });

  // Lightbox para ampliar fotos del catálogo
  const dlg = $("lightbox");
  if (!dlg) return;
  const dImg = $("lightbox-img"), lock = (v) => d.body.classList.toggle("is-locked", v);
  let last = null;
  on($("lightbox-close"), "click", () => dlg.close());
  on(dlg, "click", (e) => e.target === dlg && dlg.close());
  on(dlg, "close", () => {
    lock(false);
    if (dImg) dImg.removeAttribute("src");
    last?.focus();
    last = null;
  });

  qa(".work-card").forEach((fig) => {
    const m = qs(fig, ".work-media"), img = m && qs(m, "img");
    if (!img) return;
    const txt = (s) => qs(fig, s)?.textContent || "";
    const miss = () => fig.classList.add("is-missing");
    const ready = () => {
      fig.classList.remove("is-missing");
      if (qs(m, "button")) return;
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
    if (img.complete) img.naturalWidth ? ready() : miss();
  });
})();
