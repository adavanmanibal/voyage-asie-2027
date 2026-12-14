(function () {
  "use strict";
  const T = window.TRIP;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const linkify = (s) => esc(s).replace(/(https?:\/\/[^\s)]+)/g, '<a href="$1" target="_blank" rel="noopener">lien</a>');
  const parseDate = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const fmt = (s, o) => parseDate(s).toLocaleDateString("fr-FR", o);
  const DAY = 86400000;
  const hasCJK = (s) => /[㐀-鿿]/.test(s || "");
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } },
  };
  const wide = window.matchMedia("(min-width: 960px)");

  // ---------- Icônes (tracé unique 1.75) ----------
  const P = {
    hsr: "M6 15V8a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v7a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3zM6 11h12M9.5 21l1.2-3M14.5 21l-1.2-3M9 14.5h.01M15 14.5h.01",
    train: "M7 16V7a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v9M5 16h14M7 11h10M8 20l1.5-4M16 20l-1.5-4M9.5 13.5h.01M14.5 13.5h.01",
    night: "M17.5 14.5A7 7 0 0 1 9.5 4.5a7 7 0 1 0 8 10zM15 4l.7 1.6L17.3 6l-1.6.7L15 8.3l-.7-1.6L12.7 6l1.6-.7z",
    plane: "M21 15.5v-2l-7.5-4.5V4.5a1.5 1.5 0 0 0-3 0V9L3 13.5v2l7.5-2.2v4.4L8.5 19.2V21l3.5-1 3.5 1v-1.8l-2-1.5v-4.4z",
    bus: "M5 17V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v11M5 17h14M5 11h14M7.5 20v-3M16.5 20v-3M8 14h.01M16 14h.01",
    bed: "M3 19v-8M21 19v-5a3 3 0 0 0-3-3h-8v6M3 17h18M6.5 13.5a1.5 1.5 0 1 0 0-.01",
    list: "M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01",
    map: "M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5zM9 4v13.5M15 6.5V20",
    ticket: "M4 7a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4zM14 6v12",
    chev: "m6 9 6 6 6-6",
    car: "M5 16.5V12l1.8-4.6A2 2 0 0 1 8.7 6h6.6a2 2 0 0 1 1.9 1.4L19 12v4.5M4 16.5h16M5 12h14M6.5 19v-2.5M17.5 19v-2.5M8 14.2h.01M16 14.2h.01M10 4h4",
    out: "M8 16 16 8M9 8h7v7",
    pin: "M12 21s-6.5-5.3-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.7 12 21 12 21zM12 12.3a2.3 2.3 0 1 0 0-.01",
    route: "M5 19a2 2 0 1 0 0-.01M19 5a2 2 0 1 0 0-.01M7 19h8.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H17",
    close: "M6 6l12 12M18 6 6 18",
    check: "M5 12.5 10 17 19 7",
  };
  const ico = (n, extra) => `<svg class="i${extra ? " " + extra : ""}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;

  // ---------- Données ----------
  const LINE = { tw: "var(--tw)", cn: "var(--cn)", hk: "var(--hk)" };
  const DEEP = { tw: "var(--tw-deep)", cn: "var(--cn-deep)", hk: "var(--hk-deep)" };
  const planned = T.countries.filter((c) => c.status === "planned");
  const days = planned.flatMap((c) => (c.days || []).map((d) => Object.assign({}, d, { country: c.id })));
  const legs = planned.flatMap((c) => (c.legs || []).map((g) => Object.assign({}, g, { country: c.id })));
  const dayBy = Object.fromEntries(days.map((d) => [d.key, d]));
  const legsByDay = {};
  legs.forEach((g) => (legsByDay[g.day] = legsByDay[g.day] || []).push(g));
  const MODES = {
    hsr: { label: "TGV", ico: "hsr" },
    train: { label: "Train", ico: "train" },
    night: { label: "Train de nuit", ico: "night" },
    bus: { label: "Bus", ico: "bus" },
    plane: { label: "Avion", ico: "plane" },
  };

  // Date du jour (surcharge possible pour tester : ?date=2027-03-19).
  const q = new URLSearchParams(location.search).get("date");
  const now = q ? parseDate(q) : new Date();
  const today0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dep = parseDate(T.departure), ret = parseDate(T.returnDate);
  const phase = today0 < dep ? "before" : today0 > ret ? "after" : "during";
  const todayKey = phase === "during" ? (days.find((d) => parseDate(d.date).getTime() === today0.getTime()) || {}).key : null;
  const todayIdx = todayKey ? days.findIndex((d) => d.key === todayKey) : -1;

  // ---------- En-tête ----------
  const totalDays = Math.round((ret - dep) / DAY) + 1;
  const totalNights = planned.reduce((a, c) => a + (c.nights || []).reduce((b, n) => b + n[1], 0), 0);
  $("#title").textContent = T.title;
  $("#lines").innerHTML = planned.map((c) => `<span style="--lc:${LINE[c.id]}">${esc(c.name)}</span>`).join("");
  $("#dates").textContent = `${fmt(T.departure, { day: "numeric", month: "long" }).replace(/ mars$/, "")} → ${fmt(T.returnDate, { day: "numeric", month: "long", year: "numeric" })} · ${totalDays} jours · ${totalNights} nuits`;

  // ---------- Plan de ligne ----------
  const stays = [];
  let prevSleep = null;
  days.forEach((d) => {
    if (!d.sleep) { prevSleep = null; return; }
    if (d.sleep === prevSleep) stays[stays.length - 1].keys.push(d.key);
    else stays.push({ name: d.sleep, keys: [d.key], country: d.country, night: d.sleep === "Train de nuit" });
    prevSleep = d.sleep;
  });
  const stations = [{ name: "Paris", end: true, key: days[0].key, keys: [days[0].key] }];
  const segs = [];
  let pendingNight = false;
  stays.forEach((s) => {
    if (s.night) { pendingNight = true; return; }
    const prev = stations[stations.length - 1];
    const first = legsByDay[s.keys[0]] || [];
    const type = prev.end ? "plane" : pendingNight ? "night" : first.some((g) => g.mode === "plane") ? "plane" : "rail";
    segs.push({ type, country: s.country });
    stations.push({ name: s.name, key: s.keys[0], keys: s.keys, country: s.country, interchange: !prev.end && prev.country !== s.country || prev.end });
    pendingNight = false;
  });
  segs.push({ type: "plane" });
  stations.push({ name: "Paris", end: true, key: days[days.length - 1].key, keys: [days[days.length - 1].key] });

  let hereIdx = 0;
  if (phase === "after") hereIdx = stations.length - 1;
  if (phase === "during" && todayIdx >= 0) {
    for (let i = todayIdx; i >= 0; i--) {
      const st = stations.findIndex((s) => !s.end && s.keys.includes(days[i].key));
      if (st >= 0) { hereIdx = st; break; }
    }
  }

  (function drawStrip() {
    const W = 360, pad = 14, y = 100, n = stations.length;
    const x = (i) => pad + (i * (W - pad * 2)) / (n - 1);
    let out = "";
    segs.forEach((s, i) => {
      const x1 = x(i), x2 = x(i + 1), len = Math.round(x2 - x1);
      if (s.type === "rail") out += `<line class="draw" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" style="stroke:${LINE[s.country]};--len:${len};--d:${(i * 0.07).toFixed(2)}s" stroke-width="6"/>`;
      else if (s.type === "night") out += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" style="stroke:${LINE[s.country]}" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 6.5"/>`;
      else {
        const mx = (x1 + x2) / 2;
        out += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--flight)" stroke-width="1.6" stroke-dasharray="3 3"/>`;
        out += `<g transform="translate(${mx - 6} ${y - 6}) scale(0.5)" fill="var(--flight)"><circle cx="12" cy="12" r="12" fill="var(--ground)"/><path d="${P.plane}" transform="rotate(90 12 12)"/></g>`;
      }
    });
    stations.forEach((s, i) => {
      const cx = x(i), here = i === hereIdx;
      const ring = s.end ? "var(--ink-3)" : here ? "#fff" : s.interchange ? "var(--ink)" : LINE[s.country];
      const fill = here ? (s.end ? "var(--ink)" : LINE[s.country]) : "#fff";
      const r = here ? 7.5 : s.interchange || s.end ? 6.5 : 5.5;
      const sw = here ? 3 : s.interchange ? 3 : 2.5;
      const label = `${s.name}${s.end ? "" : " · " + fmt(dayBy[s.key].date, { day: "numeric", month: "short" })}`;
      out += `<a href="#day-${s.key}" data-key="${s.key}" aria-label="${esc(label)}">`;
      if (here) out += `<circle cx="${cx}" cy="${y}" r="${r + 3}" fill="none" stroke="${s.end ? "var(--ink)" : LINE[s.country]}" stroke-width="2"/>`;
      out += `<circle cx="${cx}" cy="${y}" r="${r}" fill="${fill}" stroke="${ring}" stroke-width="${sw}"/>`;
      out += `<text class="st-label${s.end ? " end" : ""}${here ? " here" : ""}" x="${cx + 3}" y="${y - 13}" transform="rotate(-42 ${cx + 3} ${y - 13})">${esc(s.name)}</text>`;
      out += `<rect x="${cx - 12}" y="${y - 40}" width="24" height="56" fill="transparent"/></a>`;
    });
    const hx = x(hereIdx);
    const tag = phase === "before" ? "départ" : phase === "after" ? "retour" : "ici";
    out += `<path d="M${hx} ${y + 12} l-4 6 h8 z" fill="var(--ink)"/><text class="here-tag" x="${hx}" y="${y + 28}" text-anchor="middle">${tag}</text>`;
    const svg = $("#strip");
    svg.setAttribute("viewBox", `0 40 ${W} 92`);
    svg.innerHTML = out;
    svg.addEventListener("click", (e) => {
      const a = e.target.closest("a[data-key]");
      if (!a) return;
      e.preventDefault();
      openDay(a.dataset.key, { scroll: true, focusMap: true });
    });
  })();

  // ---------- Réservations : état ----------
  const bookings = planned.flatMap((c) => (c.bookings || []).map((b) => Object.assign({}, b, { country: c.id, countryName: c.name })));
  const done = store.get("asie2027-bookings") || {};
  const isDone = (b) => !!(b.booked || done[b.id]);

  // ---------- Statut ----------
  function renderStatus() {
    const left = bookings.filter((b) => !isDone(b));
    const next = left[0];
    let html;
    if (phase === "before") {
      const n = Math.ceil((dep - now) / DAY);
      html = `<span class="big">Départ dans ${n} jour${n > 1 ? "s" : ""}</span>
        <span class="small">${esc(fmt(T.departure, { weekday: "long", day: "numeric", month: "long" }))}, depuis Paris.${next ? ` Prochaine réservation : <b>${esc(next.what)}</b>.` : " Tout est réservé."}</span>`;
    } else if (phase === "during") {
      const d = dayBy[todayKey];
      const n = Math.floor((today0 - dep) / DAY) + 1;
      html = `<span class="big">Jour ${n} sur ${totalDays}${d && d.sleep ? ` · ce soir : ${esc(d.sleep)}` : ""}</span>
        <span class="small">${d ? esc(d.title) : ""}</span>
        ${d ? `<button class="btn-plain" type="button" data-today>${ico("list")} Programme du jour</button>` : ""}`;
    } else {
      html = `<span class="big">Voyage terminé</span><span class="small">Le carnet reste là pour les souvenirs.</span>`;
    }
    $("#status").innerHTML = html;
    const t = $("[data-today]");
    if (t) t.addEventListener("click", () => openDay(todayKey, { scroll: true }));
    const badge = $('.tabbar [data-go="bookings"] .badge');
    if (badge) { badge.textContent = left.length; badge.hidden = !left.length; }
  }

  // ---------- Jour par jour ----------
  const stopRegistry = {};
  function stopHTML(d, s, i, opt) {
    const id = `${d.key}-${opt ? "o" : "s"}${i}`;
    stopRegistry[id] = { s, d };
    const q = encodeURIComponent(s.address || s.name);
    return `<li class="stop">
      <span class="s-n" aria-hidden="true">${opt ? "+" : s.order}</span>
      <div>
        <h4 class="s-name">${esc(s.name)}</h4>
        ${s.time ? `<span class="s-time">${esc(s.time)}</span>` : ""}
        <p class="s-info">${linkify(s.info)}</p>
        ${hasCJK(s.address) ? `<p class="s-addr" lang="zh">${esc(s.address)}</p>` : ""}
        <div class="s-actions">
          ${hasCJK(s.address) ? `<button class="chip drv" type="button" data-drv="${id}">${ico("car")} Montrer au chauffeur</button>` : ""}
          <button class="chip" type="button" data-fly="${id}">${ico("pin")} Sur la carte</button>
          <a class="chip" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">Google Maps ${ico("out")}</a>
          <a class="chip" href="https://maps.apple.com/?q=${q}&ll=${s.lat},${s.lng}" target="_blank" rel="noopener">Plans ${ico("out")}</a>
        </div>
      </div>
    </li>`;
  }

  const wrap = $("#countries");
  planned.forEach((c) => {
    const cn = (c.nights || []).reduce((a, n) => a + n[1], 0);
    const sec = document.createElement("section");
    sec.className = "country";
    sec.style.setProperty("--lc", LINE[c.id]);
    sec.setAttribute("aria-labelledby", "c-" + c.id);
    sec.innerHTML = `<div class="country-head"><h2 id="c-${c.id}">${esc(c.name)}</h2>
      <p>${fmt(c.from, { day: "numeric" })} → ${fmt(c.to, { day: "numeric", month: "long" })} · ${cn} nuit${cn > 1 ? "s" : ""}</p></div>`;
    const ol = document.createElement("ol");
    ol.className = "days";
    (c.days || []).forEach((d0) => {
      const d = dayBy[d0.key];
      const idx = days.indexOf(d);
      const li = document.createElement("li");
      li.className = "day";
      li.id = "day-" + d.key;
      if (d.sleep === "Train de nuit") li.classList.add("night-after");
      if (!d.sleep && !d.stops.length) li.classList.add("flight");
      if (d.key === todayKey) li.classList.add("today");
      if (phase === "after" || (todayIdx >= 0 && idx < todayIdx)) li.classList.add("past");
      const sleep = d.sleep === "Train de nuit" ? `${ico("night")} Nuit en train`
        : d.sleep ? `${ico("bed")} ${esc(d.sleep)}`
        : `${ico("plane")} ${idx === 0 ? "Nuit en vol" : "Vol retour"}`;
      const dLegs = (legsByDay[d.key] || []).map((g) => `<li class="leg">
          <span class="leg-ico ${g.mode}">${ico(MODES[g.mode].ico)}</span>
          <div><b>${esc(g.label)}${g.optional ? " (option)" : ""}</b><span>${esc(g.info)}</span>
          ${g.gmaps ? `<a href="${g.gmaps}" target="_blank" rel="noopener">Horaires et billets ${ico("out")}</a>` : ""}</div></li>`).join("");
      const opts = (d.options || []);
      li.innerHTML = `<div class="rail" aria-hidden="true"><span class="dot"></span></div>
        <div class="day-body">
          <button class="day-head" type="button" aria-expanded="false" aria-controls="p-${d.key}">
            <span class="d-date"><b>${parseDate(d.date).getDate()}</b><span>${fmt(d.date, { weekday: "short" }).replace(".", "")}</span></span>
            <span class="d-main">
              <span class="d-meta">${d.key === todayKey ? '<span class="today-tag">Aujourd’hui</span>' : ""}<span>${esc(d.key)}</span><span class="sleep">${sleep}</span></span>
              <span class="d-title">${esc(d.title)}</span>
            </span>
            ${ico("chev", "chev")}
          </button>
          <div class="day-panel" id="p-${d.key}" hidden>
            <p class="sum">${esc(d.summary)}</p>
            ${dLegs ? `<ul class="legs">${dLegs}</ul>` : ""}
            ${d.stops.length ? `<ol class="stops">${d.stops.map((s, i) => stopHTML(d, s, i, false)).join("")}</ol>` : ""}
            ${opts.length ? `<h4 class="opt-h">En option</h4><ol class="stops opt">${opts.map((s, i) => stopHTML(d, s, i, true)).join("")}</ol>` : ""}
          </div>
        </div>`;
      $(".day-head", li).addEventListener("click", () => toggleDay(d.key));
      ol.appendChild(li);
    });
    sec.appendChild(ol);
    wrap.appendChild(sec);
  });

  function toggleDay(key, force) {
    const li = document.getElementById("day-" + key);
    if (!li) return;
    const head = $(".day-head", li), panel = $(".day-panel", li);
    const open = force != null ? force : head.getAttribute("aria-expanded") !== "true";
    head.setAttribute("aria-expanded", String(open));
    panel.hidden = !open;
    if (open) setActive(key);
  }
  function openDay(key, o) {
    o = o || {};
    if (!wide.matches) go("days");
    toggleDay(key, true);
    if (o.scroll) document.getElementById("day-" + key)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---------- Carte ----------
  const mapOK = typeof window.L !== "undefined";
  let map = null;
  const dayLayers = {};
  const markerById = {};
  let allBounds = null;
  let fitted = false, pendingFly = null;
  // La barre de légende recouvre le bas de la carte : on en tient compte pour cadrer.
  const pad = () => ({ paddingTopLeft: [36, 36], paddingBottomRight: [36, wide.matches ? 110 : 150] });
  const LINE_HEX = {};
  ["tw", "cn", "hk"].forEach((k) => (LINE_HEX[k] = getComputedStyle(document.documentElement).getPropertyValue("--" + k).trim()));
  const FLIGHT_HEX = getComputedStyle(document.documentElement).getPropertyValue("--flight").trim();
  const STYLE = {
    hsr: { weight: 4.5, dashArray: null },
    train: { weight: 4, dashArray: "9 7" },
    bus: { weight: 4, dashArray: "3 7" },
    night: { weight: 5, dashArray: "0.1 9" },
    plane: { weight: 2, dashArray: "6 7" },
  };

  if (mapOK) {
    map = L.map("map", { zoomControl: false, attributionControl: true }).setView([24, 112], 5);
    L.control.zoom({ position: "topright" }).addTo(map);
    // Fond gris clair Esri, noms de lieux en caractères latins.
    const esri = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/";
    L.tileLayer(esri + "World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, attribution: "Fond © Esri, HERE, Garmin, OpenStreetMap" }).addTo(map);
    L.tileLayer(esri + "World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16 }).addTo(map);
    allBounds = L.latLngBounds([]);

    const pinIcon = (country, label, opt) => L.divIcon({
      className: "",
      html: `<div class="pin${opt ? " opt" : ""}" style="--lc:${LINE[country]}">${label}</div>`,
      iconSize: [26, 26], iconAnchor: [13, 13], popupAnchor: [0, -14],
    });

    days.forEach((d) => {
      const lay = { markers: [], lines: [], bounds: L.latLngBounds([]) };
      const add = (s, i, opt) => {
        const id = `${d.key}-${opt ? "o" : "s"}${i}`;
        const m = L.marker([s.lat, s.lng], { icon: pinIcon(d.country, opt ? "+" : s.order, opt), riseOnHover: true, keyboard: true, title: s.name })
          .bindPopup(`<div class="pop"><div class="pop-day">${esc(d.key)} · ${esc(fmt(d.date, { weekday: "short", day: "numeric", month: "short" }))}${s.time ? " · " + esc(s.time) : ""}${opt ? " · option" : ""}</div>
            <div class="pop-name">${esc(s.name)}</div>
            ${hasCJK(s.address) ? `<p lang="zh">${esc(s.address)}</p>` : ""}
            <p>${hasCJK(s.address) ? `<button class="chip drv" type="button" data-drv="${id}">${ico("car")} Chauffeur</button> ` : ""}<a href="#day-${d.key}" data-open="${d.key}">Voir la journée</a></p></div>`, { maxWidth: 280 })
          .addTo(map);
        m.on("click", () => setActive(d.key, { noFly: true }));
        markerById[id] = m;
        lay.markers.push(m);
        lay.bounds.extend([s.lat, s.lng]);
        allBounds.extend([s.lat, s.lng]);
      };
      d.stops.forEach((s, i) => add(s, i, false));
      (d.options || []).forEach((s, i) => add(s, i, true));
      if (d.center) lay.bounds.extend(d.center);
      dayLayers[d.key] = lay;
    });

    legs.forEach((g) => {
      const st = STYLE[g.mode] || STYLE.train;
      const color = g.mode === "plane" ? FLIGHT_HEX : LINE_HEX[g.country];
      const line = L.polyline(g.path, { color, weight: st.weight, dashArray: st.dashArray, opacity: g.optional ? 0.45 : 0.9, lineCap: "round", lineJoin: "round" })
        .bindPopup(`<div class="pop"><div class="pop-day">${MODES[g.mode].label}${g.optional ? " · option" : ""}</div>
          <div class="pop-name">${esc(g.label)}</div><p>${esc(g.info)} Tracé indicatif.</p>
          ${g.gmaps ? `<a href="${g.gmaps}" target="_blank" rel="noopener">Horaires et billets</a>` : ""}</div>`)
        .addTo(map);
      line._base = st.weight;
      const lay = dayLayers[g.day];
      if (lay) { lay.lines.push(line); g.path.forEach((p) => lay.bounds.extend(p)); }
      g.path.forEach((p) => allBounds.extend(p));
    });
    ensureFit();
  } else {
    $("#map").innerHTML = '<p class="map-off">La carte n’a pas pu se charger (pas de connexion ?). Tout le programme reste disponible dans l’onglet Programme.</p>';
  }

  const swatch = (mode) => {
    const st = STYLE[mode];
    const col = mode === "plane" ? "var(--flight)" : "var(--ink)";
    return `<svg viewBox="0 0 26 8" aria-hidden="true"><line x1="2" y1="4" x2="24" y2="4" stroke="${col}" stroke-width="${Math.min(st.weight, 4)}" stroke-linecap="round" ${st.dashArray ? `stroke-dasharray="${mode === "night" ? "0.1 5" : mode === "plane" ? "4 3" : "6 4"}"` : ""}/></svg>`;
  };
  $("#legend").innerHTML = ["hsr", "train", "night", "plane"].map((m) => `<span>${swatch(m)}${MODES[m].label}</span>`).join("");
  $("#show-all").innerHTML = `${ico("route")} Tout le parcours`;
  $("#show-all").addEventListener("click", () => {
    activeKey = null;
    $$(".day.is-active").forEach((n) => n.classList.remove("is-active"));
    if (!map) return;
    $$(".pin").forEach((p) => p.classList.remove("dim", "on"));
    Object.values(dayLayers).forEach((lay) => lay.lines.forEach((l) => l.setStyle({ weight: l._base })));
    map.flyToBounds(allBounds, Object.assign(pad(), { duration: 0.8 }));
  });

  function mapVisible() { return !!map && map.getContainer().offsetWidth > 0; }
  function ensureFit() {
    if (fitted || !mapVisible()) return;
    map.invalidateSize();
    map.fitBounds(allBounds, pad());
    fitted = true;
  }

  let activeKey = null;
  function setActive(key, o) {
    o = o || {};
    activeKey = key;
    $$(".day").forEach((n) => n.classList.toggle("is-active", n.id === "day-" + key));
    if (!map) return;
    Object.entries(dayLayers).forEach(([k, lay]) => {
      const on = k === key;
      lay.markers.forEach((m) => {
        const p = m.getElement() && m.getElement().querySelector(".pin");
        if (p) { p.classList.toggle("dim", !on); p.classList.toggle("on", on); }
        m.setZIndexOffset(on ? 1000 : 0);
      });
      lay.lines.forEach((l) => l.setStyle({ weight: on ? l._base + 2 : l._base }));
    });
    const lay = dayLayers[key];
    if (o.noFly || !lay || !lay.bounds.isValid()) return;
    if (!mapVisible()) { pendingFly = key; return; }
    pendingFly = null;
    fitted = true;
    const b = lay.bounds;
    if (b.getNorthEast().equals(b.getSouthWest())) map.flyTo(b.getCenter(), 11, { duration: 0.8 });
    else map.flyToBounds(b, Object.assign(pad(), { maxZoom: 14, duration: 0.8 }));
  }

  // ---------- Onglets ----------
  const tabs = { days: ["list", "Programme"], map: ["map", "Carte"], bookings: ["ticket", "À réserver"] };
  $$(".tabbar button").forEach((b) => {
    const [i, l] = tabs[b.dataset.go];
    b.innerHTML = `${ico(i)}<span>${l}</span>${b.dataset.go === "bookings" ? '<span class="badge" hidden></span>' : ""}`;
    b.addEventListener("click", () => go(b.dataset.go, true));
  });
  function go(view, user) {
    if (document.body.dataset.view === view) { if (user) window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    document.body.dataset.view = view;
    $$(".tabbar button").forEach((b) => (b.dataset.go === view ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current")));
    if (view === "map" && map) setTimeout(() => {
      map.invalidateSize();
      if (pendingFly) setActive(pendingFly); else ensureFit();
    }, 0);
    if (user && view !== "map") window.scrollTo(0, 0);
  }

  // ---------- Délégation : chauffeur, carte, ouvrir la journée ----------
  const dlg = $("#driver");
  $("#drv-close").innerHTML = `${ico("close")} Fermer`;
  document.addEventListener("click", (e) => {
    const drv = e.target.closest("[data-drv]");
    if (drv) {
      const r = stopRegistry[drv.dataset.drv];
      if (!r) return;
      $("#drv-addr").textContent = r.s.address;
      $("#drv-name").textContent = r.s.name;
      dlg.style.setProperty("--lc", DEEP[r.d.country]);
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      return;
    }
    const fly = e.target.closest("[data-fly]");
    if (fly && map) {
      const r = stopRegistry[fly.dataset.fly];
      const m = markerById[fly.dataset.fly];
      pendingFly = null;
      fitted = true;
      if (!wide.matches) go("map");
      setActive(r.d.key, { noFly: true });
      setTimeout(() => { map.invalidateSize(); map.flyTo([r.s.lat, r.s.lng], 15, { duration: 0.8 }); if (m) setTimeout(() => m.openPopup(), 850); }, 30);
      return;
    }
    const open = e.target.closest("[data-open]");
    if (open) { e.preventDefault(); if (map) map.closePopup(); openDay(open.dataset.open, { scroll: true }); }
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  // ---------- Réservations ----------
  const bkWrap = $("#bookings");
  const hide = $("#hide-done");
  hide.checked = !!store.get("asie2027-hide-done");
  bkWrap.classList.toggle("hide-done", hide.checked);
  hide.addEventListener("change", () => { bkWrap.classList.toggle("hide-done", hide.checked); store.set("asie2027-hide-done", hide.checked); });
  function renderCount() {
    const n = bookings.filter(isDone).length;
    $("#bk-count").textContent = `${n} sur ${bookings.length} réglé${n > 1 ? "s" : ""}`;
    renderStatus();
  }
  planned.forEach((c) => {
    const list = bookings.filter((b) => b.country === c.id);
    if (!list.length) return;
    const g = document.createElement("section");
    g.className = "bk-group";
    g.style.setProperty("--lc", LINE[c.id]);
    g.innerHTML = `<h3>${esc(c.name)}</h3>`;
    const ul = document.createElement("ul");
    ul.className = "bk-list";
    list.forEach((b) => {
      const li = document.createElement("li");
      li.className = "booking" + (isDone(b) ? " done" : "");
      li.innerHTML = `<label><input type="checkbox" ${isDone(b) ? "checked" : ""} ${b.booked ? "disabled" : ""}>
        <span class="box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${P.check}"/></svg></span>
        <span><span class="bk-what">${esc(b.what)}</span><span class="bk-meta">${esc(b.when)} · ${esc(b.where)}</span></span></label>`;
      $("input", li).addEventListener("change", (e) => {
        done[b.id] = e.target.checked;
        li.classList.toggle("done", e.target.checked);
        store.set("asie2027-bookings", done);
        renderCount();
      });
      ul.appendChild(li);
    });
    g.appendChild(ul);
    bkWrap.appendChild(g);
  });
  renderCount();

  // ---------- Pied de page ----------
  $("#foot").innerHTML = `<p>${esc(T.note)}</p><p>Tracés de trajets indicatifs : les liens « Horaires et billets » donnent les vrais horaires.</p>`;

  // ---------- Ouverture ----------
  if (todayKey) setTimeout(() => openDay(todayKey, { scroll: true }), 300);
  else if (location.hash.startsWith("#day-")) openDay(location.hash.slice(5), { scroll: true });

  // ---------- Hors connexion ----------
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
