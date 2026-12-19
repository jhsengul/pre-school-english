/* Minik Harfler — oyun kodu. Veriler data.js içinde (window.APP_DATA). */
(() => {
  "use strict";
  const D = window.APP_DATA;
  const $ = (id) => document.getElementById(id);
  const WORDS = D.words;
  const AUDIO = new Set(D.audio || []);
  const byId = Object.fromEntries(WORDS.map((w) => [w.id, w]));

  // ---------- metinler ----------
  const UI = {
    en: {
      title: "Welcome Rüya", hint: "Tap a letter", play: "Play", topics: "Topics",
      starts: (L) => `Starts with ${L}`, hidden: (L) => `${L} is hiding inside`, names: (L) => `Whose name has ${L}?`,
      empty: (L) => [`No word starts with ${L}.`, "But it hides inside words!"],
      find: "Find the", done: "Great job!", doneSub: "You found them all!", score: "Score", broken: "Combo broken!", combo: (n) => `Combo x${n}!`, bestCombo: (n) => `Best combo: x${n}`,
      again: "Again", letters: "Letters", home: "Home", prev: "Previous", next: "Next", close: "Close", listen: "Listen again",
      words: (n) => `${n} words`, credit: "",
      grownups: "Grown-ups", hold: "Grown-ups: press and hold",
      setupTitle: "Grown-ups", setupLead: "Names, photos and voices stay on this device. Nothing is uploaded.",
      peopleTitle: "Family & friends", peopleLead: "On every letter page, the letters in their names light up.",
      namePh: "Name", roleLabel: "Who is this?", remove: "Remove",
      hear: "Listen", record: "Record", stop: "Stop", photo: "Photo", unphoto: "Remove photo", unrec: "Remove recording",
      hintMine: "Your voice says this name.", hintKnown: "The game knows how to say this name.", hintDevice: "The device voice reads this name. Tap Record to say it yourself.",
      micDenied: "The microphone is blocked. Allow it in the browser settings to record.", micFail: "Recording didn't work. Try again.",
      photoFail: "That photo couldn't be opened.", full: "This device's storage is full. Try fewer photos.", typeFirst: "Type a name first.",
      save: "Save", cancel: "Cancel", noVoice: "This device has no voice for this language, so words can't be read aloud.",
      deviceTitle: "This device", resetStars: "Reset stars", starsReset: "Stars reset",
      barTitle: "Add the game to your Home Screen", barSub: "Opens full screen and works offline.", how: "How?",
      barLater: "It's in the grown-ups menu: press and hold the gear", installApp: "Add to Home Screen",
      guideTitle: "Add to Home Screen", gotIt: "Got it", installBtn: "Install",
      guideLead: "The game gets an icon on your Home Screen and opens full screen, like an app.",
      ios: [["Tap Share", "In Safari it can hide under the ••• button.", "i-share"], ["Choose Add to Home Screen", "Scroll down the list if you don't see it.", "i-plus"], ["Tap Add", "Open the game from your Home Screen.", ""]],
      android: [["Open the browser menu", "Top right in Chrome.", "i-dots"], ["Tap Add to Home screen or Install app", "", "i-plus"], ["Tap Install", "", ""]],
      role: { mom: "Mom", dad: "Dad", sister: "Sister", brother: "Brother", baby: "Baby", grandma: "Grandma", grandpa: "Grandpa", aunt: "Aunt", uncle: "Uncle", friend: "Friend", dog: "Dog", cat: "Cat" },
    },
    tr: {
      title: "Hoş geldin Rüya", hint: "Bir harfe dokun", play: "Oyna", topics: "Konular",
      starts: (L) => `${L} ile başlayanlar`, hidden: (L) => `İçinde ${L} saklı`, names: (L) => `Kimin adında ${L} var?`,
      empty: (L) => [`${L} ile başlayan kelime yok.`, "Ama kelimelerin içinde saklanır!"],
      find: "Hangisi", done: "Aferin!", doneSub: "Hepsini buldun!", score: "Puan", broken: "Combo kırıldı!", combo: (n) => `Combo x${n}!`, bestCombo: (n) => `En iyi combo: x${n}`,
      again: "Tekrar", letters: "Harfler", home: "Ana sayfa", prev: "Önceki", next: "Sonraki", close: "Kapat", listen: "Tekrar dinle",
      words: (n) => `${n} kelime`, credit: "",
      grownups: "Büyükler için", hold: "Büyükler: basılı tutun",
      setupTitle: "Büyükler için", setupLead: "İsimler, fotoğraflar ve sesler bu cihazda kalır, hiçbir yere gönderilmez.",
      peopleTitle: "Aile ve arkadaşlar", peopleLead: "Her harf sayfasında, adlarındaki harfler parlar.",
      namePh: "Adı", roleLabel: "Kim?", remove: "Sil",
      hear: "Dinle", record: "Seslendir", stop: "Bitir", photo: "Fotoğraf", unphoto: "Fotoğrafı kaldır", unrec: "Kaydı sil",
      hintMine: "Bu adı sizin sesiniz söylüyor.", hintKnown: "Oyun bu adı söyleyebiliyor.", hintDevice: "Bu adı cihazın sesi okur. Kendiniz söylemek için Seslendir'e dokunun.",
      micDenied: "Mikrofon izni yok. Kaydetmek için tarayıcı ayarlarından izin verin.", micFail: "Kayıt olmadı. Tekrar deneyin.",
      photoFail: "Bu fotoğraf açılamadı.", full: "Cihazın hafızası dolu. Daha az fotoğraf deneyin.", typeFirst: "Önce bir ad yazın.",
      save: "Kaydet", cancel: "Vazgeç", noVoice: "Bu cihazda bu dil için ses yok, kelimeler sesli okunamıyor.",
      deviceTitle: "Bu cihaz", resetStars: "Yıldızları sıfırla", starsReset: "Yıldızlar sıfırlandı",
      barTitle: "Oyunu ana ekrana ekleyin", barSub: "Tam ekran açılır, internetsiz çalışır.", how: "Nasıl?",
      barLater: "Büyükler menüsünde: dişli düğmesine basılı tutun", installApp: "Ana ekrana ekle",
      guideTitle: "Ana ekrana ekle", gotIt: "Tamam", installBtn: "Yükle",
      guideLead: "Oyun ana ekranınızda bir simge olur ve bir uygulama gibi tam ekran açılır.",
      ios: [["Paylaş düğmesine dokunun", "Safari'de ••• düğmesinin içinde olabilir.", "i-share"], ["Ana Ekrana Ekle'yi seçin", "Görmüyorsanız listeyi aşağı kaydırın.", "i-plus"], ["Ekle'ye dokunun", "Oyunu ana ekrandan açın.", ""]],
      android: [["Tarayıcı menüsünü açın", "Chrome'da sağ üstte.", "i-dots"], ["Ana ekrana ekle veya Uygulamayı yükle'ye dokunun", "", "i-plus"], ["Yükle'ye dokunun", "", ""]],
      role: { mom: "Anne", dad: "Baba", sister: "Kız kardeş", brother: "Erkek kardeş", baby: "Bebek", grandma: "Büyükanne", grandpa: "Dede", aunt: "Teyze", uncle: "Amca", friend: "Arkadaş", dog: "Köpek", cat: "Kedi" },
    },
  };
  // cihazın sesiyle okunan cümleler
  const SAY = {
    find: { en: (w) => `Find the ${w}!`, tr: (w) => `Hangisi ${w}?` },
    oops: { en: (w) => `That's the ${w}.`, tr: (w) => `Bu ${w}.` },
    intro: (L, w) => `${L} is for ${w}!`,
    praise: { en: ["Yes!", "Great job!", "Well done!", "You got it!"], tr: ["Evet!", "Aferin!", "Harika!", "Süper!"] },
    done: { en: "Great job! You did it!", tr: "Aferin! Çok güzel!" },
    // Türkçe harf adları: ses motoru tek harfi bazen yanlış okur
    letterTr: { a: "a", b: "be", c: "ce", "ç": "çe", d: "de", e: "e", f: "fe", g: "ge", "ğ": "yumuşak ge", h: "he", "ı": "ı", i: "i", j: "je", k: "ke", l: "le", m: "me", n: "ne", o: "o", "ö": "ö", p: "pe", r: "re", s: "se", "ş": "şe", t: "te", u: "u", "ü": "ü", v: "ve", y: "ye", z: "ze" },
  };
  const SLUG = { "ç": "ch", "ğ": "gh", "ı": "ih", "ö": "oe", "ş": "sh", "ü": "ue" };
  const ALPHA = { en: "abcdefghijklmnopqrstuvwxyz".split(""), tr: "abcçdefgğhıijklmnoöprsştuüvyz".split("") };
  const FLAG = { en: "🇬🇧", tr: "🇹🇷" };
  const ROLES = ["mom", "dad", "sister", "brother", "baby", "grandma", "grandpa", "aunt", "uncle", "friend", "dog", "cat"];
  const KEY = { lang: "mh-lang", people: "mh-people", hideBar: "mh-hide-install" };

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
  };

  let lang = store.get(KEY.lang, "tr") === "en" ? "en" : "tr";
  const other = () => (lang === "en" ? "tr" : "en");
  const t = (k) => UI[lang][k];
  const up = (s, lg = lang) => (lg === "tr" ? s.toLocaleUpperCase("tr") : s.toUpperCase());
  const low = (s, lg = lang) => (lg === "tr" ? s.toLocaleLowerCase("tr") : s.toLowerCase());
  const alphabet = () => ALPHA[lang];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const img = (id) => `img/${id}.webp`;
  const nameKey = (n) => n.trim().toLocaleLowerCase("tr").replace(/[çğıöşü]/g, (c) => "cgiosu"["çğıöşü".indexOf(c)])
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const knownName = (n) => AUDIO.has(`tr/name/${nameKey(n)}`);
  document.addEventListener("error", (e) => { if (e.target && e.target.tagName === "IMG") e.target.classList.add("missing"); }, true);

  // harf renkleri: [zemin, gölge, yazı]
  const BLOCKS = [
    ["#F25555", "#BF3535", "#FFFFFF"], ["#FF9F43", "#D27618", "#2A2346"], ["#FFD43B", "#D2A80B", "#2A2346"], ["#94D82D", "#68A90F", "#2A2346"],
    ["#22C997", "#109A72", "#2A2346"], ["#2B8AE0", "#1A64AC", "#FFFFFF"], ["#845EF7", "#5F3CD0", "#FFFFFF"], ["#E8508A", "#B9336A", "#FFFFFF"],
  ];
  const blockOf = (i) => BLOCKS[(i * 3 + Math.floor(i / 8)) % BLOCKS.length];
  const varsOf = ([c, cd, ct]) => `--c:${c};--cd:${cd};--ct:${ct}`;
  const letterVars = (l) => varsOf(blockOf(Math.max(0, alphabet().indexOf(l))));

  // ---------- aile ve arkadaşlar (yalnızca bu cihazda) ----------
  let family = [];
  try { const v = JSON.parse(store.get(KEY.people, "[]")); if (Array.isArray(v)) family = v; } catch (e) {}
  const people = () => family.filter((p) => p.name);
  const faceOf = (p) => p.photo || img(`face-${p.role}`);
  const nameLang = (n) => (/[çğışöüİ]/i.test(n) || lang === "tr" ? "tr" : "en");

  // ---------- yıldızlar ----------
  // her oyun 0 yıldızla başlar
  // puan: her doğru 10; üst üste 3. doğrudan itibaren seri × 10 bonus. Her oyun 0'dan başlar.
  const showStars = () => { $("qStars").textContent = quiz.score; };
  const addStar = (gain) => {
    quiz.score += gain; showStars();
    const s = $("qStars").parentElement; s.classList.remove("bump"); void s.offsetWidth; s.classList.add("bump");
  };

  // ---------- ses: cihazın konuşma motoru; büyüklerin kaydettiği adlar ----------
  const synth = window.speechSynthesis;
  const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|grandma|grandpa|eddy|flo\b|reed|rocko|sandy|shelley/i;
  const PREFER = { en: ["samantha", "ava", "allison", "google us english", "google uk english female", "aria", "jenny", "karen", "serena", "daniel"], tr: ["yelda", "google türkçe", "emel", "filiz"] };
  let voices = [];
  const loadVoices = () => { voices = synth ? synth.getVoices() : []; };
  if (synth) { loadVoices(); synth.addEventListener?.("voiceschanged", loadVoices); }
  function pickVoice(lg) {
    let best = null, score = -Infinity;
    for (const v of voices) {
      if (!(v.lang || "").toLowerCase().replace("_", "-").startsWith(lg)) continue;
      const n = v.name.toLowerCase();
      let s = NOVELTY.test(n) ? -100 : 0;
      const p = PREFER[lg].findIndex((x) => n.includes(x));
      if (p >= 0) s += 50 - p;
      if (/premium|enhanced|neural|natural/.test(n)) s += 30;
      if (v.localService) s += 5;
      if (s > score) { best = v; score = s; }
    }
    return best;
  }
  const hasVoice = (lg) => !!synth && (voices.length === 0 || !!pickVoice(lg));

  const Sound = (() => {
    const el = new Audio();
    let ctx = null, token = 0, src = null, release = null;
    const recs = new Map(), raw = new Map(), decoded = new Map();
    const web = /^https?:$/.test(location.protocol);
    const url = (k) => `audio/${k}.mp3`;
    function fetchRaw(k) {
      if (!raw.has(k)) { const p = fetch(url(k)).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }); raw.set(k, p); p.catch(() => raw.delete(k)); }
      return raw.get(k);
    }
    function buffer(k) {
      if (!decoded.has(k)) { const p = fetchRaw(k).then((ab) => decode(ab.slice(0))); decoded.set(k, p); p.catch(() => decoded.delete(k)); }
      return decoded.get(k);
    }
    function unlock() {
      try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
      if (!ctx) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return;
        ctx = new C();
        const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.start(0);
      }
      if (ctx.state !== "running") ctx.resume().catch(() => {});
      // iOS: konuşma motorunu ilk dokunuşta uyandır
      if (synth && !unlock.done) { unlock.done = true; try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; synth.speak(u); } catch (e) {} }
    }
    const decode = (ab) => new Promise((res, rej) => { const p = ctx.decodeAudioData(ab, res, rej); if (p && p.catch) p.catch(() => {}); });
    // büyüklerin kaydettiği ad: sessizliği kes, sesi dengele
    function tidy(b) {
      const n = b.length, ch = b.numberOfChannels, sr = b.sampleRate, m = new Float32Array(n);
      for (let c = 0; c < ch; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) m[i] += d[i] / ch; }
      let peak = 0; for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(m[i]));
      if (peak < 1e-4) return b;
      let a = 0, z = n - 1;
      while (a < n && Math.abs(m[a]) < peak * 0.08) a++;
      while (z > a && Math.abs(m[z]) < peak * 0.08) z--;
      a = Math.max(0, a - Math.round(sr * 0.06)); z = Math.min(n, z + Math.round(sr * 0.15));
      let sum = 0; for (let i = a; i < z; i++) sum += m[i] * m[i];
      const gain = Math.min(0.112 / Math.sqrt(sum / Math.max(1, z - a)), 0.84 / peak, 12);
      const out = ctx.createBuffer(1, z - a, sr), o = out.getChannelData(0);
      for (let i = a; i < z; i++) o[i - a] = m[i] * gain;
      return out;
    }
    function recBuffer(data) {
      if (!recs.has(data)) {
        const p = fetch(data).then((r) => r.arrayBuffer()).then(decode).then(tidy);
        recs.set(data, p); p.catch(() => recs.delete(data));
      }
      return recs.get(data);
    }
    function playBuffer(b) {
      return new Promise((res) => {
        const s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination);
        s.onended = () => { if (src === s) { src = null; release = null; } res(); };
        src = s; release = res; s.start();
      });
    }
    function playElement(source) {
      return new Promise((res, rej) => {
        release = res;
        el.onended = () => { release = null; res(); };
        el.onerror = rej; el.src = source; el.play().catch(rej);
      });
    }
    function speak(text, lg, my) {
      if (!synth || !text) return Promise.resolve();
      return new Promise((resolve) => {
        const u = new SpeechSynthesisUtterance(text), v = pickVoice(lg);
        u.lang = v ? v.lang : lg === "en" ? "en-US" : "tr-TR";
        if (v) u.voice = v;
        u.rate = lg === "en" ? 0.85 : 0.9;
        u.pitch = 1.1;
        const done = () => { clearTimeout(timer); if (release === done) release = null; resolve(); };
        const timer = setTimeout(done, 1500 + text.length * 140);
        u.onend = u.onerror = done;
        release = done;
        if (my === token) synth.speak(u); else done();
      });
    }
    function stop() {
      token++;
      if (src) { try { src.onended = null; src.stop(); } catch (e) {} src = null; }
      el.onended = el.onerror = null; el.pause();
      if (synth && (synth.speaking || synth.pending)) synth.cancel();
      if (release) { const r = release; release = null; r(); }
    }
    // items: [{text,lang}] | [{rec,text,lang}] | [{pause}]
    async function play(items) {
      stop();
      const my = token;
      // Chrome: cancel'dan hemen sonra gelen konuşma bazen düşer
      await wait(30);
      for (const it of items) {
        if (my !== token) return;
        if (it.pause) { await wait(it.pause); continue; }
        let ok = false;
        if (it.rec) {
          let b = null;
          if (ctx) try { b = await recBuffer(it.rec); } catch (e) {}
          if (my !== token) return;
          try { await (b ? playBuffer(b) : playElement(it.rec)); ok = true; } catch (e) {}
        }
        else if (it.key && AUDIO.has(it.key)) {
          if (web && ctx) { try { const b = await buffer(it.key); if (my !== token) return; await playBuffer(b); ok = true; } catch (e) {} }
          if (!ok && my === token) { try { await playElement(url(it.key)); ok = true; } catch (e) {} }
        }
        if (my !== token) return;
        if (!ok) await speak(it.text, it.lang, my);
        if (my !== token) return;
        await wait(100);
      }
    }
    function preload(items) {
      if (!web) return;
      for (const it of items) if (it && it.key && AUDIO.has(it.key)) (ctx ? buffer(it.key) : fetchRaw(it.key)).catch(() => {});
    }
    return { play, stop, preload, unlock, context: () => ctx };
  })();

  const clip = {
    letter: (l) => ({ key: `${lang}/letter/${SLUG[l] || l}`, text: lang === "tr" ? SAY.letterTr[l] || l : l.toUpperCase(), lang }),
    sound: (l) => ({ key: `en/sound/${l}`, text: "", lang: "en" }),
    intro: (l, w) => ({ key: D.intro && D.intro[l] === w.id ? `en/intro/${l}` : "", text: SAY.intro(l.toUpperCase(), w.en), lang: "en" }),
    word: (w, lg = lang) => ({ key: `${lg}/word/${w.id}`, text: w[lg], lang: lg }),
    find: (w) => ({ key: `${lang}/find/${w.id}`, text: SAY.find[lang](w[lang]), lang }),
    oops: (w) => ({ key: `${lang}/oops/${w.id}`, text: SAY.oops[lang](w[lang]), lang }),
    praise: () => { const i = Math.floor(Math.random() * 4); return { key: `${lang}/praise/${i}`, text: SAY.praise[lang][i], lang }; },
    name: (p) => (p.voice ? { rec: p.voice, text: p.name, lang: nameLang(p.name) } : { key: `tr/name/${nameKey(p.name)}`, text: p.name, lang: nameLang(p.name) }),
    done: () => [{ key: `${lang}/done/any`, text: SAY.done[lang], lang }],
  };
  // İngilizcede harfin adı ve sesi ("Bee! buh")
  const letterSay = (l) => (lang === "en" ? [clip.letter(l), clip.sound(l)] : [clip.letter(l)]);

  // ---------- efekt sesleri ----------
  const sfx = (() => {
    function tone(f, at, dur, type, vol) {
      const c = Sound.context(); if (!c) return;
      const t0 = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t0);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(c.destination); o.start(t0); o.stop(t0 + dur + 0.05);
    }
    return {
      pop() { tone(720, 0, 0.09, "triangle", 0.1); tone(1080, 0.04, 0.08, "sine", 0.05); },
      good() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.085, 0.22, "triangle", 0.12)); },
      bad() { tone(300, 0, 0.16, "sine", 0.13); tone(220, 0.13, 0.24, "sine", 0.11); },
      breakCombo() { tone(520, 0, 0.12, "sawtooth", 0.05); tone(330, 0.1, 0.18, "sawtooth", 0.05); tone(160, 0.24, 0.35, "sawtooth", 0.06); },
      combo(n) { const base = 523 * Math.pow(2, Math.min(n - 3, 6) / 12); [1, 1.26, 1.5, 2, 2.52].forEach((m, i) => tone(base * m, i * 0.07, 0.25, "square", 0.06)); },
      win() { [523, 659, 784, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.3, "triangle", 0.11)); },
    };
  })();

  // ---------- dokunma ----------
  document.addEventListener("pointerdown", Sound.unlock, { capture: true });
  document.addEventListener("touchstart", () => {}, { passive: true });
  function onSwipe(el, cb) {
    let x0 = null, y0 = 0, t0 = 0;
    el.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) { x0 = null; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now();
    }, { passive: true });
    el.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const p = e.changedTouches[0], dx = p.clientX - x0, dy = p.clientY - y0; x0 = null;
      if (Date.now() - t0 > 800) return;
      if (Math.abs(dx) > 60 && Math.abs(dx) > 1.8 * Math.abs(dy)) cb(dx < 0 ? "left" : "right");
      else if (dy > 90 && dy > 1.8 * Math.abs(dx)) cb("down");
    }, { passive: true });
  }

  // ---------- konfeti ----------
  const confetti = (() => {
    const cv = $("confetti"), cx = cv.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let parts = [], raf = 0;
    function burst(x, y, n = 70) {
      if (reduce) return;
      const dpr = devicePixelRatio || 1;
      cv.hidden = false; cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, sp = 4 + Math.random() * 9;
        parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 6, r: 5 + Math.random() * 6, col: BLOCKS[i % BLOCKS.length][0], ball: i % 4 === 0, rot: Math.random() * 6, life: 0 });
      }
      if (!raf) raf = requestAnimationFrame(step);
    }
    function step() {
      cx.clearRect(0, 0, cv.width, cv.height);
      parts = parts.filter((p) => p.life < 90 && p.y < innerHeight + 40);
      for (const p of parts) {
        p.life++; p.vy += 0.38; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.rot += 0.15;
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.globalAlpha = Math.min(1, (90 - p.life) / 25); cx.fillStyle = p.col;
        if (p.ball) { cx.beginPath(); cx.arc(0, 0, p.r, 0, Math.PI * 2); cx.fill(); } else cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
        cx.restore();
      }
      if (parts.length) raf = requestAnimationFrame(step); else { raf = 0; cv.hidden = true; }
    }
    return { burst, at(el, n) { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, n); } };
  })();

  // ---------- ekranlar ----------
  const screens = ["home", "letter", "quiz", "done"];
  let current = "home";
  function show(name) {
    current = name;
    for (const s of screens) $(s).hidden = s !== name;
    scrollTo(0, 0);
    if (name === "home") fitShelf();
  }
  const scale = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--k")) || 1;
  function toast(msg) {
    const el = $("toast"); el.textContent = msg; el.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, 3500);
  }

  // ---------- dil ----------
  function applyLang() {
    document.documentElement.lang = lang;
    document.title = t("title");
    $("hTitle").textContent = t("title");
    $("dTitle").textContent = t("done");
    for (const el of document.querySelectorAll("[data-t]")) { const v = t(el.dataset.t); if (typeof v === "string") el.textContent = v; }
    for (const el of document.querySelectorAll("[data-t-label]")) el.setAttribute("aria-label", t(el.dataset.tLabel));
    for (const b of document.querySelectorAll(".lang button")) b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    renderShelf(); updateInstallBar();
    if (!$("setup").hidden) renderSetup();
  }
  function setLang(lg) {
    if (lg === lang) return;
    lang = lg; store.set(KEY.lang, lang);
    sfx.pop(); Sound.stop(); applyLang();
    if (!hasVoice(lang)) toast(t("noVoice"));
    if (current === "letter") page.kind === "letter" ? openLetter(alphabet().includes(page.key) ? page.key : alphabet()[0], false) : openTopic(page.key, false);
  }
  for (const g of document.querySelectorAll(".lang")) g.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setLang(b.dataset.lang); });

  // ---------- ana sayfa ----------
  const tileHTML = (l) => `<span class="glyph">${esc(up(l))}<small>${esc(l)}</small></span>`;
  function renderShelf() {
    if (!$("shelf")) return;
    $("shelf").innerHTML = alphabet().map((l) => `<button class="tile" data-l="${esc(l)}" style="${letterVars(l)}" aria-label="${esc(up(l))}">${tileHTML(l)}</button>`).join("");
    fitShelf();
  }
  // tablette bloklar ekranı dolduracak kadar büyür; telefonda 4 sütun
  function fitShelf() {
    const s = $("shelf");
    if (!s) return;
    s.style.removeProperty("--tw");
    if (current !== "home") return;
    const n = s.children.length, gap = parseFloat(getComputedStyle(s).columnGap) || 0;
    if (scale() <= 1) { s.style.setProperty("--tw", `${Math.max(64, Math.min(96, Math.floor((s.clientWidth - 3 * gap) / 4)))}px`); return; }
    const room = innerHeight - s.getBoundingClientRect().top - 24;
    let best = 0;
    for (let cols = 5; cols <= 10; cols++) {
      const rows = Math.ceil(n / cols);
      best = Math.max(best, Math.min((s.clientWidth - (cols - 1) * gap) / cols, (room - (rows - 1) * gap) / rows));
    }
    s.style.setProperty("--tw", `${Math.floor(Math.max(best, 90))}px`);
  }
  addEventListener("resize", fitShelf);
  $("shelf")?.addEventListener("click", (e) => { const b = e.target.closest(".tile"); if (b) { sfx.pop(); openLetter(b.dataset.l, true); } });
  function renderTopics() {
    $("topics").innerHTML = D.cats.map((c) =>
      `<button class="topic" data-c="${esc(c.id)}"><img src="${img(c.cover)}" alt="" loading="lazy">${esc(c[lang])}<small>${esc(t("words")(WORDS.filter((w) => w.cat === c.id).length))}</small></button>`).join("");
  }
  $("homePlay").addEventListener("click", () => { sfx.pop(); startQuiz(null); });

  // ---------- harf ve konu sayfası ----------
  const page = { kind: "letter", key: "a", list: [], all: [], startCount: 0 };
  function wordsFor(l) {
    const starts = WORDS.filter((w) => low(w[lang])[0] === l);
    const hidden = shuffle(WORDS.filter((w) => low(w[lang])[0] !== l && low(w[lang]).includes(l))).slice(0, starts.length ? 12 : 15);
    return { starts, hidden };
  }
  const longest = (s) => Math.max(...s.split(" ").map((x) => x.length));
  const marked = (word, l) => word.split(" ").map((part) =>
    `<span class="w">${[...part].map((ch) => (l && low(ch) === l ? `<span class="hit">${esc(ch)}</span>` : esc(ch))).join("")}</span>`).join(" ");
  function wordButtons(w, i, l) {
    const o = other();
    return `<button class="word main" data-i="${i}" data-lang="${lang}"><span class="txt" lang="${lang}" style="--len:${longest(w[lang])}">${marked(w[lang], l)}</span></button>
      <button class="word alt" data-i="${i}" data-lang="${o}"><span aria-hidden="true">${FLAG[o]}</span><span class="txt" lang="${o}">${esc(w[o])}</span></button>`;
  }
  const cardHTML = (w, i, l) => `<article class="card" style="--n:${i}">
      <button class="pic" data-i="${i}" aria-label="${esc(w[lang])}"><img src="${img(w.id)}" alt="" loading="lazy"></button>
      <div class="words">${wordButtons(w, i, l)}</div></article>`;
  // "içinde saklı" bölümü yalnız tam satırlar gösterir
  function fitGrids() {
    let shown = page.all.length;
    for (const g of document.querySelectorAll("#lBody .cards.small")) {
      const gap = parseFloat(getComputedStyle(g).columnGap) || 0;
      const cols = Math.max(1, Math.round((g.clientWidth + gap) / (g.firstElementChild.getBoundingClientRect().width + gap)));
      const n = g.children.length, rows = Math.ceil((page.startCount ? 8 : 12) / cols);
      const keep = n < cols ? n : cols * Math.min(rows, Math.floor(n / cols));
      [...g.children].forEach((c, i) => { c.hidden = i >= keep; });
      shown = page.startCount + keep;
    }
    page.list = page.all.slice(0, shown);
  }
  addEventListener("resize", () => { if (current === "letter" && page.kind === "letter") fitGrids(); });

  function openLetter(l, speakIt) {
    Object.assign(page, { kind: "letter", key: l });
    const L = esc(up(l)), chip = `<span class="chip">${L}</span>`;
    const { starts, hidden } = wordsFor(l);
    page.all = page.list = [...starts, ...hidden]; page.startCount = starts.length;
    const big = $("lBig");
    big.setAttribute("style", letterVars(l)); big.innerHTML = tileHTML(l); big.setAttribute("aria-label", up(l));
    $("letter").setAttribute("style", letterVars(l));
    let html = "";
    if (starts.length) html += `<div class="sect"><h2>${t("starts")(chip)}</h2></div><div class="cards">${starts.map((w, i) => cardHTML(w, i, l)).join("")}</div>`;
    else { const [a, b] = t("empty")(L); html += `<div class="empty"><span class="face" aria-hidden="true">🔍</span><p>${a}<span>${b}</span></p></div>`; }
    if (hidden.length) html += `<div class="sect"><h2>${t("hidden")(chip)}</h2></div><div class="cards small">${hidden.map((w, i) => cardHTML(w, starts.length + i, l)).join("")}</div>`;
    const fam = people().map((p, i) => {
      const nl = nameLang(p.name), lower = p.name.toLocaleLowerCase(nl);
      const tiles = [...lower].map((ch) => (ch === " " ? "<i></i>" : `<span class="${ch === l ? "on" : ""}">${esc(ch.toLocaleUpperCase(nl))}</span>`)).join("");
      return `<button class="who${lower.includes(l) ? " has" : ""}" data-i="${i}"><span class="face"><img src="${esc(faceOf(p))}" alt="" loading="lazy"></span><span class="role">${esc(t("role")[p.role] || "")}</span><span class="name" lang="${nl}">${tiles}</span></button>`;
    }).join("");
    if (fam) html += `<div class="sect"><h2>${t("names")(chip)}</h2></div><div class="family">${fam}</div>`;
    $("lBody").innerHTML = html;
    show("letter"); fitGrids();
    Sound.preload([...letterSay(l), ...page.list.map((w) => clip.word(w))]);
    if (speakIt) { const iw = lang === "en" ? (starts.find((w) => D.intro && D.intro[l] === w.id) || starts[0]) : null; Sound.play([...letterSay(l), ...(iw ? [clip.intro(l, iw)] : [])]); }
  }
  function openTopic(id, speakIt) {
    const c = D.cats.find((x) => x.id === id) || D.cats[0];
    Object.assign(page, { kind: "topic", key: c.id, startCount: 0 });
    const words = WORDS.filter((w) => w.cat === c.id);
    page.all = page.list = words;
    const vars = varsOf(blockOf(D.cats.indexOf(c) * 3));
    const big = $("lBig");
    big.setAttribute("style", vars); big.setAttribute("aria-label", c[lang]);
    big.innerHTML = `<img src="${img(c.cover)}" alt="" style="width:66%;aspect-ratio:1;object-fit:contain">`;
    $("letter").setAttribute("style", vars);
    $("lBody").innerHTML = `<div class="sect"><h2>${esc(c[lang])}</h2></div><div class="cards">${words.map((w, i) => cardHTML(w, i, "")).join("")}</div>`;
    show("letter");
    if (speakIt) Sound.play([{ text: c[lang], lang }]);
  }
  function step(d) {
    if (page.kind === "letter") { const a = alphabet(), i = (a.indexOf(page.key) + d + a.length) % a.length; sfx.pop(); openLetter(a[i], true); }
    else { const i = (D.cats.findIndex((c) => c.id === page.key) + d + D.cats.length) % D.cats.length; sfx.pop(); openTopic(D.cats[i].id, true); }
  }
  $("lHome").addEventListener("click", () => { sfx.pop(); Sound.stop(); show("home"); });
  $("lPrev").addEventListener("click", () => step(-1));
  $("lNext").addEventListener("click", () => step(1));
  $("lBig").addEventListener("click", () => {
    const b = $("lBig"); b.classList.add("press"); setTimeout(() => b.classList.remove("press"), 140);
    if (page.kind === "letter") Sound.play(letterSay(page.key)); else Sound.play([{ text: D.cats.find((c) => c.id === page.key)[lang], lang }]);
  });
  $("lPlay").addEventListener("click", () => { sfx.pop(); startQuiz(page.kind === "letter" ? { letter: page.key } : { topic: page.key }); });
  $("lBody").addEventListener("click", (e) => {
    const who = e.target.closest(".who");
    if (who) { const p = people()[+who.dataset.i]; sfx.pop(); if (p) Sound.play([clip.name(p)]); return; }
    const word = e.target.closest(".word");
    if (word) { Sound.play([clip.word(page.list[+word.dataset.i], word.dataset.lang)]); return; }
    const pic = e.target.closest(".pic");
    if (pic) { sfx.pop(); openZoom(+pic.dataset.i); }
  });
  onSwipe($("lBody"), (dir) => { if (dir !== "down" && $("zoom").hidden) step(dir === "left" ? 1 : -1); });

  // ---------- büyütme ----------
  let zi = 0;
  function openZoom(i) {
    const list = page.list; zi = (i + list.length) % list.length;
    const w = list[zi], z = $("zoom");
    z.setAttribute("style", $("letter").getAttribute("style"));
    $("zImg").src = img(w.id); $("zImg").alt = w[lang];
    $("zWords").innerHTML = wordButtons(w, zi, page.kind === "letter" ? page.key : "");
    $("zSay").innerHTML = `${esc(w.ipa)} · <b>${esc(w.say)}</b>`;
    const card = z.querySelector(".zcard"); card.style.animation = "none"; void card.offsetWidth; card.style.animation = "";
    z.hidden = false;
    $("zNext").hidden = $("zPrev").hidden = list.length < 2;
    Sound.play([clip.word(w)]);
    Sound.preload([clip.word(list[(zi + 1) % list.length])]);
  }
  const closeZoom = () => { $("zoom").hidden = true; Sound.stop(); };
  $("zClose").addEventListener("click", closeZoom);
  $("zPrev").addEventListener("click", () => { sfx.pop(); openZoom(zi - 1); });
  $("zNext").addEventListener("click", () => { sfx.pop(); openZoom(zi + 1); });
  $("zoom").addEventListener("click", (e) => {
    const word = e.target.closest(".word");
    if (word) { Sound.play([clip.word(page.list[zi], word.dataset.lang)]); return; }
    if (e.target.closest(".zimg")) { Sound.play([clip.word(page.list[zi])]); return; }
    if (e.target === e.currentTarget) closeZoom();
  });
  onSwipe($("zoom"), (dir) => { if (dir === "down") closeZoom(); else { sfx.pop(); openZoom(zi + (dir === "left" ? 1 : -1)); } });

  // ---------- oyun: kelimeyi dinle, resmi bul ----------
  const quiz = { pool: [], targets: [], round: 0, total: 0, earned: 0, score: 0, streak: 0, best: 0, from: null, busy: false, token: 0, cur: null };
  function startQuiz(from) {
    quiz.from = from;
    let pool = WORDS;
    if (from && from.letter) {
      const { starts, hidden } = wordsFor(from.letter);
      pool = starts.length >= 3 ? starts : [...starts, ...hidden];
      if (pool.length < 3) pool = [...pool, ...shuffle(WORDS.filter((w) => !pool.includes(w))).slice(0, 3 - pool.length)];
    } else if (from && from.topic) pool = WORDS.filter((w) => w.cat === from.topic);
    quiz.pool = pool;
    quiz.total = Math.min(8, Math.max(3, pool.length));
    quiz.targets = shuffle(pool).slice(0, quiz.total);
    while (quiz.targets.length < quiz.total) quiz.targets.push(pool[Math.floor(Math.random() * pool.length)]);
    quiz.round = 0; quiz.earned = 0; quiz.score = 0; quiz.streak = 0; quiz.best = 0; showStars();
    // her tur için nokta durumu: ok, miss (yanlış yapıldı), chain (combo zinciri no), spent (kırılmış zincir), crack (kopan bağ)
    quiz.marks = quiz.targets.map(() => ({ ok: false, miss: false, chain: 0, spent: false, crack: false }));
    quiz.chain = 0;
    $("zoom").hidden = true;
    show("quiz"); nextRound();
  }
  function nextRound() {
    const my = ++quiz.token; quiz.busy = false;
    const target = quiz.targets[quiz.round];
    const others = shuffle((quiz.pool.length >= 3 ? quiz.pool : WORDS).filter((w) => w.id !== target.id)).slice(0, 2);
    const opts = shuffle([target, ...others]);
    renderProgress();
    $("qFind").textContent = t("find");
    const word = target[lang];
    $("qTarget").style.setProperty("--len", Math.max(5, word.length));
    $("qTarget").innerHTML = `<span class="hit">${esc(word[0])}</span>${esc(word.slice(1))}`;
    $("qAnswer").textContent = "";
    $("qAsk").classList.remove("yay");
    $("qOpts").innerHTML = opts.map((w, i) => `<button class="opt" style="--n:${i}" data-id="${esc(w.id)}" aria-label="${esc(w[lang])}"><img src="${img(w.id)}" alt=""></button>`).join("");
    quiz.cur = { target, opts, my };
    Sound.play([clip.find(target)]);
    Sound.preload([clip.word(target), clip.word(target, "en"), ...others.map(clip.oops)]);
    const nx = quiz.targets[quiz.round + 1]; if (nx) Sound.preload([clip.find(nx)]);
  }
  $("qSay").addEventListener("click", () => { if (quiz.cur) Sound.play([clip.find(quiz.cur.target)]); });
  $("qOpts").addEventListener("click", (e) => {
    const b = e.target.closest(".opt");
    if (!b || quiz.busy || b.classList.contains("wrong")) return;
    const { target, opts, my } = quiz.cur, w = opts.find((o) => o.id === b.dataset.id);
    if (w.id === target.id) {
      quiz.busy = true;
      b.classList.add("right");
      b.insertAdjacentHTML("beforeend", `<span class="tag" lang="${lang}">${esc(target[lang])}</span>`);
      $("qAnswer").textContent = `${FLAG[other()]} ${target[other()]}${lang === "tr" ? ` · ${target.say}` : ""}`;
      $("qAsk").classList.add("yay");
      quiz.earned++; quiz.streak++; quiz.best = Math.max(quiz.best, quiz.streak);
      const combo = quiz.streak >= 3 ? quiz.streak : 0, gain = 10 + combo * 10;
      const m = quiz.marks[quiz.round]; m.ok = true;
      const fx = { pop: [quiz.round], ignite: [] };
      if (quiz.streak === 3) { quiz.chain++; for (let k = quiz.round - 2; k <= quiz.round; k++) { quiz.marks[k].chain = quiz.chain; fx.ignite.push(k); } }
      else if (combo) { m.chain = quiz.chain; fx.ignite.push(quiz.round); }
      renderProgress(fx);
      addStar(gain);
      b.insertAdjacentHTML("beforeend", `<span class="gain${combo ? " combo" : ""}">${combo ? `${esc(t("combo")(combo))}<br>` : ""}+${gain}</span>`);
      if (combo) { sfx.combo(combo); confetti.at(b, 60 + combo * 20); } else { sfx.good(); confetti.at(b, 60); }
      // Türkçe tarafta İngilizcesi de söylenir; öğrenilen dil İngilizce
      const say = lang === "tr" ? [clip.praise(), clip.word(target), { pause: 350 }, clip.word(target, "en")] : [clip.praise(), clip.word(target)];
      Sound.play(say).then(async () => {
        await wait(lang === "tr" ? 1100 : 800);
        if (my !== quiz.token || current !== "quiz") return;
        quiz.round++;
        if (quiz.round >= quiz.total) finishQuiz(); else nextRound();
      });
    } else {
      b.classList.add("wrong"); sfx.bad();
      const m = quiz.marks[quiz.round], fx = { shake: [quiz.round], shatter: [] };
      if (quiz.streak >= 3) {
        quiz.marks.forEach((x, k) => { if (x.chain === quiz.chain && !x.spent) { x.spent = true; fx.shatter.push(k); } });
        m.crack = true; fx.broken = true; sfx.breakCombo();
      }
      m.miss = true; quiz.streak = 0;
      renderProgress(fx);
      Sound.play([clip.oops(w), clip.find(target)]);
    }
  });
  // ilerleme noktaları: combo zinciri, sayaç, kırılma
  function renderProgress(fx = {}) {
    const has = (k, i) => (fx[k] || []).includes(i);
    const lastChain = quiz.streak >= 3 ? quiz.round - (quiz.marks[quiz.round].ok ? 0 : 1) : -1;
    let order = 0;
    $("qProgress").innerHTML = quiz.marks.map((m, i) => {
      const prev = quiz.marks[i - 1];
      const cls = [
        m.ok ? "ok" : i === quiz.round ? "now" : "",
        m.miss ? "miss" : "", m.chain ? "combo" : "", m.spent ? "spent" : "",
        m.chain && prev && prev.chain === m.chain ? "chained" : "", m.crack ? "crack" : "",
        has("pop", i) ? "fx-pop" : "", has("ignite", i) ? "fx-ignite" : "", has("shatter", i) ? "fx-shatter" : "", has("shake", i) ? "fx-shake" : "",
      ].filter(Boolean).join(" ");
      const d = has("ignite", i) || has("shatter", i) ? ` style="--d:${order++ * 90}ms"` : "";
      const badge = i === lastChain ? `<b class="cbadge${has("ignite", i) ? " fx-badge" : ""}">x${quiz.streak}</b>` : "";
      return `<i class="${cls}"${d}>${badge}</i>`;
    }).join("") + (fx.broken ? `<b class="cbroke">${esc(t("broken"))}</b>` : "");
  }
  function finishQuiz() {
    quiz.token++;
    $("dStars").innerHTML = Array.from({ length: quiz.earned }, (_, i) => `<svg style="--n:${i}" aria-hidden="true"><use href="#i-star"/></svg>`).join("");
    $("dScore").innerHTML = `<b>${quiz.score}</b> ${esc(t("score"))}${quiz.best >= 3 ? `<small>${esc(t("bestCombo")(quiz.best))}</small>` : ""}`;
    show("done"); sfx.win();
    setTimeout(() => confetti.burst(innerWidth / 2, innerHeight / 3, 120), 150);
    Sound.play(clip.done());
  }
  function leaveQuiz() {
    quiz.token++; Sound.stop(); sfx.pop();
    const f = quiz.from;
    if (f && f.letter) openLetter(f.letter, false); else if (f && f.topic) openTopic(f.topic, false); else show("home");
  }
  $("qHome").addEventListener("click", leaveQuiz);
  $("dAgain").addEventListener("click", () => { sfx.pop(); startQuiz(quiz.from); });
  $("dHome").addEventListener("click", leaveQuiz);

  // ---------- klavye ----------
  document.addEventListener("keydown", (e) => {
    if (!$("guide").hidden) { if (e.key === "Escape") closeGuide(); return; }
    if (!$("setup").hidden) { if (e.key === "Escape") closeSetup(); return; }
    if (!$("zoom").hidden) {
      if (e.key === "Escape") closeZoom(); else if (e.key === "ArrowLeft") openZoom(zi - 1); else if (e.key === "ArrowRight") openZoom(zi + 1);
      return;
    }
    if (current === "letter") {
      if (e.key === "ArrowLeft") step(-1); else if (e.key === "ArrowRight") step(1); else if (e.key === "Escape") show("home");
    } else if (current === "quiz" && e.key === "Escape") leaveQuiz();
  });

  // ---------- büyükler: ad kaydı ----------
  const REC_MS = 3500;
  const Mic = (() => {
    let rec = null, stream = null, timer = 0;
    const safari = /^((?!chrome|chromium|crios|fxios|edg|android).)*safari/i.test(navigator.userAgent);
    const TYPES = safari ? ["audio/mp4", "audio/webm;codecs=opus"] : ["audio/webm;codecs=opus", "audio/ogg;codecs=opus", "audio/webm", "audio/mp4"];
    const can = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    function release() { clearTimeout(timer); if (stream) stream.getTracks().forEach((x) => x.stop()); stream = null; rec = null; }
    async function start(onDone, onError) {
      cancel();
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
      catch (e) { release(); onError(e); return false; }
      const type = TYPES.find((x) => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(x));
      const chunks = [];
      let r;
      try { r = new MediaRecorder(stream, type ? { mimeType: type, audioBitsPerSecond: 48000 } : undefined); } catch (e) { release(); onError(e); return false; }
      rec = r;
      r.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      r.onstop = () => {
        const cancelled = r._cancel; release();
        if (cancelled) return;
        const blob = new Blob(chunks, { type: r.mimeType || type || "audio/webm" });
        if (blob.size < 800) { onError(new Error("short")); return; }
        const fr = new FileReader(); fr.onload = () => onDone(fr.result); fr.onerror = () => onError(fr.error); fr.readAsDataURL(blob);
      };
      r.start();
      timer = setTimeout(stop, REC_MS);
      return true;
    }
    function stop() { if (rec && rec.state !== "inactive") rec.stop(); }
    function cancel() { if (rec) { rec._cancel = true; stop(); } release(); }
    return { can, start, stop, cancel };
  })();

  // fotoğrafı küçült (kare, 192 px)
  function shrinkPhoto(file) {
    return new Promise((res, rej) => {
      const u = URL.createObjectURL(file), im = new Image();
      im.onload = () => {
        const S = 192, c = document.createElement("canvas"); c.width = c.height = S;
        const s = Math.min(im.naturalWidth, im.naturalHeight);
        c.getContext("2d").drawImage(im, (im.naturalWidth - s) / 2, (im.naturalHeight - s) / 2, s, s, 0, 0, S, S);
        URL.revokeObjectURL(u); res(c.toDataURL("image/jpeg", 0.82));
      };
      im.onerror = () => { URL.revokeObjectURL(u); rej(new Error("photo")); };
      im.src = u;
    });
  }

  // ---------- büyükler menüsü: aile ve arkadaşlar ----------
  let draft = null, recording = -1;
  function openSetup() {
    draft = JSON.parse(JSON.stringify(family));
    $("setup").hidden = false; renderSetup();
  }
  function closeSetup() { Mic.cancel(); recording = -1; $("setup").hidden = true; draft = null; $("sErr").textContent = ""; }
  const hintFor = (p) => (p.voice ? t("hintMine") : p.name && knownName(p.name) ? t("hintKnown") : t("hintDevice"));
  function personCard(p, i) {
    const r = recording === i;
    const opts = ROLES.map((x) => `<option value="${x}"${x === p.role ? " selected" : ""}>${esc(t("role")[x])}</option>`).join("");
    return `<div class="person" data-i="${i}">
      <span class="ph"><img src="${esc(faceOf(p))}" alt=""></span>
      <div class="inputs"><select data-f="role" data-i="${i}" aria-label="${esc(t("roleLabel"))}">${opts}</select><input type="text" id="p${i}" data-f="name" data-i="${i}" value="${esc(p.name)}" placeholder="${esc(t("namePh"))}" aria-label="${esc(t("namePh"))}" autocomplete="off"></div>
      <p class="hintline">${esc(hintFor(p))}</p>
      <div class="acts">
        <button class="mini" data-act="hear" data-i="${i}"><svg aria-hidden="true"><use href="#i-sound"/></svg>${esc(t("hear"))}</button>
        ${Mic.can() ? `<button class="mini${r ? " rec" : ""}" data-act="${r ? "stop" : "rec"}" data-i="${i}"><svg aria-hidden="true"><use href="#i-mic"/></svg>${esc(t(r ? "stop" : "record"))}</button>` : ""}
        ${p.voice ? `<button class="mini del" data-act="unrec" data-i="${i}">${esc(t("unrec"))}</button>` : ""}
        <label class="mini"><input type="file" accept="image/*" data-i="${i}" hidden>${esc(t("photo"))}</label>
        ${p.photo ? `<button class="mini del" data-act="unphoto" data-i="${i}">${esc(t("unphoto"))}</button>` : ""}
        <button class="mini del" data-act="remove" data-i="${i}">${esc(t("remove"))}</button>
      </div>
    </div>`;
  }
  function renderSetup() {
    if (!draft) return;
    const focusId = document.activeElement && document.activeElement.id;
    $("sBody").innerHTML = `<h3>${esc(t("deviceTitle"))}</h3><div class="devbox">
        ${standalone() ? "" : `<button class="pill" data-act="guide">${esc(t("installApp"))}</button>`}
      </div>`;
    if (focusId && $(focusId)) { const el = $(focusId); el.focus(); if (el.setSelectionRange && el.value) el.setSelectionRange(el.value.length, el.value.length); }
    $("sSave").textContent = t("save");
    $("sSkip").textContent = t("cancel");
  }
  const setupErr = (m) => { $("sErr").textContent = m || ""; };
  $("sBody").addEventListener("input", (e) => {
    const el = e.target; if (!el.dataset.f) return;
    const p = draft[+el.dataset.i]; p[el.dataset.f] = el.value;
    const hint = el.closest(".person").querySelector(".hintline"); if (hint) hint.textContent = hintFor(p);
  });
  $("sBody").addEventListener("change", async (e) => {
    const el = e.target, p = draft && draft[+el.dataset.i];
    if (!p) return;
    if (el.dataset.f === "role") { p.role = el.value; renderSetup(); return; }
    if (el.type === "file" && el.files[0]) {
      try { p.photo = await shrinkPhoto(el.files[0]); setupErr(); renderSetup(); } catch (x) { setupErr(t("photoFail")); }
    }
  });
  $("sBody").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const act = b.dataset.act, i = +b.dataset.i, p = draft[i];
    if (act === "add") { draft.push({ role: b.dataset.r, name: "", photo: "", voice: "" }); sfx.pop(); renderSetup(); const inp = $(`p${draft.length - 1}`); if (inp) inp.focus(); }
    else if (act === "remove") { if (recording >= 0) { Mic.cancel(); recording = -1; } draft.splice(i, 1); renderSetup(); }
    else if (act === "hear") { if (!p.name && !p.voice) { setupErr(t("typeFirst")); return; } setupErr(); Sound.play([clip.name({ ...p, name: p.name || "…" })]); }
    else if (act === "unphoto") { p.photo = ""; renderSetup(); }
    else if (act === "unrec") { p.voice = ""; renderSetup(); }
    else if (act === "stop") Mic.stop();
    else if (act === "rec") {
      if (!p.name) { setupErr(t("typeFirst")); return; }
      setupErr(); Sound.stop();
      const ok = await Mic.start((data) => { p.voice = data; recording = -1; renderSetup(); Sound.play([clip.name(p)]); },
        (err) => { recording = -1; renderSetup(); setupErr(err && err.name === "NotAllowedError" ? t("micDenied") : t("micFail")); });
      if (ok) { recording = i; renderSetup(); }
    }
    else if (act === "guide") openGuide();
  });
  $("sSave").addEventListener("click", () => {
    const next = draft.map((p) => ({ ...p, name: p.name.trim() })).filter((p) => p.name || p.photo || p.voice);
    if (!store.set(KEY.people, JSON.stringify(next))) { setupErr(t("full")); return; }
    family = next; sfx.pop(); closeSetup();
    if (current === "letter" && page.kind === "letter") openLetter(page.key, false);
  });
  $("sSkip").addEventListener("click", closeSetup);
  $("setup").addEventListener("click", (e) => { if (e.target === e.currentTarget) closeSetup(); });

  // dişli: basılı tutunca açılır (çocuk yanlışlıkla açmasın)
  (() => {
    const g = $("gear"); let timer = 0;
    const cancel = () => { clearTimeout(timer); g.classList.remove("holding"); };
    g.addEventListener("pointerdown", (e) => { e.preventDefault(); g.classList.add("holding"); timer = setTimeout(() => { cancel(); openSetup(); }, 900); });
    for (const ev of ["pointerup", "pointerleave", "pointercancel"]) g.addEventListener(ev, cancel);
    g.addEventListener("click", (e) => { if (e.detail === 0) openSetup(); else if ($("setup").hidden) toast(t("hold")); });
    g.addEventListener("contextmenu", (e) => e.preventDefault());
  })();

  // ---------- ana ekrana ekleme ----------
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /android/i.test(navigator.userAgent);
  const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  let deferredInstall = null;
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredInstall = e; updateInstallBar(); });
  addEventListener("appinstalled", () => { deferredInstall = null; updateInstallBar(); });
  function updateInstallBar() {
    const show = /^https?:$/.test(location.protocol) && !standalone() && store.get(KEY.hideBar, "") !== "1" && (isIOS || isAndroid || deferredInstall);
    $("installBar").hidden = !show;
    $("installGo").textContent = deferredInstall ? t("installBtn") : t("how");
  }
  function openGuide() {
    const steps = (isIOS ? t("ios") : t("android")).map(([a, b, icon]) =>
      `<li><b>${esc(a)}${icon ? `<svg aria-hidden="true"><use href="#${icon}"/></svg>` : ""}</b>${b ? `<span>${esc(b)}</span>` : ""}</li>`).join("");
    $("gBody").innerHTML = `<h2>${esc(t("guideTitle"))}</h2><p class="lead">${esc(t("guideLead"))}</p><ol class="steps">${steps}</ol>
      <div class="sfoot">${deferredInstall ? `<button class="play" data-act="prompt">${esc(t("installBtn"))}</button>` : ""}<button class="${deferredInstall ? "link" : "play"}" data-act="close">${esc(t("gotIt"))}</button></div>`;
    $("guide").hidden = false;
  }
  function closeGuide() { $("guide").hidden = true; }
  async function promptInstall() {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    try { await deferredInstall.userChoice; } catch (e) {}
    deferredInstall = null; closeGuide(); updateInstallBar();
  }
  $("guide").addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) { if (e.target === e.currentTarget) closeGuide(); return; }
    if (b.dataset.act === "close") closeGuide(); else if (b.dataset.act === "prompt") promptInstall();
  });
  $("installGo").addEventListener("click", () => { sfx.pop(); if (deferredInstall) promptInstall(); else openGuide(); });
  $("installX").addEventListener("click", () => { store.set(KEY.hideBar, "1"); updateInstallBar(); toast(t("barLater")); });

  // ---------- internetsiz: servis çalışanı bütün dosyaları ilk açılışta saklar ----------
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
  }

  // ---------- başlangıç ----------
  applyLang();
})();
