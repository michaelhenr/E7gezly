/* E7gezly live counts: every request made in the app is saved anonymously to Firestore
   (type, district, place name, day, server time; nothing personal) and the map shows the
   real number of requests per district and type over the last 7 days.
   Uses the Firestore REST API, so no SDK is needed. If Firestore can't be reached
   (offline, or inside the claude.ai preview), the app counts this device's requests instead. */
window.E7Live = (function () {
  const P = 'e7gezly-d67d1', KEY = 'AIzaSyAzCiPVwu3_z9MyIC9qPwcNaXa7EiTc3rQ';
  const BASE = `https://firestore.googleapis.com/v1/projects/${P}/databases/(default)/documents`;
  const st = { ok: false, tried: false, counts: {}, total: 0, at: null, err: null };
  const subs = [];
  const emit = () => subs.forEach(f => { try { f(st); } catch (e) {} });

  async function refresh() {
    const since = new Date(Date.now() - 7 * 864e5).toISOString();
    const body = { structuredQuery: { from: [{ collectionId: 'requests' }], select: { fields: [{ fieldPath: 'type' }, { fieldPath: 'hs' }] },
      where: { fieldFilter: { field: { fieldPath: 'ts' }, op: 'GREATER_THAN_OR_EQUAL', value: { timestampValue: since } } }, limit: 10000 } };
    try {
      const r = await fetch(`${BASE}:runQuery?key=${KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const rows = await r.json(); const c = {}; let n = 0;
      rows.forEach(x => { const f = x.document && x.document.fields; if (!f || !f.hs || !f.type) return; const hs = f.hs.stringValue, ty = f.type.stringValue;
        (c[hs] = c[hs] || {})[ty] = (c[hs][ty] || 0) + 1; n++; });
      Object.assign(st, { ok: true, counts: c, total: n, at: new Date(), err: null });
    } catch (e) { st.ok = false; st.err = String(e.message || e); }
    st.tried = true; emit(); return st;
  }
  async function add(req) {
    const id = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()).replace(/[^a-zA-Z0-9]/g, '').slice(0, 30);
    const name = `projects/${P}/databases/(default)/documents/requests/${id}`;
    const body = { writes: [{ update: { name, fields: { type: { stringValue: req.type }, hs: { stringValue: String(req.hs || 'other').slice(0, 40) },
      place: { stringValue: String(req.place || '').slice(0, 120) }, day: { stringValue: req.day } } },
      updateTransforms: [{ fieldPath: 'ts', setToServerValue: 'REQUEST_TIME' }], currentDocument: { exists: false } }] };
    try { const r = await fetch(`${BASE}:commit?key=${KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); return r.ok; }
    catch (e) { return false; }
  }
  return { refresh, add, state: st, on: f => subs.push(f) };
})();
