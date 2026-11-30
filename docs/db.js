/* =========================================================
   CAPA DE DATOS — la usan el menú del cliente y el panel del operador.
   Con FIREBASE_CONFIG lleno usa Firestore (en vivo, entre teléfonos).
   Vacío: MODO DEMO con localStorage (solo entre pestañas de este navegador).
   Colecciones:
     productos/{id}   precio, agotado, top, extra, tamanos  (cambios del operador)
     config/negocio   wifi, instagram, direccion, horario, telefono, mapa, tasaUSD
     pedidos/{id}     n, mesa, pax, name, phone, items, note, sub, total, estado, ts
     avisos/{id}      tipo (mesero|cuenta), mesa, name, pay, total, atendido, ts
     sugerencias/{id} stars, txt, mesa, ts
   ========================================================= */
(function () {
  const cfg = window.FIREBASE_CONFIG || {};
  const live = !!(cfg.apiKey && cfg.projectId);
  const V = "10.14.1", G = "https://www.gstatic.com/firebasejs/" + V + "/";
  const startOfDay = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const loadScript = src => new Promise((ok, ko) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => ko(new Error("No se pudo cargar " + src)); document.head.appendChild(s); });

  /* ---------------- FIREBASE ---------------- */
  function firebaseDB() {
    let fs = null, auth = null;
    const ready = (async () => {
      await loadScript(G + "firebase-app-compat.js");
      await Promise.all([loadScript(G + "firebase-firestore-compat.js"), loadScript(G + "firebase-auth-compat.js")]);
      firebase.initializeApp(cfg);
      fs = firebase.firestore(); auth = firebase.auth();
    })();
    const snapList = (q, cb, onErr) => q.onSnapshot(s => cb(s.docs.map(d => ({ id: d.id, ...d.data() }))), e => { console.error(e); onErr && onErr(e); });
    let unsubs = [];
    const keep = u => { unsubs.push(u); return u; };
    return {
      mode: "firebase", ready,
      watchProducts: async cb => { await ready; keep(fs.collection("productos").onSnapshot(s => { const m = {}; s.forEach(d => m[d.id] = d.data()); cb(m); }, e => console.error(e))); },
      watchNegocio: async cb => { await ready; keep(fs.doc("config/negocio").onSnapshot(d => cb(d.exists ? d.data() : {}), e => console.error(e))); },
      saveProduct: async (id, data) => { await ready; return fs.doc("productos/" + id).set(data, { merge: true }); },
      saveNegocio: async data => { await ready; return fs.doc("config/negocio").set(data, { merge: true }); },
      addOrder: async o => { await ready; const r = await fs.collection("pedidos").add({ ...o, estado: "nuevo", ts: Date.now() }); return r.id; },
      watchOrder: async (id, cb) => { await ready; return keep(fs.doc("pedidos/" + id).onSnapshot(d => d.exists && cb({ id: d.id, ...d.data() }), e => console.error(e))); },
      watchOrders: async (cb, onErr) => { await ready; return keep(snapList(fs.collection("pedidos").where("ts", ">=", startOfDay() - 6 * 3600e3), cb, onErr)); },
      setOrder: async (id, data) => { await ready; return fs.doc("pedidos/" + id).update(data); },
      addAviso: async a => { await ready; return fs.collection("avisos").add({ ...a, atendido: false, ts: Date.now() }); },
      watchAvisos: async (cb, onErr) => { await ready; return keep(snapList(fs.collection("avisos").where("ts", ">=", startOfDay() - 6 * 3600e3), cb, onErr)); },
      setAviso: async (id, data) => { await ready; return fs.doc("avisos/" + id).update(data); },
      addSugg: async s => { await ready; return fs.collection("sugerencias").add({ ...s, ts: Date.now() }); },
      watchSugg: async (cb, onErr) => { await ready; return keep(snapList(fs.collection("sugerencias").orderBy("ts", "desc").limit(100), cb, onErr)); },
      onAuth: async cb => { await ready; auth.onAuthStateChanged(u => cb(u ? { email: (u.email || "").toLowerCase(), verified: u.emailVerified } : null)); },
      sendVerify: async () => { await ready; auth.languageCode = "es"; return auth.currentUser.sendEmailVerification(); },
      refreshUser: async () => { await ready; const u = auth.currentUser; if (!u) return null; await u.reload(); await u.getIdToken(true); return { email: (u.email || "").toLowerCase(), verified: auth.currentUser.emailVerified }; },
      watchTeam: async (cb, onErr) => { await ready; keep(fs.doc("config/operadores").onSnapshot(d => cb(d.exists ? (d.data().emails || []) : []), e => { console.error(e); onErr && onErr(e); })); },
      saveTeam: async emails => { await ready; return fs.doc("config/operadores").set({ emails, ts: Date.now() }); },
      login: async (email, pass) => { await ready; return auth.signInWithEmailAndPassword(email, pass); },
      signup: async (email, pass) => { await ready; const r = await auth.createUserWithEmailAndPassword(email, pass); auth.languageCode = "es"; try { await r.user.sendEmailVerification(); } catch (e) {} return r; },
      reset: async email => { await ready; auth.languageCode = "es"; return auth.sendPasswordResetEmail(email); },
      logout: async () => { await ready; unsubs.forEach(u => { try { u() } catch (e) {} }); unsubs = []; return auth.signOut(); }
    };
  }

  /* ---------------- MODO DEMO (localStorage) ---------------- */
  function demoDB() {
    const K = n => "andidemo_" + n;
    const read = n => { try { return JSON.parse(localStorage.getItem(K(n)) || "null"); } catch (e) { return null; } };
    const write = (n, v) => { try { localStorage.setItem(K(n), JSON.stringify(v)); } catch (e) {} fire(n); };
    const subs = {};
    const on = (n, f) => { (subs[n] = subs[n] || []).push(f); f(); return () => subs[n] = subs[n].filter(x => x !== f); };
    const fire = n => (subs[n] || []).forEach(f => f());
    addEventListener("storage", e => { if (e.key && e.key.startsWith(K(""))) fire(e.key.slice(K("").length)); });
    const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    const list = n => read(n) || [];
    const add = (n, o) => { const id = uid(); write(n, [...list(n), { id, ...o }]); return id; };
    const upd = (n, id, d) => write(n, list(n).map(x => x.id === id ? { ...x, ...d } : x));
    return {
      mode: "demo", ready: Promise.resolve(),
      watchProducts: async cb => on("productos", () => cb(read("productos") || {})),
      watchNegocio: async cb => on("negocio", () => cb(read("negocio") || {})),
      saveProduct: async (id, data) => { const m = read("productos") || {}; m[id] = { ...(m[id] || {}), ...data }; write("productos", m); },
      saveNegocio: async data => write("negocio", { ...(read("negocio") || {}), ...data }),
      addOrder: async o => add("pedidos", { ...o, estado: "nuevo", ts: Date.now() }),
      watchOrder: async (id, cb) => on("pedidos", () => { const o = list("pedidos").find(x => x.id === id); o && cb(o); }),
      watchOrders: async cb => on("pedidos", () => cb(list("pedidos"))),
      setOrder: async (id, d) => upd("pedidos", id, d),
      addAviso: async a => add("avisos", { ...a, atendido: false, ts: Date.now() }),
      watchAvisos: async cb => on("avisos", () => cb(list("avisos"))),
      setAviso: async (id, d) => upd("avisos", id, d),
      addSugg: async s => add("sugerencias", { ...s, ts: Date.now() }),
      watchSugg: async cb => on("sugerencias", () => cb(list("sugerencias").slice().reverse())),
      onAuth: async cb => cb(sessionStorage.getItem("andidemo_op") ? { email: "demo@andilini", verified: true } : null),
      sendVerify: async () => {}, refreshUser: async () => ({ email: "demo@andilini", verified: true }),
      watchTeam: async cb => on("operadores", () => cb(read("operadores") || [])),
      saveTeam: async emails => write("operadores", emails),
      login: async (email, pass) => { if (pass !== "demo") throw new Error("En modo demo la clave es: demo"); sessionStorage.setItem("andidemo_op", "1"); },
      signup: async (email, pass) => { sessionStorage.setItem("andidemo_op", "1"); },
      reset: async () => {},
      logout: async () => sessionStorage.removeItem("andidemo_op")
    };
  }

  window.DB = live ? firebaseDB() : demoDB();
})();
