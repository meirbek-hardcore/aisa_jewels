(() => {
"use strict";

const T = {
kz: {
  nav_cat: "Каталог", nav_how: "Тапсырыс", nav_del: "Жеткізу",
  eyebrow: "Алматы · әшекейлер мен сыйлықтар", h1: "Әр күнге сәл жарқыл",
  lead: "Күнделікті киюге де, ерекше сәтке де лайық нәзік жиынтықтар. Ұнағанын таңдаңыз, тапсырысты WhatsApp-та бір хабарламамен рәсімдейміз.",
  cta_cat: "Каталогты қарау", cta_wa: "WhatsApp-қа жазу", scroll: "Төмен",
  marquee: ["Алқалар", "Сырғалар", "Жүзіктер", "Білезіктер", "Жиынтықтар", "Сыйлықтар"],
  cat_eyebrow: "Топтама", cat_title: "Каталог",
  all: "Барлығы", c_set: "Жиынтықтар", c_necklace: "Алқалар", c_earrings: "Сырғалар", c_ring: "Жүзіктер", c_bracelet: "Білезіктер",
  search: "Іздеу", search_l: "Атауы бойынша іздеу", sort_def: "Әдепкі рет", sort_up: "Арзанынан бастап", sort_down: "Қымбатынан бастап",
  empty: "Бұл сұраныс бойынша ештеңе табылмады.", soon: "Каталог жақында толады.",
  out: "Қазір жоқ", new: "Жаңа", hit: "Хит",
  order1: "WhatsApp арқылы тапсырыс беру", add: "Таңдаулыға қосу", added: "Таңдаулыда тұр",
  items: "Құрамы", material: "Материалы", code: "Коды",
  story_eyebrow: "Біз туралы",
  story: "Нәзік жиынтықтар — күнделікті киюге де, ерекше сәтке де, жақын адамға сыйлыққа да.",
  f1_b: "Алматы", f1: "Қала бойынша жеткізу", f2: "Тапсырыс бір хабарламамен", f3: "Бағасы осыдан басталады", f3e_b: "Сыйлық", f3e: "Сыйлыққа лайық жиынтықтар",
  how_eyebrow: "Үш қадам", how_h: "Қалай тапсырыс беремін",
  how1: "Ұнаған әшекейді таңдаңыз немесе бірнешеуін таңдаулыға қосыңыз.",
  how2: "«Тапсырыс беру» батырмасын басыңыз, WhatsApp дайын хабарламамен ашылады.",
  how3: "Мекенжай мен ыңғайлы уақытты сол жерде келісеміз.",
  del_eyebrow: "Шарттар", del_title: "Жеткізу және төлем", del_h: "Жеткізу", pay_h: "Төлем",
  fin_h: "Ұнағаныңызды таптыңыз ба?", fin_p: "WhatsApp-қа жазыңыз — таңдауға көмектесіп, тапсырысты бірден рәсімдейміз.",
  dock_fav: "Таңдаулы", dock_wa: "Жазу",
  fav_title: "Таңдаулылар", fav_empty: "Әзірге бос. Ұнаған әшекейдегі жүрекшені басыңыз.",
  total: "Жалпы", gift: "Сыйлыққа ма? Қалауыңызды жазыңыз (міндетті емес)", order_all: "Барлығына WhatsApp-та тапсырыс беру", remove: "Алып тастау",
  toast_add: "Таңдаулыға қосылды", toast_rm: "Таңдаулыдан алынды",
  msg_hi: "Сәлеметсіз бе! AISA Jewels сайтынан тапсырыс бергім келеді:", msg_q: "Сәлеметсіз бе! AISA Jewels сайтынан жазып тұрмын.", msg_gift: "Қалауым",
  prev: "Алдыңғы фото", next: "Келесі фото", close: "Жабу", view: "Қарау", share: "Бөлісу", copied: "Сілтеме көшірілді",
  title: "AISA Jewels — әшекейлер мен сыйлықтар · Алматы"
},
ru: {
  nav_cat: "Каталог", nav_how: "Как заказать", nav_del: "Доставка",
  eyebrow: "Алматы · украшения и подарки", h1: "Немного блеска в каждый день",
  lead: "Нежные наборы на каждый день и для особенных моментов. Выберите то, что понравилось, а заказ оформим одним сообщением в WhatsApp.",
  cta_cat: "Смотреть каталог", cta_wa: "Написать в WhatsApp", scroll: "Листайте",
  marquee: ["Колье", "Серьги", "Кольца", "Браслеты", "Наборы", "Подарки"],
  cat_eyebrow: "Коллекция", cat_title: "Каталог",
  all: "Все", c_set: "Наборы", c_necklace: "Колье", c_earrings: "Серьги", c_ring: "Кольца", c_bracelet: "Браслеты",
  search: "Поиск", search_l: "Поиск по названию", sort_def: "По умолчанию", sort_up: "Сначала дешевле", sort_down: "Сначала дороже",
  empty: "По этому запросу ничего не нашлось.", soon: "Каталог скоро пополнится.",
  out: "Нет в наличии", new: "Новинка", hit: "Хит",
  order1: "Заказать в WhatsApp", add: "Добавить в избранное", added: "В избранном",
  items: "Состав", material: "Материал", code: "Код",
  story_eyebrow: "О нас",
  story: "Нежные наборы — на каждый день, для особенного момента и в подарок близкому человеку.",
  f1_b: "Алматы", f1: "Доставка по городу", f2: "Заказ одним сообщением", f3: "Цены начинаются от", f3e_b: "Подарок", f3e: "Наборы для подарка",
  how_eyebrow: "Три шага", how_h: "Как заказать",
  how1: "Выберите украшение или добавьте несколько в избранное.",
  how2: "Нажмите «Заказать», WhatsApp откроется с готовым сообщением.",
  how3: "Адрес и удобное время согласуем там же.",
  del_eyebrow: "Условия", del_title: "Доставка и оплата", del_h: "Доставка", pay_h: "Оплата",
  fin_h: "Нашли то самое?", fin_p: "Напишите в WhatsApp — поможем выбрать и сразу оформим заказ.",
  dock_fav: "Избранное", dock_wa: "Написать",
  fav_title: "Избранное", fav_empty: "Пока пусто. Нажмите на сердечко у украшения.",
  total: "Итого", gift: "Это подарок? Напишите пожелание (необязательно)", order_all: "Заказать всё в WhatsApp", remove: "Убрать",
  toast_add: "Добавлено в избранное", toast_rm: "Убрано из избранного",
  msg_hi: "Здравствуйте! Хочу заказать с сайта AISA Jewels:", msg_q: "Здравствуйте! Пишу с сайта AISA Jewels.", msg_gift: "Пожелание",
  prev: "Предыдущее фото", next: "Следующее фото", close: "Закрыть", view: "Смотреть", share: "Поделиться", copied: "Ссылка скопирована",
  title: "AISA Jewels — украшения и подарки · Алматы"
}
};

const CATS = ["set", "necklace", "earrings", "ring", "bracelet"];
const CH = '<path pathLength="1" d="M12 22Q60 92 108 22"/>';
const P = (inner, link) => CH + '<g class="pend">' + (link ? '<path pathLength="1" d="M60 57V' + link + '"/>' : "") + inner + "</g>";
const MOTIF = {
  heart: P('<path class="f" pathLength="1" d="M60 92C44 80 46 68 54 68c4 0 6 4 6 6 0-2 2-6 6-6 8 0 10 12-6 24Z"/>', 73),
  star: P('<path pathLength="1" d="M60 62v32M44 78h32M49 67l22 22M71 67 49 89"/>', 62),
  circle: P('<circle class="f" pathLength="1" cx="60" cy="78" r="13"/>', 65),
  butterfly: P('<path class="f" pathLength="1" d="M60 78C52 64 40 64 42 74c1 6 10 6 18 4-8 2-14 8-10 13s9-5 10-13c1 8 6 17 10 13s-2-11-10-13c8 2 17 2 18-4 2-10-10-10-18 4Z"/>', 76),
  bow: P('<path class="f" pathLength="1" d="M60 78 44 68v20ZM60 78l16-10v20Z"/><circle pathLength="1" cx="60" cy="78" r="2.5"/>', 75.5),
  v: P('<path pathLength="1" d="M46 66l14 24 14-24"/>'),
  stone: P('<path class="f" pathLength="1" d="M60 62l12 14-12 18-12-18ZM48 76h24"/>', 62),
  ring: '<circle pathLength="1" cx="60" cy="68" r="22"/><path pathLength="1" d="M60 34l7 6-7 7-7-7Z"/>'
};
const TINTS = ["#F4E6EA", "#F5EADF", "#EEE7F2", "#F7E4E2", "#F1EBE4"];
const HEART = '<path d="M12 20.5C5 15.6 3 12 3 8.9 3 6.2 5 4.5 7.3 4.5c1.9 0 3.6 1.1 4.7 3 1.1-1.9 2.8-3 4.7-3C19 4.5 21 6.2 21 8.9c0 3.1-2 6.7-9 11.6Z"/>';

const DATA = window.AISA || { settings: {}, products: [] };
const SET = DATA.settings || {};
const PRODUCTS = (DATA.products || []).filter(p => p && p.id);
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
const S = { lang: "kz", favs: new Set(), cat: "all", sort: "def", q: "" };

const $ = id => document.getElementById(id);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const t = k => T[S.lang][k] ?? k;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function el(tag, props, ...kids) {
  const e = document.createElement(tag);
  for (const k in props || {}) {
    const v = props[k];
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "text") e.textContent = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat()) {
    if (c == null || c === false) continue;
    e.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return e;
}
function svg(inner, viewBox, cls) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", viewBox || "0 0 120 120");
  s.setAttribute("aria-hidden", "true");
  if (cls) s.setAttribute("class", cls);
  s.innerHTML = inner; // constant markup only, never user data
  return s;
}
const motif = p => {
  const s = svg(MOTIF[p.motif] || MOTIF.heart, "0 0 120 120", "motif");
  s.querySelectorAll("[pathLength]").forEach(n => n.classList.add("dr"));
  if (p.tone && /^#[0-9a-f]{3,8}$/i.test(p.tone)) s.style.setProperty("--tone", p.tone);
  return s;
};
const money = n => (Number(n) || 0).toLocaleString("ru-RU").replace(/\s/g, " ") + " ₸";
const pick = (p, kz, ru) => (S.lang === "kz" ? (p[kz] || p[ru]) : (p[ru] || p[kz])) || "";
const nm = p => pick(p, "nameKz", "nameRu");
const items = p => pick(p, "itemsKz", "itemsRu");
const desc = p => pick(p, "descKz", "descRu");
const photos = p => Array.isArray(p.photos) ? p.photos.filter(x => typeof x === "string" && x) : [];
const tint = p => TINTS[Math.max(0, PRODUCTS.indexOf(p)) % TINTS.length];
function pic(p, lazy = true) {
  const ph = photos(p);
  if (!ph.length) return motif(p);
  const i = el("img", { src: ph[0], alt: nm(p), loading: lazy ? "lazy" : null, decoding: "async" });
  i.addEventListener("error", () => i.replaceWith(motif(p)));
  return i;
}
const waNum = () => String(SET.whatsapp || "").replace(/\D/g, "");
const wa = text => "https://wa.me/" + waNum() + "?text=" + encodeURIComponent(text);
const line = p => "• " + nm(p) + (p.code ? " (" + p.code + ")" : "") + ", " + money(p.price);
const visible = () => PRODUCTS.filter(p => p.visible !== false);

/* ---------- reveal on scroll ---------- */
const io = "IntersectionObserver" in window
  ? new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
  : null;
const watch = n => io ? io.observe(n) : n.classList.add("in");

/* ---------- text splitting ---------- */
function splitWords(node, text, cls) {
  node.replaceChildren();
  node.setAttribute("aria-label", text);
  text.split(/\s+/).forEach((w, i) => {
    if (cls === "w") node.append(el("span", { class: "w", "aria-hidden": "true" }, el("span", { class: "wi", style: "--i:" + i, text: w })), " ");
    else node.append(el("span", { class: cls, "aria-hidden": "true", text: w }), " ");
  });
}

/* ---------- language ---------- */
function applyLang() {
  document.documentElement.lang = S.lang === "kz" ? "kk" : "ru";
  document.title = t("title");
  $$("[data-i]").forEach(n => { n.textContent = t(n.dataset.i); });
  $("langKz").setAttribute("aria-pressed", S.lang === "kz");
  $("langRu").setAttribute("aria-pressed", S.lang === "ru");
  $("q").placeholder = t("search");
  $("q").setAttribute("aria-label", t("search_l"));
  $("sort").setAttribute("aria-label", t("sort_def"));
  $$("[data-fav-open]").forEach(b => b.setAttribute("aria-label", t("fav_title")));
  $$(".x").forEach(b => b.setAttribute("aria-label", t("close")));
  splitWords($("h1"), t("h1"), "w");
  splitWords($("storyText"), t("story"), "fw");
  storyWords = $$(".fw", $("storyText"));
  storyLit = -1;
  const mq = $("marquee");
  mq.replaceChildren();
  for (let k = 0; k < 4; k++) for (const w of t("marquee")) mq.append(el("span", { text: w }));
  renderInfo(); renderChips(); renderGrid(); renderFav();
  if ($("pDlg").open && S.openId) openProduct(S.openId, true);
  onScroll();
}

function renderInfo() {
  const kz = S.lang === "kz";
  $("delText").textContent = (kz ? (SET.deliveryKz || SET.deliveryRu) : (SET.deliveryRu || SET.deliveryKz)) || t("f1");
  $("payText").textContent = (kz ? (SET.payKz || SET.payRu) : (SET.payRu || SET.payKz)) || "WhatsApp";
  $$("[data-wa]").forEach(a => { a.href = wa(t("msg_q")); });
  const n = waNum();
  $("footWa").textContent = "+" + n.replace(/^(\d)(\d{3})(\d{3})(\d{2})(\d{2})$/, "$1 $2 $3 $4 $5");
  const ig = String(SET.instagram || "aisa_jewels").replace(/[^\w.]/g, "");
  const igUrl = "https://www.instagram.com/" + ig + "/";
  $("footIg").textContent = "@" + ig; $("footIg").href = igUrl; $("igBtn").href = igUrl;
  const pr = visible().map(p => Number(p.price)).filter(x => x > 0);
  if (pr.length) {
    S.minPrice = Math.min(...pr);
    $("fact3s").textContent = t("f3");
    if ($("fact3").classList.contains("counted") || RM) $("fact3b").textContent = money(S.minPrice);
    else if (!$("fact3b").textContent) $("fact3b").textContent = money(0);
  } else {
    $("fact3b").textContent = t("f3e_b"); $("fact3s").textContent = t("f3e");
  }
}

/* ---------- catalog ---------- */
function renderChips() {
  const have = CATS.filter(c => visible().some(p => p.cat === c));
  if (S.cat !== "all" && !have.includes(S.cat)) S.cat = "all";
  const box = $("chips"); box.replaceChildren();
  if (have.length < 2) return;
  for (const c of ["all", ...have]) box.append(el("button", {
    type: "button", class: "chip", "aria-pressed": String(S.cat === c), text: c === "all" ? t("all") : t("c_" + c),
    onclick: () => { S.cat = c; renderChips(); renderGrid(); }
  }));
}
function heartBtn(p) {
  const on = S.favs.has(p.id);
  const b = el("button", {
    type: "button", class: "heart", "data-fav": p.id, "aria-pressed": String(on), "aria-label": on ? t("added") : t("add"),
    onclick: e => { e.stopPropagation(); toggleFav(p.id); }
  });
  b.append(svg(HEART, "0 0 24 24"));
  return b;
}
function tiltify(card) {
  if (!FINE || RM) return;
  const tile = card.querySelector(".tile");
  card.addEventListener("pointermove", e => {
    const r = tile.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.classList.add("tilting");
    tile.style.setProperty("--ry", ((x - 0.5) * 10).toFixed(2) + "deg");
    tile.style.setProperty("--rx", ((0.5 - y) * 10).toFixed(2) + "deg");
    tile.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
    tile.style.setProperty("--my", (y * 100).toFixed(1) + "%");
  });
  card.addEventListener("pointerleave", () => {
    card.classList.remove("tilting");
    tile.style.setProperty("--rx", "0deg"); tile.style.setProperty("--ry", "0deg");
  });
}
function renderGrid() {
  const g = $("grid"), note = $("gridNote");
  g.replaceChildren(); note.hidden = true;
  let list = visible();
  if (!list.length) { note.hidden = false; note.textContent = t("soon"); return; }
  if (S.cat !== "all") list = list.filter(p => p.cat === S.cat);
  const q = S.q.trim().toLowerCase();
  if (q) list = list.filter(p => ((p.nameKz || "") + " " + (p.nameRu || "") + " " + (p.code || "")).toLowerCase().includes(q));
  if (S.sort === "up") list = [...list].sort((a, b) => a.price - b.price);
  if (S.sort === "down") list = [...list].sort((a, b) => b.price - a.price);
  $("count").textContent = list.length || "";
  if (!list.length) { note.hidden = false; note.textContent = t("empty"); return; }
  const cols = innerWidth <= 760 ? 2 : 3;
  list.forEach((p, i) => {
    const has = photos(p).length > 0;
    const tile = el("div", { class: "tile", style: "--tint:" + tint(p) }, pic(p),
      has ? null : el("i", { class: "spark", style: "--sd:" + ((i * 0.7) % 3.2).toFixed(1) + "s" }),
      el("i", { class: "sheen" }));
    if (p.inStock === false) tile.append(el("span", { class: "badge out", text: t("out") }));
    else if (p.badge === "new" || p.badge === "hit") tile.append(el("span", { class: "badge " + p.badge, text: t(p.badge) }));
    const price = el("div", { class: "price" }, money(p.price), p.oldPrice > p.price ? el("s", { text: money(p.oldPrice) }) : null);
    const card = el("article", { class: "card", style: "--d:" + (i % cols) * 90 + "ms" },
      tile, heartBtn(p), el("h3", { text: nm(p) }),
      items(p) ? el("div", { class: "meta", text: items(p) }) : null, price,
      el("button", { type: "button", class: "open", "aria-label": nm(p), onclick: () => openProduct(p.id) }));
    tiltify(card);
    g.append(card);
    watch(card);
  });
}

/* ---------- dialogs ---------- */
function openDlg(d, hash) {
  d.classList.remove("closing");
  d.style.transform = ""; d.style.transition = "";
  if (!d.open) {
    try { history.pushState({ dlg: d.id }, "", hash || location.pathname + location.search); } catch (e) {}
    d.showModal();
  }
  document.documentElement.classList.add("lock");
  const sc = d.querySelector(".sheet__scroll"); if (sc) sc.scrollTop = 0;
}
function closeDlg(d, instant) {
  if (!d.open || d.classList.contains("closing")) return;
  const done = () => {
    clearTimeout(timer); d.removeEventListener("animationend", onEnd);
    d.classList.remove("closing"); d.close();
    d.style.transform = ""; d.style.transition = "";
  };
  const onEnd = e => { if (e.target === d) done(); };
  let timer = 0;
  if (RM || instant) return done();
  d.classList.add("closing");
  d.addEventListener("animationend", onEnd);
  timer = setTimeout(done, 450);
}
$$("dialog").forEach(d => {
  d.addEventListener("cancel", e => { e.preventDefault(); closeDlg(d); });
  d.addEventListener("click", e => { if (e.target === d) closeDlg(d); });
  d.addEventListener("close", () => {
    if (!document.querySelector("dialog[open]")) document.documentElement.classList.remove("lock");
    if (d.id === "pDlg") S.openId = null;
    if (history.state && history.state.dlg === d.id) { try { history.back(); } catch (e) {} }
  });
  $$("[data-close]", d).forEach(b => b.addEventListener("click", () => closeDlg(d)));
  // swipe down to close (mobile sheet)
  const grab = d.querySelector("[data-grab]");
  if (!grab) return;
  let y0 = 0, dy = 0, drag = false;
  grab.addEventListener("pointerdown", e => { drag = true; y0 = e.clientY; dy = 0; d.style.transition = "none"; grab.setPointerCapture(e.pointerId); });
  grab.addEventListener("pointermove", e => { if (!drag) return; dy = Math.max(0, e.clientY - y0); d.style.transform = "translateY(" + dy + "px)"; });
  const end = () => {
    if (!drag) return; drag = false;
    d.style.transition = "transform .3s cubic-bezier(.2,.8,.2,1)";
    if (dy > 90) { d.style.transform = "translateY(100%)"; setTimeout(() => closeDlg(d, true), 280); }
    else d.style.transform = "";
  };
  grab.addEventListener("pointerup", end); grab.addEventListener("pointercancel", end);
});

const productUrl = p => location.origin + location.pathname + "#p=" + encodeURIComponent(p.id);
function shareBtn(p) {
  const b = el("button", { type: "button", class: "share", onclick: async () => {
    const url = productUrl(p), title = nm(p) + " — AISA Jewels";
    if (navigator.share) { try { await navigator.share({ title, text: title + ", " + money(p.price), url }); } catch (e) {} return; }
    try { await navigator.clipboard.writeText(url); toast(t("copied")); } catch (e) { prompt(t("share"), url); }
  } }, svg('<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.5M8.3 13.2l7.4 4.5"/>', "0 0 24 24"), el("span", { text: t("share") }));
  return b;
}
function openProduct(id, keep) {
  const p = PRODUCTS.find(x => x.id === id); if (!p) return;
  S.openId = id;
  const body = $("pBody"); body.replaceChildren();
  const ph = photos(p);
  const gal = el("div", { class: "gal", style: "--tint:" + tint(p) });
  if (ph.length) for (const src of ph) gal.append(el("div", {}, el("img", { src, alt: nm(p), decoding: "async" })));
  else gal.append(el("div", {}, motif(p)));
  const gw = el("div", { class: "galwrap" }, gal);
  if (ph.length > 1) {
    const step = d => gal.scrollBy({ left: d * gal.clientWidth, behavior: RM ? "auto" : "smooth" });
    gw.append(el("div", { class: "galnav" },
      el("button", { type: "button", "aria-label": t("prev"), text: "←", onclick: () => step(-1) }),
      el("button", { type: "button", "aria-label": t("next"), text: "→", onclick: () => step(1) })));
    gal.tabIndex = 0;
    gal.addEventListener("keydown", e => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
  }
  const dl = el("dl", {});
  if (items(p)) dl.append(el("dt", { text: t("items") }), el("dd", { text: items(p) }));
  if (p.material) dl.append(el("dt", { text: t("material") }), el("dd", { text: p.material }));
  if (p.code) dl.append(el("dt", { text: t("code") }), el("dd", { text: p.code }));
  const on = S.favs.has(p.id), stock = p.inStock !== false;
  const favB = el("button", { type: "button", class: "btn ghost", "data-fav-text": p.id, text: on ? t("added") : t("add"), onclick: () => toggleFav(p.id) });
  const info = el("div", { class: "pinfo" },
    (p.badge === "new" || p.badge === "hit") && stock ? el("span", { class: "badge", text: t(p.badge) }) : null,
    el("h2", { id: "pName", text: nm(p) }),
    el("div", { class: "prow" },
      el("div", { class: "price" }, money(p.price), p.oldPrice > p.price ? el("s", { text: money(p.oldPrice) }) : null, stock ? null : el("span", { class: "pill", text: t("out") })),
      shareBtn(p)),
    desc(p) ? el("p", { text: desc(p) }) : null,
    dl.children.length ? dl : null,
    el("div", { class: "pbar" },
      el("a", { class: "btn", href: wa(t("msg_hi") + "\n" + line(p)), target: "_blank", rel: "noopener", text: t("order1"), "aria-disabled": stock ? null : "true" }),
      favB));
  body.append(gw, info);
  if (!keep) openDlg($("pDlg"), "#p=" + encodeURIComponent(p.id));
}

/* ---------- favourites ---------- */
function saveFavs() { try { localStorage.setItem("aisa_favs", JSON.stringify([...S.favs])); } catch (e) {} }
let toastTimer = 0;
function toast(msg) {
  const n = $("toast"), host = document.querySelector("dialog[open]") || document.body;
  if (n.parentNode !== host) host.append(n);
  n.textContent = msg; void n.offsetWidth; n.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => n.classList.remove("show"), 1900);
}
function burst(from) {
  if (RM || !from.animate) return;
  const r = from.getBoundingClientRect();
  if (!r.width) return;
  const host = from.closest("dialog") || document.body;
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 6.283 + Math.random() * 0.6, d = 26 + Math.random() * 22;
    const s = el("i", { class: "bit" + (i % 2 ? " g" : "") });
    s.style.left = r.left + r.width / 2 + "px"; s.style.top = r.top + r.height / 2 + "px";
    host.append(s);
    s.animate([
      { transform: "translate(-50%,-50%) scale(.2) rotate(0deg)", opacity: 1 },
      { transform: "translate(calc(-50% + " + (Math.cos(a) * d).toFixed(1) + "px),calc(-50% + " + (Math.sin(a) * d).toFixed(1) + "px)) scale(1) rotate(90deg)", opacity: 1, offset: 0.6 },
      { transform: "translate(calc(-50% + " + (Math.cos(a) * d * 1.25).toFixed(1) + "px),calc(-50% + " + (Math.sin(a) * d * 1.25 + 8).toFixed(1) + "px)) scale(0) rotate(140deg)", opacity: 0 }
    ], { duration: 650 + Math.random() * 250, easing: "cubic-bezier(.2,.8,.2,1)" }).onfinish = () => s.remove();
  }
}
function toggleFav(id) {
  const on = !S.favs.has(id);
  on ? S.favs.add(id) : S.favs.delete(id);
  saveFavs();
  $$('[data-fav="' + id + '"]').forEach(b => {
    b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", on ? t("added") : t("add"));
    b.classList.remove("pop"); if (on) { void b.offsetWidth; b.classList.add("pop"); burst(b); }
  });
  $$('[data-fav-text="' + id + '"]').forEach(b => { b.textContent = on ? t("added") : t("add"); });
  if (navigator.vibrate && on) { try { navigator.vibrate(12); } catch (e) {} }
  if (!$("fDlg").open) toast(t(on ? "toast_add" : "toast_rm"));
  renderFav(true);
}
function renderFav(bump) {
  const list = visible().filter(p => S.favs.has(p.id));
  $$("[data-fav-count]").forEach(c => {
    c.hidden = !list.length; c.textContent = list.length;
    if (bump) { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
  });
  const box = $("fList"); box.replaceChildren();
  $("fFoot").hidden = !list.length;
  if (!list.length) { box.append(el("div", { class: "favempty" }, svg(HEART, "0 0 24 24"), el("p", { text: t("fav_empty") }))); return; }
  list.forEach((p, i) => box.append(el("div", { class: "frow", style: "--d:" + i * 50 + "ms" },
    el("div", { class: "tile", style: "--tint:" + tint(p) }, pic(p, false)),
    el("div", {}, el("b", { text: nm(p) }), el("span", { class: "price", text: money(p.price) })),
    el("button", { type: "button", text: t("remove"), onclick: () => toggleFav(p.id) }))));
  $("fTotal").textContent = money(list.reduce((s, p) => s + (Number(p.price) || 0), 0));
  favLink();
}
function favLink() {
  const list = visible().filter(p => S.favs.has(p.id));
  let m = t("msg_hi") + "\n" + list.map(line).join("\n") + "\n" + t("total") + ": " + money(list.reduce((s, p) => s + (Number(p.price) || 0), 0));
  const g = $("giftNote").value.trim(); if (g) m += "\n" + t("msg_gift") + ": " + g;
  $("fOrder").href = wa(m);
}

/* ---------- scroll-driven effects ---------- */
const top = $("top"), bar = $("progress"), art = $("heroArt"), story = $("story"), steps = $("steps"), giant = $("giant"), finale = $("finale");
const stepLis = $$("li", steps);
let storyWords = [], storyLit = -1, lastY = window.scrollY, ticking = false, swing = 0;
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(tick); } }
function tick() {
  ticking = false;
  const y = window.scrollY, vh = innerHeight, dy = y - lastY; lastY = y;
  const max = document.documentElement.scrollHeight - vh;
  bar.style.transform = "scaleX(" + (max > 0 ? clamp(y / max, 0, 1) : 0) + ")";
  top.classList.toggle("solid", y > 30);
  if (dy > 4 && y > 360) top.classList.add("away"); else if (dy < -4 || y <= 360) top.classList.remove("away");
  swing += clamp(dy, -60, 60) * 0.02;
  if (!RM && y < vh * 1.2) art.style.transform = "translate3d(0," + (y * 0.2).toFixed(1) + "px,0)";

  // story: words light up as you scroll
  const sr = story.getBoundingClientRect();
  if (sr.top < vh && sr.bottom > 0 && storyWords.length) {
    const tr = $("storyText").getBoundingClientRect();
    const p = RM ? 1 : clamp((vh * 0.82 - tr.top) / (tr.height + vh * 0.32), 0, 1);
    const lit = Math.round(p * storyWords.length);
    if (lit !== storyLit) { storyWords.forEach((w, i) => w.classList.toggle("on", i < lit)); storyLit = lit; }
  }
  // steps: line fills
  const st = steps.getBoundingClientRect();
  if (st.top < vh && st.bottom > 0) {
    const p = RM ? 1 : clamp((vh * 0.8 - st.top) / (innerWidth <= 760 ? st.height : vh * 0.5), 0, 1);
    steps.style.setProperty("--p", p.toFixed(3));
    stepLis.forEach((li, i) => li.classList.toggle("on", p > i / stepLis.length + 0.04));
  }
  // finale: giant wordmark slides
  const fr = finale.getBoundingClientRect();
  if (!RM && fr.top < vh && fr.bottom > 0) giant.style.transform = "translate3d(" + (-(vh - fr.top) * 0.28).toFixed(1) + "px,0,0)";
}
addEventListener("scroll", onScroll, { passive: true });
let rsz = 0;
addEventListener("resize", () => { clearTimeout(rsz); rsz = setTimeout(() => { sizeSparks(); onScroll(); }, 150); });

