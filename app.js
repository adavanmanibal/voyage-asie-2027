(function () {
  "use strict";
  const T = window.TRIP;
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const linkify = (s) => esc(s).replace(/(https?:\/\/[^\s)]+)/g, '<a href="$1" target="_blank" rel="noopener">lien</a>');
  const parseDate = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const fmt = (s, opts) => parseDate(s).toLocaleDateString("fr-FR", opts);
  const MODES = {
    hsr: { label: "TGV", icon: "🚄", color: getCss("--hsr") },
    bus: { label: "Bus", icon: "🚌", color: getCss("--bus") },
    train: { label: "Train", icon: "🚂", color: getCss("--train") },
    night: { label: "Train de nuit", icon: "🌙", color: getCss("--night") },
    plane: { label: "Avion", icon: "✈️", color: getCss("--plane") },
  };
  const legLink = (g, text) => g.gmaps ? `<a href="${g.gmaps}" target="_blank" rel="noopener">${text}</a>` : "";
  function getCss(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }
  const gmapsPlace = (s) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(s.address || s.name);

  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } },
  };

  // ---------- Hero ----------
  document.title = T.title + " · " + T.subtitle;
  $("#eyebrow").textContent = fmt(T.departure, { day: "numeric", month: "long" }) + " → " + fmt(T.returnDate, { day: "numeric", month: "long", year: "numeric" });
  $("#title").textContent = T.title;
  $("#subtitle").textContent = T.subtitle;

  (function countdown() {
    const now = new Date();
    const dep = parseDate(T.departure);
    const ret = parseDate(T.returnDate);
    const day = 86400000;
    const box = (n, l) => `<div class="cd-box"><b>${n}</b><span>${l}</span></div>`;
    let html;
    if (now < dep) {
      const d = Math.ceil((dep - now) / day);
      html = box(d, d > 1 ? "jours avant le départ" : "jour avant le départ");
    } else if (now <= ret) {
      html = box(Math.floor((now - dep) / day) + 1, "jour de voyage");
    } else {
      html = box("✓", "voyage terminé");
    }
    const total = Math.round((ret - dep) / day) + 1;
    html += box(total, "jours au total") + box(T.countries.length, "destinations");
    $("#countdown").innerHTML = html;
  })();

  // Tous les pays "planned" sont fusionnés : ajouter la Chine suffit à l'afficher.
  const planned = T.countries.filter((c) => c.status === "planned");
  const tw = {
    days: planned.flatMap((c) => c.days || []),
    legs: planned.flatMap((c) => c.legs || []),
    nights: planned.flatMap((c) => c.nights || []),
    bookings: planned.flatMap((c) => c.bookings || []),
  };
  const countriesNav = $("#countries");
  T.countries.forEach((c) => {
    const chip = el("span", "country" + (c.status === "planned" ? " on" : "") + (c.status === "soon" ? " soon" : ""),
      `${esc(c.name)} <small>${c.status === "soon" ? "à venir" : fmt(c.from, { day: "numeric" }) + "–" + fmt(c.to, { day: "numeric", month: "short" })}</small>`);
    countriesNav.appendChild(chip);
  });

  // ---------- Map ----------
  const map = L.map("map", { zoomControl: false, scrollWheelZoom: true }).setView([23.7, 120.95], 7);
  L.control.zoom({ position: "topright" }).addTo(map);
  // Fond Esri : noms de lieux en caractères latins (OpenStreetMap les affiche en chinois).
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 18,
    attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, USGS, OpenStreetMap contributors',
  }).addTo(map);

  const dayLayers = {}; // key -> {markers:[], lines:[], bounds}
  const allBounds = L.latLngBounds([]);

  function pinIcon(color, label, opt) {
    return L.divIcon({
      className: "",
      html: `<div class="pin${opt ? " opt" : ""}" style="--c:${color}"><span>${label}</span></div>`,
      iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -26],
    });
  }

  tw.days.forEach((d) => {
    const layer = { markers: [], lines: [], bounds: L.latLngBounds([]) };
    const add = (s, opt) => {
      const m = L.marker([s.lat, s.lng], { icon: pinIcon(d.color, opt ? "+" : s.order, opt), riseOnHover: true })
        .bindPopup(`<div class="pop"><div class="pop-day" style="color:${d.color}">${esc(d.key)} · ${esc(s.time || "")}${opt ? " · option" : ""}</div>
          <div class="pop-name">${esc(s.name)}</div><p class="pop-info">${linkify(s.info)}</p>
          <a href="${gmapsPlace(s)}" target="_blank" rel="noopener">Ouvrir dans Google Maps ↗</a></div>`, { maxWidth: 300 })
        .addTo(map);
      m.on("click", () => setActive(d.key, false));
      layer.markers.push(m);
      layer.bounds.extend([s.lat, s.lng]);
      allBounds.extend([s.lat, s.lng]);
    };
    d.stops.forEach((s) => add(s, false));
    (d.options || []).forEach((s) => add(s, true));
    if (d.center) layer.bounds.extend(d.center);
    dayLayers[d.key] = layer;
  });

  tw.legs.forEach((g) => {
    const mode = MODES[g.mode];
    const line = L.polyline(g.path, {
      color: mode.color, weight: 4, opacity: g.optional ? 0.45 : 0.85, dashArray: g.mode === "hsr" ? null : "8 8", lineCap: "round",
    }).bindPopup(`<div class="pop"><div class="pop-day">${mode.icon} ${mode.label}${g.optional ? " · option" : ""}</div>
        <div class="pop-name">${esc(g.label)}</div><p class="pop-info">${esc(g.info)}<br><em>Tracé indicatif.</em></p>
        ${legLink(g, "Itinéraire réel ↗")}</div>`).addTo(map);
    const lay = dayLayers[g.day];
    if (lay) { lay.lines.push(line); g.path.forEach((p) => lay.bounds.extend(p)); }
    g.path.forEach((p) => allBounds.extend(p));
  });

  $("#legend").innerHTML = Object.values(MODES)
    .map((m) => `<span><i style="border-color:${m.color};${m === MODES.hsr ? "border-top-style:solid" : ""}"></i>${m.icon} ${m.label}</span>`).join("");

  const fitAll = () => map.fitBounds(allBounds, { padding: [40, 40] });
  fitAll();

  // ---------- Nights + stats ----------
  const nightColors = {};
  tw.days.forEach((d) => { if (d.sleep && d.stops.length && !nightColors[d.sleep]) nightColors[d.sleep] = d.color; });
  const totalNights = tw.nights.reduce((a, n) => a + n[1], 0);
  const nightDays = tw.days.filter((d) => d.sleep);
  // Une ligne par pays, sinon les segments d'une nuit deviennent illisibles.
  let dayCursor = 0;
  planned.forEach((c) => {
    const cNights = c.nights || [];
    if (!cNights.length) return;
    const total = cNights.reduce((a, n) => a + n[1], 0);
    const row = el("div", "nights-row", `<div class="nights-label">${esc(c.flag || "")} ${esc(c.name)} <span>${total} nuit${total > 1 ? "s" : ""}</span></div>`);
    const bar = el("div", "nights");
    cNights.forEach(([place, n]) => {
      const firstDay = nightDays[dayCursor];
      const label = place === "Train de nuit" ? "🌙 Train" : place;
      const seg = el("div", "night", `<b>${esc(label)}</b><span>${n} nuit${n > 1 ? "s" : ""}</span>`);
      seg.style.flex = n;
      seg.style.background = nightColors[place] || "#64748b";
      seg.title = place + " · " + n + " nuit(s)";
      const key = firstDay && firstDay.key;
      seg.addEventListener("click", () => key && setActive(key, true));
      bar.appendChild(seg);
      dayCursor += n;
    });
    row.appendChild(bar);
    $("#nights").appendChild(row);
  });
  const nStops = tw.days.reduce((a, d) => a + d.stops.length, 0);
  const nLegs = tw.legs.filter((g) => !g.optional).length;
  $("#stats").innerHTML = [
    [tw.days.filter((d) => d.stops.length).length, "jours sur place"],
    [totalNights, "nuits"],
    [nStops, "étapes"],
    [nLegs, "trajets"],
  ].map(([b, s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join("");

  // ---------- Timeline ----------
  const tl = $("#timeline");
  tw.days.forEach((d) => {
    const li = el("li", "day");
    li.id = "day-" + d.key;
    li.style.setProperty("--c", d.color);
    const dt = parseDate(d.date);
    const badge = `<div class="day-badge"><div><b>${dt.getDate()}</b><span>${dt.toLocaleDateString("fr-FR", { month: "short" }).replace(".", "")}</span></div></div>`;
    const stops = d.stops.map((s) => `
      <li class="stop" data-lat="${s.lat}" data-lng="${s.lng}">
        <div class="stop-num">${s.order}</div>
        <div><span class="stop-name">${esc(s.name)}</span><span class="stop-time">${esc(s.time)}</span>
          <p class="stop-info">${linkify(s.info)}</p>
          <a href="${gmapsPlace(s)}" target="_blank" rel="noopener">Google Maps ↗</a></div>
      </li>`).join("");
    const legs = tw.legs.filter((g) => g.day === d.key).map((g) => `
      <div class="leg${g.optional ? " optional" : ""}"><div class="leg-ico">${MODES[g.mode].icon}</div>
        <div><b>${esc(g.label)}${g.optional ? " (option)" : ""}</b><span>${esc(g.info)}</span><br>
        ${legLink(g, "Itinéraire et horaires ↗")}</div></div>`).join("");
    const opts = (d.options || []).length ? `<div class="options"><h4>En option</h4><ul class="stops" style="display:block">${d.options.map((s) => `
      <li class="stop" data-lat="${s.lat}" data-lng="${s.lng}"><div class="stop-num opt">+</div>
        <div><span class="stop-name">${esc(s.name)}</span><span class="stop-time">${esc(s.time)}</span>
        <p class="stop-info">${linkify(s.info)}</p></div></li>`).join("")}</ul></div>` : "";
    li.innerHTML = `${badge}
      <div class="card">
        <div class="card-top"><span class="date">${esc(d.key)} · ${fmt(d.date, { weekday: "long", day: "numeric", month: "long" })}</span>
          ${d.sleep ? `<span class="sleep">${d.sleep === "Train de nuit" ? "🌙" : "🛏"} ${esc(d.sleep)}</span>` : `<span class="sleep">✈️ En route</span>`}</div>
        <h3>${esc(d.title)}</h3>
        <p class="sum">${esc(d.summary)}</p>
        ${d.stops.length ? `<span class="expand-hint">${d.stops.length} étapes · voir le détail</span>` : ""}
        <ul class="stops">${stops}</ul>
        <div class="legs">${legs}</div>
        ${opts}
      </div>`;
    li.querySelector(".card").addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const stop = e.target.closest(".stop");
      if (stop && li.classList.contains("active")) {
        map.flyTo([+stop.dataset.lat, +stop.dataset.lng], 15, { duration: 0.8 });
        return;
      }
      setActive(d.key, false);
    });
    tl.appendChild(li);
  });

  let activeKey = null;
  function setActive(key, scroll) {
    if (activeKey === key && !scroll) return;
    activeKey = key;
    document.querySelectorAll(".day").forEach((n) => n.classList.toggle("active", n.id === "day-" + key));
    Object.entries(dayLayers).forEach(([k, lay]) => {
      const on = k === key;
      lay.markers.forEach((m) => { const p = m.getElement()?.querySelector(".pin"); if (p) p.classList.toggle("dim", !on); m.setZIndexOffset(on ? 1000 : 0); });
      lay.lines.forEach((l) => l.setStyle({ weight: on ? 6 : 3 }));
    });
    const lay = dayLayers[key];
    if (lay && lay.bounds.isValid()) {
      const b = lay.bounds;
      if (b.getNorthEast().equals(b.getSouthWest())) map.flyTo(b.getCenter(), 10, { duration: 0.9 });
      else map.flyToBounds(b, { padding: [50, 50], maxZoom: 14, duration: 0.9 });
    }
    if (scroll) document.getElementById("day-" + key)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  $("#show-all").addEventListener("click", () => {
    activeKey = null;
    document.querySelectorAll(".day").forEach((n) => n.classList.remove("active"));
    document.querySelectorAll(".pin").forEach((p) => p.classList.remove("dim"));
    Object.values(dayLayers).forEach((lay) => lay.lines.forEach((l) => l.setStyle({ weight: 4 })));
    fitAll();
  });

  // ---------- Bookings ----------
  const done = store.get("asie2027-bookings") || {};
  tw.bookings.forEach((b) => {
    const isDone = b.booked || done[b.id];
    const li = el("li", "booking" + (isDone ? " done" : ""));
    li.innerHTML = `<input type="checkbox" id="bk-${b.id}" ${isDone ? "checked" : ""} ${b.booked ? "disabled" : ""}>
      <label for="bk-${b.id}"><b>${esc(b.what)}</b><span>${esc(b.when)} · ${esc(b.where)}</span></label>`;
    li.querySelector("input").addEventListener("change", (e) => {
      done[b.id] = e.target.checked;
      li.classList.toggle("done", e.target.checked);
      store.set("asie2027-bookings", done);
    });
    $("#bookings").appendChild(li);
  });

  // ---------- Next countries ----------
  const soon = T.countries.filter((c) => c.status === "soon");
  if (!soon.length) $("#next-block").hidden = true;
  soon.forEach((c) => {
    $("#next").appendChild(el("div", "next-card", `<h3>${esc(c.name)}</h3>
      <div class="when">${fmt(c.from, { day: "numeric", month: "long" })} → ${fmt(c.to, { day: "numeric", month: "long" })}</div>
      <p>${esc(c.summary || "")}</p><span class="tag">à venir</span>`));
  });

  $("#foot").innerHTML = `${esc(T.note)}<br>Tracés de trajets indicatifs : utilisez les liens « Itinéraire » pour les horaires réels. Fond de carte © Esri.`;
})();
