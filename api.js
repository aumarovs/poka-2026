// Связь с хранилищем стикеров: Apps Script или демо-режим в localStorage.
(() => {
  const url = window.BYE_API;
  const demo = !url;
  const STORE = 'bye2026-demo';
  const load = () => JSON.parse(localStorage.getItem(STORE) || '[]');
  const save = list => localStorage.setItem(STORE, JSON.stringify(list));

  const fake = {
    add(m) {
      const list = load();
      if (!list.some(n => n.id === m.id)) list.push({ id: m.id, c: m.c, t: m.t, ts: Date.now() });
      save(list);
    },
    list: () => load(),
    hide(m) { save(load().map(n => n.id === m.id ? { ...n, h: m.on ? 1 : 0 } : n)); },
    clear() { save([]); },
  };

  // text/plain и без cookies: запрос не требует CORS-preflight
  // и не зависит от того, в какие аккаунты Google вошёл гость.
  async function call(a, data = {}, tries = 1) {
    if (demo) return { ok: true, notes: fake[a](data) };
    for (let i = 1; ; i++) {
      const stop = new AbortController();
      const timer = setTimeout(() => stop.abort(), 20000);
      try {
        const r = await fetch(url, {
          method: 'POST', credentials: 'omit', signal: stop.signal,
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ a, ...data }),
        });
        const j = await r.json();
        if (!j.ok) throw Object.assign(new Error(j.error || 'error'), { final: true });
        return j;
      } catch (e) {
        if (e.final || i >= tries) throw e;
        await new Promise(ok => setTimeout(ok, 700 * i + Math.random() * 600));
      } finally { clearTimeout(timer); }
    }
  }
  window.bye = { call, demo };
})();