/* ---------- price count-up ---------- */
if (io) {
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (!e.isIntersecting) return; o.disconnect();
    const f = $("fact3"); f.classList.add("counted");
    if (!S.minPrice) return;
    if (RM) { $("fact3b").textContent = money(S.minPrice); return; }
    const t0 = performance.now(), dur = 1300;
    (function step(now) {
      const k = clamp((now - t0) / dur, 0, 1), e2 = 1 - Math.pow(1 - k, 4);
      $("fact3b").textContent = money(Math.round(S.minPrice * e2 / 10) * 10);
      if (k < 1) requestAnimationFrame(step); else $("fact3b").textContent = money(S.minPrice);
    })(t0);
  }), { threshold: 0.5 }).observe($("fact3"));
} else $("fact3").classList.add("counted");

/* ---------- hero: sparkles + swinging pendants ---------- */
const cv = $("sparks"), cx = cv.getContext("2d"), hero = $("hero");
let W = 0, H = 0, sparks = [], heroOn = false, raf = 0, tPrev = 0;
const pend = [
  { el: $("pendA"), x: 260, y: 192.5, a: 0, v: 0, k: 40, c: 2.4, g: 1, ph: 0 },
  { el: $("pendB"), x: 260, y: 310, a: 0, v: 0, k: 26, c: 1.7, g: 1.35, ph: 1.7 }
];
function sizeSparks() {
  const r = hero.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
  W = r.width; H = r.height;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const n = Math.round(clamp(W * H / 26000, 16, 46));
  sparks = Array.from({ length: n }, (_, i) => ({
    x: Math.random() * W, y: Math.random() * H, r: 2 + Math.random() * 5.5,
    ph: Math.random() * 6.28, sp: 0.5 + Math.random() * 1.1, vy: 4 + Math.random() * 9, gold: i % 3 === 0
  }));
}
function star(x, y, r) {
  cx.beginPath();
  cx.moveTo(x, y - r); cx.quadraticCurveTo(x, y, x + r, y); cx.quadraticCurveTo(x, y, x, y + r);
  cx.quadraticCurveTo(x, y, x - r, y); cx.quadraticCurveTo(x, y, x, y - r); cx.fill();
}
function frame(now) {
  raf = 0;
  if (!heroOn || document.hidden) return;
  const dt = Math.min(0.034, (now - tPrev) / 1000 || 0.016); tPrev = now;
  const tt = now / 1000;
  cx.clearRect(0, 0, W, H);
  for (const s of sparks) {
    s.y -= s.vy * dt; if (s.y < -10) { s.y = H + 10; s.x = Math.random() * W; }
    const a = Math.pow(Math.sin(tt * s.sp + s.ph) * 0.5 + 0.5, 3);
    if (a < 0.02) continue;
    cx.globalAlpha = a * 0.85; cx.fillStyle = s.gold ? "#C9A46A" : "#D9A0B1";
    star(s.x, s.y, s.r);
  }
  cx.globalAlpha = 1;
  for (const p of pend) {
    p.v += swing * p.g * 8;
    p.v += (-p.k * p.a - p.c * p.v) * dt;
    p.a = clamp(p.a + p.v * dt, -26, 26);
    const idle = Math.sin(tt * 0.9 + p.ph) * 1.1;
    p.el.setAttribute("transform", "rotate(" + (p.a + idle).toFixed(2) + " " + p.x + " " + p.y + ")");
  }
  swing *= 0.8;
  raf = requestAnimationFrame(frame);
}
function startHero() { if (!raf && heroOn && !RM) { tPrev = performance.now(); raf = requestAnimationFrame(frame); } }
if (!RM && io) {
  sizeSparks();
  new IntersectionObserver(es => { heroOn = es[0].isIntersecting; startHero(); }).observe(hero);
  document.addEventListener("visibilitychange", startHero);
  const tilt = $("heroTilt");
  hero.addEventListener("pointermove", e => {
    swing += clamp(e.movementX || 0, -40, 40) * 0.012;
    if (!FINE) return;
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    tilt.style.transform = "translate3d(" + (x * -22).toFixed(1) + "px," + (y * -16).toFixed(1) + "px,0) rotate(" + (x * 2.4).toFixed(2) + "deg)";
  });
  hero.addEventListener("pointerleave", () => { tilt.style.transform = ""; });
}

