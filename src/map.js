/* E7gezly map: Leaflet with three Google-style views (Default, Satellite, Terrain),
   a demand sign on every district, and live layers. When tile imagery cannot load
   (the claude.ai preview blocks outside images) it falls back to an offline sketch
   of Cairo drawn as vectors, so the map always works. */
window.E7Map = (function () {
  const D = window.E7DATA;
  let A, map, tiles = null, tileOverlay = null, online = false, sketchMode = false, sketch = null;
  const LIVE = 'https://michaelhenr.github.io/E7gezly/';
  let noteClosed = false, plLayer, hsLayer, heatLayer, liveLayer, mineLayer, reqLayer, meLayer, sel = null, walk = null;
  const st = { view: 'default', heat: true, live: true, mine: true, places: true, type: 'all' };
  const TILE = {
    default: { u: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', a: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors', o: { maxZoom: 19 } },
    satellite: { u: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', a: 'Imagery &copy; Esri, Maxar, Earthstar Geographics', o: { maxZoom: 19 },
      labels: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}' },
    terrain: { u: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', a: 'Map &copy; Esri, HERE, Garmin, OpenStreetMap contributors', o: { maxZoom: 19 } }
  };
  const total = h => Object.values(h.d).reduce((a, b) => a + b, 0);
  const top = h => Object.entries(h.d).sort((a, b) => b[1] - a[1])[0][0];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const km = (a, b) => map.distance(a, b) / 1000;

  function init(api) {
    A = api;
    map = L.map('mapbox', { zoomControl: false, attributionControl: true, minZoom: 9, maxZoom: 18, worldCopyJump: false })
      .setView(D.center, D.zoom);
    map.attributionControl.setPrefix('');
    plLayer = L.layerGroup().addTo(map); hsLayer = L.layerGroup().addTo(map); heatLayer = L.layerGroup().addTo(map);
    liveLayer = L.layerGroup().addTo(map); mineLayer = L.layerGroup().addTo(map); reqLayer = L.layerGroup().addTo(map); meLayer = L.layerGroup().addTo(map);
    map.on('zoomend', zoomClass); zoomClass();
    map.on('click', () => closeSheet());
    setView('default', true);
    bindUI();
    refresh();
  }
  function zoomClass() { const z = map.getZoom(); const el = document.getElementById('mapbox'); el.classList.toggle('z-lo', z < 12); el.classList.toggle('z-mid', z < 14); el.classList.toggle('z-hi', z >= 14); }

  /* ---------- base views ---------- */
  function setView(v, first) {
    st.view = v;
    document.getElementById('mapbox').dataset.view = v;
    if (sketchMode) { drawSketch(); paintViewButtons(); return; }
    if (tiles) map.removeLayer(tiles); if (tileOverlay) { map.removeLayer(tileOverlay); tileOverlay = null; }
    const T = TILE[v]; let fails = 0;
    tiles = L.tileLayer(T.u, Object.assign({ attribution: T.a, detectRetina: false, crossOrigin: false }, T.o)).addTo(map);
    tiles.bringToBack();
    if (T.labels) tileOverlay = L.tileLayer(T.labels, { maxZoom: 19, pane: 'overlayPane', opacity: .9 }).addTo(map);
    tiles.on('tileload', () => { online = true; });
    tiles.on('tileerror', () => { fails++; if (!online && fails >= 4) goSketch(); });
    if (first) setTimeout(() => { if (!online) goSketch(); }, 4000);
    paintViewButtons();
  }
  function goSketch() {
    if (sketchMode) return; sketchMode = true;
    if (tiles) { map.removeLayer(tiles); tiles = null; } if (tileOverlay) { map.removeLayer(tileOverlay); tileOverlay = null; }
    map.setMaxZoom(16);
    map.attributionControl.addAttribution('Offline sketch: simplified geometry');
    if (!noteClosed) document.getElementById('mapnote').hidden = false; const lk = document.getElementById('mlive'); if (lk) { lk.href = LIVE; lk.hidden = false; }
    drawSketch();
  }
  function drawSketch() {
    if (sketch) map.removeLayer(sketch);
    const S = D.sketch, v = st.view;
    const P = {
      default: { river: '#9fd0f5', island: '#e9f3dc', road: '#ffffff', casing: '#d8cfc0', ring: '#f7c86b', hill: null, label: '#5b4a3f' },
      satellite: { river: '#1f3d52', island: '#3f5a2f', road: '#d8cfa6', casing: '#3a3226', ring: '#e6d28c', hill: null, label: '#fff' },
      terrain: { river: '#8fc3e3', island: '#cfe3b5', road: '#f0b27a', casing: '#c9b79a', ring: '#e58f4a', hill: '#b99d72', label: '#4d3b2a' }
    }[v];
    sketch = L.layerGroup();
    if (P.hill) S.hills.forEach(h => h.r.forEach((r, i) => L.circle(h.c, { radius: r, color: P.hill, weight: 1, fillColor: P.hill, fillOpacity: .12 + i * .05, interactive: false }).addTo(sketch)));
    if (v === 'satellite') S.hills.forEach(h => L.circle(h.c, { radius: h.r[0], stroke: false, fillColor: '#8a7652', fillOpacity: .35, interactive: false }).addTo(sketch));
    S.roads.forEach(r => {
      L.polyline(r.p, { color: P.casing, weight: r.n === 'Ring Road' ? 9 : 7, opacity: .9, interactive: false }).addTo(sketch);
      L.polyline(r.p, { color: r.n === 'Ring Road' ? P.ring : P.road, weight: r.n === 'Ring Road' ? 5 : 3.5, interactive: false }).addTo(sketch);
    });
    L.polyline(S.nile, { color: P.river, weight: 16, lineCap: 'round', interactive: false }).addTo(sketch);
    L.polyline(S.nileWest, { color: P.river, weight: 7, interactive: false }).addTo(sketch);
    S.islands.forEach(p => L.polygon(p, { color: P.river, weight: 1, fillColor: P.island, fillOpacity: 1, interactive: false }).addTo(sketch));
    L.marker(S.pyramids, { interactive: false, icon: L.divIcon({ className: 'sk-pyr', html: '<svg viewBox="0 0 40 24" width="40" height="24"><path d="M2 22 14 4l12 18zM18 22 28 8l10 14z" fill="#e0b25c" stroke="#7a5a26"/></svg>', iconSize: [40, 24], iconAnchor: [20, 22] }) }).addTo(sketch);
    [['Nile', [30.0, 31.232]], ['Ring Road', [30.136, 31.28]], ['Mokattam', [30.012, 31.30]]].forEach(([n, ll]) =>
      L.marker(ll, { interactive: false, icon: L.divIcon({ className: 'sk-lbl', html: `<span style="color:${P.label}">${n}</span>`, iconSize: [90, 16], iconAnchor: [45, 8] }) }).addTo(sketch));
    sketch.addTo(map);
    sketch.eachLayer(l => l.bringToBack && l.bringToBack());
  }

  /* ---------- demand signs ---------- */
  function liveTotal(h) { const c = A.live().counts[h.id] || {}; return Object.values(c).reduce((a, b) => a + b, 0); }
  function drawHotspots() {
    hsLayer.clearLayers(); heatLayer.clearLayers();
    const LV = A.live(); const mx = Math.max(1, ...D.hotspots.map(h => liveTotal(h)));
    D.hotspots.forEach(h => {
      const lc = LV.counts[h.id] || {}; const lt = liveTotal(h);
      const ty = st.type !== 'all' ? st.type : (lt ? Object.entries(lc).sort((a, b) => b[1] - a[1])[0][0] : top(h));
      const n = st.type === 'all' ? lt : (lc[ty] || 0);
      const lvl = n === 0 ? 0 : n / mx > .66 ? 3 : n / mx > .33 ? 2 : 1;
      const c = A.color(ty);
      const html = `<div class="hs lv${lvl} ${n ? '' : 'est'}" style="--c:${c}"><b>${A.letter(ty)}</b><i>${n}</i></div><span class="hs-name">${esc(A.name(h))}</span>`;
      const m = L.marker(h.ll, { icon: L.divIcon({ className: 'hs-wrap', html, iconSize: [44, 44], iconAnchor: [22, 22] }), keyboard: true, title: A.name(h) + ': ' + A.typeName(ty) });
      m.on('click', e => { L.DomEvent.stopPropagation(e); openSheet(h); });
      m.addTo(hsLayer);
      if (st.heat && n) L.circle(h.ll, { radius: 500 + n / mx * 2500, stroke: false, fillColor: c, fillOpacity: .22, interactive: false }).addTo(heatLayer);
    });
  }
  const PL = () => D.places || [];
  const near = (ll, list, kmMax) => list.filter(p => km(p.ll, ll) < kmMax).sort((a, b) => km(a.ll, ll) - km(b.ll, ll));
  function districtOf(ll) { return D.hotspots.slice().sort((a, b) => km(a.ll, ll) - km(b.ll, ll))[0]; }
  function drawPlaces() {
    plLayer.clearLayers(); if (!st.places) return;
    PL().forEach(p => {
      if (st.type !== 'all' && st.type !== p.type) return;
      const m = L.marker(p.ll, { icon: L.divIcon({ className: 'pl-wrap', html: `<div class="pl" style="--c:${A.color(p.type)}">${A.letter(p.type)}</div><span class="pl-name">${esc(A.pname(p))}</span>`, iconSize: [26, 26], iconAnchor: [13, 13] }), title: p.en, zIndexOffset: 500 });
      m.on('click', e => { L.DomEvent.stopPropagation(e); openPlace(p); });
      m.addTo(plLayer);
    });
  }
  const gm = {
    search: p => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.en + ', Cairo') ,
    dir: ll => `https://www.google.com/maps/dir/?api=1&destination=${ll[0]},${ll[1]}`,
    pano: ll => `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${ll[0]},${ll[1]}`,
    view: () => { const c = map.getCenter(); return `https://www.google.com/maps/@${c.lat.toFixed(5)},${c.lng.toFixed(5)},${map.getZoom()}z`; },
    embed: (q, z) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${z}&output=embed`
  };
  const gIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>';
  function gLinks(name, ll) {
    return `<div class="glinks"><a class="gc" href="${name ? gm.search({ en: name }) : gm.dir(ll)}" target="_blank" rel="noopener">${gIcon}${A.t('openGM')}</a><a class="gc" href="${gm.dir(ll)}" target="_blank" rel="noopener">${A.t('directions')}</a><a class="gc" href="${gm.pano(ll)}" target="_blank" rel="noopener">${A.t('streetView')}</a></div>`;
  }
  function embed(q, z) { return sketchMode ? '' : `<iframe class="gmap" title="Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${gm.embed(q, z)}"></iframe>`; }
  function openPlace(p) {
    sel = p; const h = districtOf(p.ll); const wait = Math.round(h.wait * (p.type === 'hospital' || p.type === 'gov' ? 1.2 : .9));
    const role = A.role();
    document.getElementById('msheet').innerHTML = `<button class="x" id="mclose" aria-label="Close">×</button>
      <div class="row"><div class="ic" style="background:${A.color(p.type)}">${A.letter(p.type)}</div><div class="grow"><strong style="font-size:19px">${esc(A.pname(p))}</strong>
      <div class="mut">${A.typeName(p.type)} · ${esc(A.name(h))}</div></div></div>
      <div class="kpis"><div><b>${(A.live().counts[h.id] || {})[p.type] || 0}</b><span>${A.t(A.live().ok ? 'live7type' : 'local7')}</span></div><div><b>~${wait}′</b><span>${A.t('estHold')}</span></div><div><b>${D.hagezeen.filter(g => km(g.ll, p.ll) < 3).length}</b><span>${A.t('hzNear')}</span></div></div>
      ${embed(p.en + ', Cairo', 16)}
      <div class="acts">${role === 'req' ? `<button class="btn y" data-placehere="${esc(p.id)}">${A.t('holdHere')}</button>` : `<button class="btn y" data-earnhere="${h.id}">${A.t('jobsHere')}</button>`}</div>
      ${gLinks(p.en, p.ll)}
      <p class="mut" style="font-size:12px;margin:8px 0 0">${A.t('placeSrc')}</p>`;
    document.getElementById('msheet').hidden = false;
    document.getElementById('mclose').onclick = closeSheet;
    map.flyTo(p.ll, Math.max(map.getZoom(), 15), { duration: .6 });
  }
  function drawLive() {
    liveLayer.clearLayers(); reqLayer.clearLayers(); mineLayer.clearLayers();
    const role = A.role();
    if (st.live && role === 'req') D.hagezeen.forEach(g => {
      L.marker(g.ll, { icon: L.divIcon({ className: 'hz-wrap', html: `<div class="hz"><span></span>${esc(g.n)} ★${g.r}</div>`, iconSize: [90, 26], iconAnchor: [9, 13] }), interactive: false }).addTo(liveLayer);
    });
    if (st.live && role === 'hag') A.open().forEach(o => {
      const ll = A.where(o); if (!ll) return;
      const m = L.marker(ll, { icon: L.divIcon({ className: 'rq-wrap', html: `<div class="rq" style="--c:${A.color(o.type)}">${A.letter(o.type)} · ${o.base} ${A.t('egp')}</div>`, iconSize: [96, 30], iconAnchor: [48, 30] }) });
      m.on('click', e => { L.DomEvent.stopPropagation(e); A.focusJob(o.id); });
      m.addTo(reqLayer);
    });
    if (st.mine) A.mine().forEach(h => {
      const ll = A.where(h); if (!ll) return;
      L.marker(ll, { icon: L.divIcon({ className: 'mine-wrap', html: `<div class="mine">${A.t('mineShort')} · ${esc(h.from)}</div>`, iconSize: [90, 28], iconAnchor: [45, -14] }), interactive: false }).addTo(mineLayer);
    });
  }
  function startWalk() {
    stopWalk();
    walk = setInterval(() => { D.hagezeen.forEach(g => { g.ll = [g.ll[0] + (Math.random() - .5) * .0016, g.ll[1] + (Math.random() - .5) * .0016]; }); drawLive(); }, 3500);
  }
  function stopWalk() { if (walk) clearInterval(walk); walk = null; }

  /* ---------- sheet ---------- */
  function openSheet(h) {
    sel = h; const LV = A.live(), lc = LV.counts[h.id] || {}, tt = liveTotal(h), tp = top(h), mx = Math.max(1, ...Object.values(lc));
    const nNear = D.hagezeen.filter(g => km(g.ll, h.ll) < 3).length;
    const bars = Object.keys(h.d).map(k => [k, lc[k] || 0]).sort((a, b) => b[1] - a[1]).map(([k, v]) =>
      `<div class="bar"><span>${A.typeName(k)}</span><div><i style="width:${Math.round(v / mx * 100)}%;background:${A.color(k)}"></i></div><b>${v}</b></div>`).join('');
    const role = A.role();
    document.getElementById('msheet').innerHTML = `<button class="x" id="mclose" aria-label="Close">×</button>
      <div class="row"><div class="ic" style="background:${A.color(tp)}">${A.letter(tp)}</div><div class="grow"><strong style="font-size:19px">${esc(A.name(h))}</strong>
      <div class="mut">${A.t('typical')}: <b style="color:#fff">${A.typeName(tp)}</b></div></div></div>
      <div class="kpis"><div><b>${tt}</b><span>${A.t(LV.ok ? 'live7' : 'local7')}</span></div><div><b>${h.wait}′</b><span>${A.t('avgHold')}</span></div><div><b>${nNear}</b><span>${A.t('hzNear')}</span></div></div>
      ${bars}
      ${(() => { const ps = near(h.ll, PL(), 3.5).slice(0, 6); return ps.length ? `<h4 class="sh4">${A.t('realPlaces')}</h4><div class="plist">${ps.map(p => `<button data-plgo="${esc(p.id)}"><i style="background:${A.color(p.type)}">${A.letter(p.type)}</i><span>${esc(A.pname(p))}</span></button>`).join('')}</div>` : `<p class="mut" style="margin:8px 0 0">${A.t('venues')}: ${h.venues.map(esc).join(' · ')}</p>`; })()}
      ${embed(h.en + ', Cairo, Egypt', 14)}
      <div class="acts">${role === 'req' ? `<button class="btn y" data-here="${h.id}">${A.t('reqHere')}</button>` : `<button class="btn y" data-earnhere="${h.id}">${A.t('jobsHere')}</button>`}
</div>${gLinks(h.en + ', Cairo', h.ll)}
      <p class="mut" style="font-size:12px;margin:8px 0 0">${A.t(LV.ok ? 'liveNote' : 'localNote')}</p>`;
    document.getElementById('msheet').hidden = false;
    document.getElementById('mclose').onclick = closeSheet;
    map.flyTo(h.ll, Math.max(map.getZoom(), 13), { duration: .6 });
  }
  function closeSheet() { const s = document.getElementById('msheet'); if (s) s.hidden = true; sel = null; }

  /* ---------- controls ---------- */
  function paintViewButtons() {
    document.querySelectorAll('[data-mview]').forEach(b => b.classList.toggle('on', b.dataset.mview === st.view));
    const nxt = st.view === 'default' ? 'satellite' : 'default';
    const q = document.getElementById('mquick'); if (q) { q.dataset.mview = nxt; q.querySelector('span').textContent = A.t(nxt === 'default' ? 'vDefault' : 'vSatellite'); q.className = 'mquick th-' + nxt; }
  }
  function bindUI() {
    const wrap = document.getElementById('mapwrap');
    wrap.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.mview) { setView(b.dataset.mview); closeLayers(); return; }
      if (b.id === 'mnoteX') { document.getElementById('mapnote').hidden = true; noteClosed = true; return; }
      if (b.id === 'mlayers') { const p = document.getElementById('mlayerpanel'); p.hidden = !p.hidden; return; }
      if (b.id === 'mzin') return map.zoomIn(); if (b.id === 'mzout') return map.zoomOut();
      if (b.id === 'mloc') return locate();
      if (b.dataset.mov) { st[b.dataset.mov] = !st[b.dataset.mov]; b.classList.toggle('on', st[b.dataset.mov]); refresh(); return; }
      if (b.dataset.mtype) { st.type = b.dataset.mtype; document.querySelectorAll('[data-mtype]').forEach(x => x.classList.toggle('on', x === b)); drawHotspots(); drawPlaces(); return; }
      if (b.dataset.here) { const h = D.hotspots.find(x => x.id === b.dataset.here); A.requestHere(h, top(h)); return; }
      if (b.dataset.earnhere) { const h = D.hotspots.find(x => x.id === b.dataset.earnhere); A.earnHere(h); return; }
      if (b.dataset.plgo) { const p = PL().find(x => x.id === b.dataset.plgo); document.getElementById('msearch').value = ''; document.getElementById('mresults').hidden = true; if (p) openPlace(p); return; }
      if (b.dataset.placehere) { const p = PL().find(x => x.id === b.dataset.placehere); A.requestHere({ id: districtOf(p.ll).id, en: '', venues: [p.en] }, p.type, p.en); return; }
      if (b.id === 'mgm') { window.open(gm.view(), '_blank', 'noopener'); return; }
      if (b.dataset.hsgo) { const h = D.hotspots.find(x => x.id === b.dataset.hsgo); document.getElementById('msearch').value = ''; document.getElementById('mresults').hidden = true; openSheet(h); return; }
    });
    const inp = document.getElementById('msearch');
    inp.addEventListener('input', () => {
      const q = inp.value.trim().toLowerCase(); const r = document.getElementById('mresults');
      if (!q) { r.hidden = true; return; }
      const hits = D.hotspots.filter(h => (h.en + ' ' + h.ar + ' ' + h.venues.join(' ')).toLowerCase().includes(q)).slice(0, 4);
      const ph = PL().filter(p => (p.en + ' ' + (p.ar || '') + ' ' + (p.addr || '')).toLowerCase().includes(q)).slice(0, 6);
      r.innerHTML = hits.map(h => `<button data-hsgo="${h.id}"><b>${esc(A.name(h))}</b><span>${esc(h.venues[0])}</span></button>`).join('') + ph.map(p => `<button data-plgo="${esc(p.id)}"><b>${esc(A.pname(p))}</b><span>${A.typeName(p.type)} · ${esc(p.addr || '')}</span></button>`).join('') || `<p>${A.t('noMatch')}</p>`;
      r.hidden = false;
    });
  }
  function closeLayers() { document.getElementById('mlayerpanel').hidden = true; }
  function locate() {
    if (!navigator.geolocation) return A.toast(A.t('noLoc'));
    navigator.geolocation.getCurrentPosition(p => {
      const ll = [p.coords.latitude, p.coords.longitude]; meLayer.clearLayers();
      L.circleMarker(ll, { radius: 8, color: '#fff', weight: 3, fillColor: '#2f80ff', fillOpacity: 1 }).addTo(meLayer);
      L.circle(ll, { radius: p.coords.accuracy, stroke: false, fillColor: '#2f80ff', fillOpacity: .15 }).addTo(meLayer);
      map.flyTo(ll, 15);
    }, () => { A.toast(A.t('noLoc')); map.flyTo(D.center, D.zoom); }, { timeout: 6000 });
  }

  function liveBar() { const b = document.getElementById('mlivebar'); if (!b) return; const LV = A.live(); b.innerHTML = `<i class="dot ${LV.ok ? 'on' : ''}"></i>${esc(LV.ok ? A.t('liveBar', { n: LV.total, t: LV.at ? LV.at.toTimeString().slice(0, 5) : '' }) : A.t('localBar', { n: LV.total }))}`; }
  function refresh() { if (!map) return; drawHotspots(); drawPlaces(); drawLive(); liveBar(); }
  function show() { if (!map) return; setTimeout(() => { map.invalidateSize(); }, 30); if (A.role() === 'req') startWalk(); else stopWalk(); refresh(); }
  function hide() { stopWalk(); closeSheet(); }
  function hotspots() { const any = D.hotspots.some(h => liveTotal(h)); return D.hotspots.slice().sort((a, b) => any ? liveTotal(b) - liveTotal(a) : total(b) - total(a)); }
  function focus(h) { openSheet(h); }
  function dist(a, b) { const R = 6371, r = x => x * Math.PI / 180, dl = r(b[0] - a[0]), dn = r(b[1] - a[1]); const q = Math.sin(dl / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(q)); }
  return { init, show, hide, refresh, hotspots, total, top, focus, liveTotal, dist, state: st };
})();
