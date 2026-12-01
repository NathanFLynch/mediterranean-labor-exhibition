/* Renders the exhibition from content.js. You shouldn't need to edit this file. */
(function () {
  const E = window.EXHIBIT || {};
  const $ = (s) => document.querySelector(s);
  const L = Object.assign({ then: "Then", thenSub: "", now: "Now", nowSub: "" }, E.labels);

  /* ---------- text helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function inline(s) {
    return esc(s)
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>");
  }

  function paras(text) {
    return String(text || "").trim().split(/\n\s*\n/).filter((p) => p.trim()).map((p) => {
      p = p.trim().replace(/\s*\n\s*/g, " ");
      if (p.startsWith("## ")) return `<h3>${inline(p.slice(3))}</h3>`;
      return `<p>${inline(p)}</p>`;
    }).join("");
  }

  const words = (t) => String(t || "").replace(/[#*\[\]()]/g, " ").trim().split(/\s+/).filter(Boolean).length;

  function roman(n) {
    const m = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    let r = "";
    for (const [v, s] of m) while (n >= v) { r += s; n -= v; }
    return r;
  }

  /* ---------- figure numbering ---------- */
  const rooms = E.rooms || [];
  let fig = 0;
  rooms.forEach((r) => {
    (r.then || []).forEach((it) => (it._fig = ++fig));
    (r.now || []).forEach((it) => (it._fig = ++fig));
  });

  /* ---------- header & nav ---------- */
  document.title = [E.title, E.subtitle].filter(Boolean).join(": ") || "Virtual Exhibition";
  $("#hero-course").textContent = E.course || "";
  $("#hero-title").textContent = E.title || "";
  $("#hero-sub").textContent = E.subtitle || "";
  $("#hero-author").textContent = E.author ? "Curated by " + E.author : "";
  $("#nav-home").textContent = E.title || "Home";
  if (E.heroImage) {
    $(".hero").classList.add("has-image");
    $(".hero").style.backgroundImage =
      `linear-gradient(rgba(12,30,48,.55), rgba(12,30,48,.75)), url("${E.heroImage}")`;
  }
  $("#footer-text").innerHTML = [E.author, E.course].filter(Boolean).map(esc).join(" · ");

  /* ---------- essay ---------- */
  $("#essay").innerHTML = `
    <div class="wrap prose">
      <h2>${inline(E.essayTitle || "Introduction")}</h2>
      ${paras(E.essay)}
    </div>`;

  /* ---------- figures ---------- */
  function caption(it) {
    const line1 = [esc(it.creator), it.title ? `<em>${esc(it.title)}</em>` : "", esc(it.date)]
      .filter(Boolean).join(", ");
    const line2 = [it.medium, it.size].filter(Boolean).map(inline).join(", ");
    const line3 = it.collection ? inline(it.collection) : "";
    const src = it.source
      ? `<span class="src">Image source: ${it.sourceUrl
          ? `<a href="${esc(it.sourceUrl)}" target="_blank" rel="noopener">${inline(it.source)}</a>`
          : inline(it.source)}</span>`
      : "";
    return [`<span class="fig">Fig. ${it._fig}</span>`, line1, line2, line3, src]
      .filter(Boolean).map((l) => `<span class="cap-line">${l}</span>`).join("");
  }

  function figure(it) {
    const alt = esc([it.title, it.creator].filter(Boolean).join(" — "));
    return `
      <figure class="work">
        <button class="work-img" type="button" data-zoom="${esc(it.image)}" aria-label="Enlarge image">
          <img src="${esc(it.image)}" alt="${alt}" loading="lazy" data-missing="${esc(it.image)}">
        </button>
        <figcaption class="caption">${caption(it)}</figcaption>
        ${it.description ? `<div class="desc">${paras(it.description)}</div>` : ""}
      </figure>`;
  }

  function side(kind, items) {
    const label = kind === "then" ? L.then : L.now;
    const sub = kind === "then" ? L.thenSub : L.nowSub;
    return `
      <div class="side side-${kind}">
        <div class="side-label"><span>${esc(label)}</span>${sub ? `<small>${esc(sub)}</small>` : ""}</div>
        ${(items || []).map(figure).join("")}
      </div>`;
  }

  function roomHTML(r, i, inModal) {
    const H = inModal ? "h2" : "h3";
    return `
      <header class="room-head">
        <p class="room-num">Room ${roman(i + 1)}</p>
        <${H} ${inModal ? 'id="modal-title"' : ""}>${inline(r.name)}</${H}>
        ${r.place ? `<p class="room-place">${inline(r.place)}</p>` : ""}
        ${r.intro && r.intro.trim() ? `<div class="room-intro">${paras(r.intro)}</div>` : ""}
      </header>
      <div class="pair">${side("then", r.then)}${side("now", r.now)}</div>`;
  }

  $("#rooms").innerHTML = `
    <div class="wrap"><h2>The Galleries</h2></div>
    ${rooms.map((r, i) => `
      <article class="room wrap-wide" id="room-${esc(r.id || i)}">${roomHTML(r, i, false)}</article>`).join("")}`;

  /* ---------- supplementary ---------- */
  const supp = E.supplementary || [];
  if (supp.length) {
    $("#supplementary").innerHTML = `
      <div class="wrap"><h2>Further Images</h2></div>
      <div class="supp-grid wrap-wide">
        ${supp.map((s) => `
          <figure class="supp">
            <button class="work-img" type="button" data-zoom="${esc(s.image)}" aria-label="Enlarge image">
              <img src="${esc(s.image)}" alt="" loading="lazy" data-missing="${esc(s.image)}">
            </button>
            ${s.caption ? `<figcaption class="caption"><span class="cap-line">${inline(s.caption)}</span></figcaption>` : ""}
          </figure>`).join("")}
      </div>`;
  } else {
    $("#supplementary").remove();
    $("#nav-supp").remove();
  }

  /* ---------- works cited ---------- */
  $("#works-cited").innerHTML = `
    <div class="wrap prose">
      <h2>Works Cited</h2>
      <ul class="cited">${(E.worksCited || []).map((w) => `<li>${inline(w)}</li>`).join("")}</ul>
    </div>`;

  /* ---------- missing-image placeholders ---------- */
  document.querySelectorAll("img[data-missing]").forEach((img) => {
    const swap = () => {
      const ph = document.createElement("div");
      ph.className = "placeholder";
      ph.innerHTML = `<span>Add image</span><code>${esc(img.dataset.missing || "(no file set)")}</code>`;
      img.replaceWith(ph);
    };
    if (!img.getAttribute("src")) swap();
    else img.addEventListener("error", swap, { once: true });
  });

  /* ---------- map ---------- */
  $("#map-title").textContent = E.mapTitle || "Map";
  $("#map-intro").innerHTML = paras(E.mapIntro);
  $("#room-index").innerHTML = rooms.map((r, i) => `
    <li><button type="button" data-room="${i}">
      <span class="pin-num">${roman(i + 1)}</span>
      <span>${inline(r.name)}${r.place ? `<small>${inline(r.place)}</small>` : ""}</span>
    </button></li>`).join("");

  if (window.L && rooms.length) {
    const map = window.L.map("map", { scrollWheelZoom: false, zoomSnap: 0.25 });
    window.L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      maxZoom: 12,
    }).addTo(map);
    const pts = [];
    rooms.forEach((r, i) => {
      if (!Array.isArray(r.coords)) return;
      pts.push(r.coords);
      const icon = window.L.divIcon({
        className: "pin",
        html: `<span>${roman(i + 1)}</span>`,
        iconSize: [34, 34], iconAnchor: [17, 17],
      });
      window.L.marker(r.coords, { icon, title: r.name, keyboard: true })
        .addTo(map)
        .bindTooltip(`${esc(r.name)}`, { direction: "top", offset: [0, -16] })
        .on("click", () => openRoom(i));
    });
    if (pts.length > 1) map.fitBounds(pts, { padding: [60, 60], maxZoom: 7 });
    else map.setView(pts[0] || [38, 18], 5);
  } else {
    $("#map").classList.add("map-fallback");
  }

  /* ---------- modal ---------- */
  const modal = $("#modal");
  let lastFocus = null;
  function openRoom(i) {
    const r = rooms[i];
    lastFocus = document.activeElement;
    $("#modal-body").innerHTML = roomHTML(r, i, true) +
      `<p class="modal-foot"><a href="#room-${esc(r.id || i)}" data-close>View in the galleries ↓</a></p>`;
    // re-apply placeholders inside modal
    $("#modal-body").querySelectorAll("img[data-missing]").forEach((img) => {
      img.addEventListener("error", () => {
        const ph = document.createElement("div");
        ph.className = "placeholder";
        ph.innerHTML = `<span>Add image</span><code>${esc(img.dataset.missing)}</code>`;
        img.replaceWith(ph);
      }, { once: true });
    });
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    modal.querySelector(".modal-panel").scrollTop = 0;
    modal.querySelector(".modal-close").focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
  $("#room-index").addEventListener("click", (e) => {
    const b = e.target.closest("[data-room]");
    if (b) openRoom(+b.dataset.room);
  });

  /* ---------- lightbox ---------- */
  const lb = $("#lightbox");
  document.addEventListener("click", (e) => {
    const z = e.target.closest("[data-zoom]");
    if (!z || !z.querySelector("img")) return;
    $("#lightbox-img").src = z.dataset.zoom;
    $("#lightbox-img").alt = z.querySelector("img").alt;
    lb.hidden = false;
  });
  lb.addEventListener("click", () => (lb.hidden = true));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!lb.hidden) lb.hidden = true;
    else if (!modal.hidden) closeModal();
  });

  /* ---------- ?check mode: word counts & missing info ---------- */
  if (new URLSearchParams(location.search).has("check")) {
    const rows = [];
    const flag = (ok) => (ok ? "ok" : "warn");
    const ew = words(E.essay);
    rows.push([`Essay: ${ew} words (target 1200–1600)`, ew >= 1200 && ew <= 1600]);
    const all = rooms.flatMap((r) => [...(r.then || []), ...(r.now || [])]);
    rows.push([`Main images: ${all.length} (target 8–10)`, all.length >= 8 && all.length <= 10]);
    all.forEach((it) => {
      const w = words(it.description);
      const missing = ["creator", "title", "date", "medium", "collection", "source"]
        .filter((k) => !it[k] || /^\[.*\]$/.test(String(it[k]).trim()));
      rows.push([`Fig. ${it._fig}: ${w} words (150–250)` + (missing.length ? ` · missing: ${missing.join(", ")}` : ""),
        w >= 150 && w <= 250 && !missing.length]);
    });
    const wc = (E.worksCited || []).filter((w) => !/^\[.*\]$/.test(String(w).trim())).length;
    rows.push([`Works cited entries: ${wc}`, wc > 0]);
    const panel = document.createElement("aside");
    panel.className = "check-panel";
    panel.innerHTML = `<strong>Checklist</strong><button aria-label="Close checklist">&times;</button>
      <ul>${rows.map(([t, ok]) => `<li class="${flag(ok)}">${esc(t)}</li>`).join("")}</ul>`;
    panel.querySelector("button").onclick = () => panel.remove();
    document.body.appendChild(panel);
  }
})();