/* ---------- phone tilt swings the pendants (where no permission prompt is needed) ---------- */
if (!RM && !FINE && "DeviceOrientationEvent" in window && typeof DeviceOrientationEvent.requestPermission !== "function") {
  let g0 = null;
  addEventListener("deviceorientation", e => {
    if (!heroOn || e.gamma == null) return;
    if (g0 != null) swing += clamp(e.gamma - g0, -6, 6) * 0.06;
    g0 = e.gamma;
  }, { passive: true });
}

/* ---------- "view" cursor over product tiles (desktop) ---------- */
if (FINE && !RM) {
  const cur = el("div", { class: "cur", "aria-hidden": "true" }, el("span", { "data-i": "view", text: t("view") }));
  document.body.append(cur);
  document.documentElement.classList.add("cur-on");
  let tx = 0, ty = 0, x = 0, y = 0, on = false, run = 0;
  const loop = () => {
    x += (tx - x) * 0.22; y += (ty - y) * 0.22;
    cur.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
    run = on || Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0;
  };
  $("grid").addEventListener("pointermove", e => {
    const hit = e.target.closest && e.target.closest(".open");
    tx = e.clientX; ty = e.clientY;
    if (hit && !on) { x = tx; y = ty; }
    on = !!hit; cur.classList.toggle("on", on);
    if (!run) run = requestAnimationFrame(loop);
  });
  const off = () => { on = false; cur.classList.remove("on"); };
  $("grid").addEventListener("pointerleave", off);
  addEventListener("scroll", off, { passive: true });
  $("grid").addEventListener("click", off);
}

/* ---------- browser / phone "back" closes an open sheet ---------- */
addEventListener("popstate", () => {
  const want = history.state && history.state.dlg;
  $$("dialog[open]").forEach(d => { if (d.id !== want) closeDlg(d); });
});
function deepLink() {
  const m = /^#p=([\w-]+)$/.exec(location.hash);
  if (!m) return;
  const id = decodeURIComponent(m[1]);
  try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
  if (visible().some(p => p.id === id)) openProduct(id);
}

/* ---------- magnetic buttons (desktop) ---------- */
if (FINE && !RM) $$(".magnet").forEach(b => {
  b.addEventListener("pointermove", e => {
    const r = b.getBoundingClientRect();
    b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * 0.32).toFixed(1) + "px)";
  });
  b.addEventListener("pointerleave", () => { b.style.transform = ""; });
});

/* ---------- events ---------- */
$$("[data-lang]").forEach(b => b.addEventListener("click", () => {
  if (S.lang === b.dataset.lang) return;
  S.lang = b.dataset.lang;
  try { localStorage.setItem("aisa_lang", S.lang); } catch (e) {}
  applyLang();
}));
$("brand").addEventListener("click", e => { e.preventDefault(); scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" }); });
$$("[data-fav-open]").forEach(b => b.addEventListener("click", () => { renderFav(); openDlg($("fDlg")); }));
$("giftNote").addEventListener("input", favLink);
$("q").addEventListener("input", e => { S.q = e.target.value; renderGrid(); });
$("q").addEventListener("keydown", e => { if (e.key === "Enter") e.target.blur(); });
$("sort").addEventListener("change", e => { S.sort = e.target.value; renderGrid(); });

/* ---------- boot ---------- */
try {
  const l = localStorage.getItem("aisa_lang");
  if (l === "kz" || l === "ru") S.lang = l;
  const f = JSON.parse(localStorage.getItem("aisa_favs") || "[]");
  if (Array.isArray(f)) S.favs = new Set(f.filter(x => typeof x === "string" && PRODUCTS.some(p => p.id === x)));
} catch (e) {}
applyLang();
$$("[data-reveal]").forEach(watch);

const t0 = performance.now();
let readied = false;
function ready() {
  if (readied) return; readied = true;
  const seen = document.documentElement.classList.contains("seen");
  try { sessionStorage.setItem("aisa_seen", "1"); } catch (e) {}
  const fast = RM || seen;
  setTimeout(() => { document.body.classList.add("ready"); onScroll(); setTimeout(deepLink, fast ? 0 : 800); }, fast ? 0 : Math.max(0, 1500 - (performance.now() - t0)));
}
const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
fontsReady.then(ready, ready);
setTimeout(ready, 2600);
})();
