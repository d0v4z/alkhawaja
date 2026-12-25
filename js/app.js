/* Al Khawaja · shared site logic (language, menu, cart, WhatsApp orders) */
(function () {
  var D = window.KH, CATIMG = window.KH_CATIMG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  /* ---------- language ---------- */
  var LK = "kh_lang", lang = "en";
  try { lang = localStorage.getItem(LK) || "en"; } catch (e) {}
  var T = {
    add: ["Add", "زيد"], ask: ["Price on WhatsApp", "السعر عالواتساب"], sold: ["Sold out", "خلصت"], from: ["from", "من"],
    items: ["items", "أصناف"], item: ["item", "صنف"], view: ["View order", "شوف الطلب"], added: ["Added: ", "انضاف: "],
    total: ["Total", "المجموع"], ll: ["LBP", "ل.ل"], best: ["Best seller", "الأكثر طلب"], isnew: ["New", "جديد"],
    hi: ["Hi Al Khawaja! I'd like to order:", "مرحبا الخواجة! بدي اطلب:"], name: ["Name", "الاسم"], branch: ["Branch", "الفرع"],
    pickup: ["Pickup", "استلام"], delivery: ["Delivery", "توصيل"], addr: ["Address", "العنوان"], notes: ["Notes", "ملاحظات"],
    needName: ["Please add your name.", "زيد اسمك لو سمحت."], needAddr: ["Please add your address for delivery.", "زيد عنوانك للتوصيل."],
    pickQ: ["Which number do you want to order from?", "من أي رقم بدّك تطلب؟"], pickW: ["Which number do you want to message?", "لأي رقم بدّك تبعت؟"], pickS: ["They all reach this branch. Pick one and WhatsApp opens with your message ready.", "كلّن للفرع نفسه. نقّي رقم والواتساب بيفتح ورسالتك جاهزة."], pickA: ["Pick the branch and number closest to you.", "نقّي الفرع والرقم الأقرب إلك."], close: ["Close", "سكّر"],
    needItems: ["Your order is empty.", "طلبك فاضي."], waOrder: ["Order type", "نوع الطلب"], kfmt: ["K", "K"]
  };
  function t(k) { return T[k] ? T[k][lang === "ar" ? 1 : 0] : k; }
  function tx(o) { return o ? (o[lang] || o.en || "") : ""; }
  function setLang(l) {
    lang = l; try { localStorage.setItem(LK, l); } catch (e) {}
    document.documentElement.lang = l; document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    $$("[data-en]").forEach(function (el) { el.innerHTML = el.getAttribute("data-" + l) || el.getAttribute("data-en"); });
    $$("[data-ph-en]").forEach(function (el) { el.placeholder = el.getAttribute("data-ph-" + l); });
    $$(".lang").forEach(function (b) { b.textContent = l === "ar" ? "EN" : "عربي"; });
    render();
  }

  /* ---------- money: prices are saved in thousands of LBP (350 = 350,000 LBP) ---------- */
  function rate() { return +(D.info && D.info.rate) || 89500; }
  function lbp(n) { return Math.round(Number(n) * 1000).toLocaleString("en-US"); }
  function usd(n) { return "$" + (Number(n) * 1000 / rate()).toFixed(2); }
  function fmt(n) { return n == null || n === "" ? t("ask") : lbp(n) + " " + t("ll"); }
  function fmtLL(n) { return n == null || n === "" ? t("ask") : lbp(n) + " " + t("ll") + " (" + usd(n) + ")"; }
  if (window.LIVE) {
    window.LIVE.money = fmtLL;
    window.LIVE.offerBtn = function (o) {
      if (o.price == null || o.price === "") return '<button class="lv-wa" type="button" data-pick="" data-msg="' + esc(t("hi") + " " + (o.title.en || "")) + '">' + (lang === "ar" ? "اطلب عالواتساب" : "Order on WhatsApp") + "</button>";
      return '<button class="lv-add" data-add="offer-' + esc(o.id) + '" data-o="-1">+ ' + t("add") + "</button>";
    };
  }

  /* ---------- items and cart ---------- */
  var byId = {};
  function index() { byId = {}; D.menu.forEach(function (it) { byId[it.id] = it; }); (window.LIVE && window.LIVE.offers || []).forEach(function (o) {
    if (o.price == null || o.price === "") return;
    byId["offer-" + o.id] = { id: "offer-" + o.id, name: o.title, desc: o.text, price: +o.price, img: o.img, offer: true };
  }); }
  index();
  function priceOf(it, o) { if (!it) return null; if (it.opts && it.opts.length) { var x = it.opts[o]; return x ? x.price : null; } return it.price; }
  function minPrice(it) { if (it.opts && it.opts.length) { var p = it.opts.map(function (x) { return x.price; }).filter(function (v) { return v != null; }); return p.length ? Math.min.apply(null, p) : null; } return it.price; }

  var CK = "kh_cart_v1", cart = [];
  try { cart = JSON.parse(localStorage.getItem(CK) || "[]"); } catch (e) { cart = []; }
  function clean() { cart = cart.filter(function (l) { var it = byId[l.id]; return it && !it.soldout && l.q > 0 && (!(it.opts && it.opts.length) || it.opts[l.o]); }); }
  clean();
  function save() { try { localStorage.setItem(CK, JSON.stringify(cart)); } catch (e) {} paintCart(); }
  function count() { return cart.reduce(function (s, l) { return s + l.q; }, 0); }
  function total() { return cart.reduce(function (s, l) { var p = priceOf(byId[l.id], l.o); return s + (p ? p * l.q : 0); }, 0); }
  function qtyOf(id, o) { var l = cart.filter(function (x) { return x.id === id && x.o === o; })[0]; return l ? l.q : 0; }
  function add(id, o) {
    var it = byId[id]; if (!it || it.soldout) return;
    o = it.opts && it.opts.length ? +o : -1;
    var l = cart.filter(function (x) { return x.id === id && x.o === o; })[0];
    if (l) l.q++; else cart.push({ id: id, o: o, q: 1 });
    save(); toast(t("added") + tx(it.name) + (o >= 0 ? " · " + tx(it.opts[o]) : ""));
    $$(".cartb").forEach(function (b) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); });
    track("add_to_cart", { item: id });
    paintQty(id);
    $$('[data-it="' + id + '"] .addb').forEach(function (b) { b.classList.add("pop"); });
  }
  function setQ(i, q) { if (!cart[i]) return; cart[i].q = q; if (q <= 0) cart.splice(i, 1); save(); renderOrder(); }

  /* ---------- branches and WhatsApp ---------- */
  function branches() { return (D.info && D.info.branches) || []; }
  /* every number of a branch: the admin saves them in "phones", older data has phone and phone2 */
  function phones(b) { return (Array.isArray(b.phones) ? b.phones : [b.phone, b.phone2]).filter(Boolean); }
  function digits(p) { var d = String(p || "").replace(/\D/g, "").replace(/^00/, ""); return d.length <= 8 ? "961" + d.replace(/^0/, "") : d; }
  function waLink(p, msg) { return "https://wa.me/" + digits(p) + (msg ? "?text=" + encodeURIComponent(msg) : ""); }
  function telLink(p) { return "tel:+" + digits(p); }

  /* pop-up: the customer picks which number gets the message */
  var dlg = null;
  function shutPick() { if (!dlg || !dlg.open || dlg.classList.contains("out")) return; dlg.classList.add("out"); setTimeout(function () { dlg.classList.remove("out"); dlg.close(); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 220); }
  function pick(list, msg, order) {
    list = list.filter(function (b) { return phones(b).length; }); if (!list.length) return;
    var one = list.length === 1;
    if (one && phones(list[0]).length === 1) { window.open(waLink(phones(list[0])[0], msg), "_blank"); return; }
    if (!dlg) {
      dlg = document.createElement("dialog"); dlg.className = "pick"; dlg.setAttribute("aria-labelledby", "pickh"); document.body.appendChild(dlg);
      dlg.addEventListener("cancel", function (e) { e.preventDefault(); shutPick(); });
      dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest(".px")) shutPick(); var a = e.target.closest("a"); if (a) { track("number_picked", { branch: a.getAttribute("data-b") }); setTimeout(shutPick, 250); } });
    }
    var n = 0;
    dlg.innerHTML = '<div class="pin"><button class="px" type="button" aria-label="' + t("close") + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h2 id="pickh">' + t(order ? "pickQ" : "pickW") + "</h2><p>" + t(one ? "pickS" : "pickA") + "</p>" +
      list.map(function (b) { return '<div class="pb"><b>' + esc(tx(b.name)) + "</b>" + phones(b).map(function (p) { return '<a style="--i:' + n++ + '" target="_blank" rel="noopener" data-wa data-b="' + esc(b.id) + '" href="' + waLink(p, msg) + '">' + WA_SVG + "<bdi>" + esc(p) + '</bdi><svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></a>'; }).join("") + "</div>"; }).join("") + "</div>";
    dlg.showModal();
  }

  /* ---------- rendering ---------- */
  var sel = {};
  function selOf(it) { var i = sel[it.id] || 0; return it.opts && it.opts[i] ? i : 0; }
  function priceHTML(n) { return n == null || n === "" ? '<span class="pr ask">' + t("ask") + "</span>" : '<span class="pr">' + lbp(n) + "<small>" + t("ll") + "</small><em>" + usd(n) + "</em></span>"; }
  /* items without a photo get a tile in their flavour's colour (no fake photos) */
  var FL = [["nutella", "#7a4329", "#3f1f12"], ["kinder", "#f26b2a", "#9c3712"], ["pistachio", "#8db255", "#4d6e25"], ["lotus", "#d0904c", "#8a5320"],
    ["dubai", "#9bb45d", "#5b3a22"], ["white", "#d8bf97", "#94744a"], ["fruit", "#ee4b6a", "#a3203d"], ["cookie", "#b98245", "#6d4320"],
    ["cake", "#e48ab4", "#a3406e"], ["fettuccine", "#6e3a26", "#2e150b"], ["christmas", "#d8343f", "#7d1018"], ["spreads", "#c2549a", "#6e1f57"]];
  function flav(it) { var n = (it.name.en || "").toLowerCase(); for (var i = 0; i < FL.length; i++) if (n.indexOf(FL[i][0]) > -1) return FL[i]; return [0, "#9a3fa6", "#5c1b66"]; }
  function card(it, n) {
    var hasO = it.opts && it.opts.length, o = hasO ? selOf(it) : -1, p = hasO ? it.opts[o].price : it.price;
    var q = cart.filter(function (l) { return l.id === it.id; }).reduce(function (s, l) { return s + l.q; }, 0);
    var im = it.img ? '<div class="im"><img src="' + esc(it.img) + '" alt="' + esc(tx(it.name)) + '" loading="lazy">' : '<div class="im no" style="--c1:' + flav(it)[1] + ';--c2:' + flav(it)[2] + '"><img src="img/mark.png" alt=""><b>' + esc(tx(it.name)) + "</b>";
    im += it.badge === "new" ? '<span class="tag new">' + t("isnew") + "</span>" : it.best ? '<span class="tag">' + t("best") + "</span>" : "";
    var sz = hasO && it.opts.length > 1 ? '<div class="sz">' + it.opts.map(function (x, i) { return '<button type="button" class="' + (i === o ? "on" : "") + '" data-sz="' + esc(it.id) + '" data-i="' + i + '">' + esc(tx(x)) + "</button>"; }).join("") + "</div>" : "";
    var act = it.soldout ? '<span class="so">' + t("sold") + "</span>" : p == null ? "" :
      '<button class="addb' + (q ? " has" : "") + '" data-add="' + esc(it.id) + '" data-o="' + o + '" aria-label="' + t("add") + " " + esc(tx(it.name)) + '"><i>+</i><span class="l">' + t("add") + '</span><em class="q">' + q + "</em></button>";
    return '<article class="pc rv d' + ((n || 0) % 4) + (it.soldout ? " out" : "") + '" data-it="' + esc(it.id) + '">' + im + "</div>" +
      '<div class="bd"><h3>' + esc(tx(it.name)) + "</h3>" + (tx(it.desc) ? "<p>" + esc(tx(it.desc)) + "</p>" : "") + sz +
      '<div class="ft">' + priceHTML(p) + act + "</div></div></article>";
  }
  function picks() {
    var box = $("#picks-list"); if (!box) return;
    var list = D.menu.filter(function (i) { return i.img && !i.soldout; });
    var flagged = list.filter(function (i) { return i.best; });
    if (flagged.length >= 2) list = flagged;
    else { var P = window.KH_PICKS || []; var pk = P.map(function (id) { return byId[id]; }).filter(function (i) { return i && !i.soldout; }); if (pk.length >= 2) list = pk; }
    box.innerHTML = list.slice(0, 4).map(card).join("") || "";
  }
  function catCards() {
    var box = $("#cats"); if (!box) return;
    box.innerHTML = D.cats.filter(function (c) { return D.menu.some(function (i) { return i.cat === c.id; }); }).map(function (c, n) {
      var its = D.menu.filter(function (i) { return i.cat === c.id; });
      var ps = its.map(minPrice).filter(function (v) { return v != null; });
      var img = CATIMG[c.id] || (its.filter(function (i) { return i.img; })[0] || {}).img || "img/big-box.webp";
      return '<a class="cat rv d' + n + '" href="menu.html#' + esc(c.id) + '"><img src="' + esc(img) + '" alt="" loading="lazy"><span class="ar">↗</span>' +
        '<div class="tx"><b>' + esc(tx(c)) + "</b>" + (ps.length ? "<span>" + t("from") + " " + fmtLL(Math.min.apply(null, ps)) + "</span>" : "") + "</div></a>";
    }).join("");
  }
  function menuPage() {
    var box = $("#mlist"); if (!box) return;
    var cats = D.cats.filter(function (c) { return D.menu.some(function (i) { return i.cat === c.id; }); });
    $("#tabs").innerHTML = cats.map(function (c) { return '<a href="#' + esc(c.id) + '">' + esc(tx(c)) + "</a>"; }).join("");
    box.innerHTML = cats.map(function (c) {
      var its = D.menu.filter(function (i) { return i.cat === c.id; });
      var hasOpts = its.some(function (i) { return i.opts && i.opts.length > 1; });
      return '<section class="mcat" id="' + esc(c.id) + '"><h2>' + esc(tx(c)) + "<sup>" + its.length + "</sup></h2>" +
        (hasOpts ? '<p class="note">' + (lang === "ar" ? "٨ أو ١٢ قطعة، اختار الحجم." : "8 or 12 pieces, pick your size.") + "</p>" : '<p class="note"></p>') +
        '<div class="grid">' + its.map(card).join("") + "</div></section>";
    }).join("") + '<p class="pnote">' + (lang === "ar" ? "الأسعار بالليرة اللبنانية، والدولار على سعر " + rate().toLocaleString("en-US") + " ل.ل." : "Prices in Lebanese pounds. Dollar prices at " + rate().toLocaleString("en-US") + " LBP per $1.") + "</p>";
    spy();
  }
  function paintQty(only) {
    $$("[data-it]").forEach(function (a) {
      var id = a.getAttribute("data-it"), it = byId[id]; if (!it || (only && id !== only)) return;
      var tmp = document.createElement("div"); tmp.innerHTML = card(it); var nw = tmp.firstChild; nw.className = a.className; a.replaceWith(nw);
    });
    observe();
  }
  function tablePage() {
    var box = $("#tlist"); if (!box) return;
    box.innerHTML = D.cats.filter(function (c) { return D.menu.some(function (i) { return i.cat === c.id; }); }).map(function (c) {
      return "<h2>" + esc(tx(c)) + "</h2>" + D.menu.filter(function (i) { return i.cat === c.id; }).map(function (it) {
        var one = function (v) { return v == null ? t("ask") : fmt(v) + " <small>· " + usd(v) + "</small>"; };
        var pr = it.opts && it.opts.length ? it.opts.map(function (o) { return "<small>" + esc(tx(o)) + "</small> " + one(o.price); }).join("<br>") : one(it.price);
        return '<div class="row' + (it.soldout ? " out" : "") + '"><div><b>' + esc(tx(it.name)) + "</b>" + (tx(it.desc) ? "<small>" + esc(tx(it.desc)) + "</small>" : "") +
          (it.soldout ? "<small>" + t("sold") + "</small>" : "") + '</div><div class="pr">' + pr + "</div></div>";
      }).join("");
    }).join("") + '<p class="pnote">' + (lang === "ar" ? "الأسعار بالليرة اللبنانية، والدولار على سعر " + rate().toLocaleString("en-US") + " ل.ل." : "Prices in Lebanese pounds. Dollar prices at " + rate().toLocaleString("en-US") + " LBP per $1.") + "</p>";
    var b = branches().filter(function (x) { return x.id === new URLSearchParams(location.search).get("b"); })[0];
    var bn = $("#tbranch"); if (bn) bn.textContent = b ? tx(b.name) : "";
  }
  var PIN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>';
  function branchCards() {
    var box = $("#blist"); if (!box) return;
    box.innerHTML = branches().map(function (b, n) {
      var ps = phones(b);
      return '<div class="bc rv d' + n + '"><span class="ic">' + PIN_SVG + '</span><div><h3>' + esc(tx(b.name)) + '</h3><div class="w">' + esc(tx(b.where)) + "</div>" +
        '<div class="ph">' + ps.map(function (p) { return '<a href="' + telLink(p) + '">' + esc(p) + "</a>"; }).join("") + "</div>" +
        '<div class="acts"><button class="wa" type="button" data-pick="' + esc(b.id) + '" data-msg="' + esc(t("hi")) + '">' + WA_SVG + "WhatsApp</button>" +
        '<a href="' + telLink(ps[0]) + '">' + (lang === "ar" ? "اتصل" : "Call") + "</a>" +
        (b.map ? '<a target="_blank" rel="noopener" href="' + esc(b.map) + '">' + (lang === "ar" ? "الاتجاهات" : "Directions") + "</a>" : "") + "</div></div></div>";
    }).join("");
  }
  function fabPop() {
    var pop = $(".fab .pop"); if (!pop) return;
    pop.innerHTML = branches().map(function (b) { return "<b>" + esc(tx(b.name)) + "</b><div>" + phones(b).map(function (p) { return '<a target="_blank" rel="noopener" data-wa href="' + waLink(p, t("hi")) + '"><bdi>' + esc(p) + "</bdi></a>"; }).join("") + "</div>"; }).join("");
  }

  /* ---------- order page ---------- */
  function renderOrder() {
    var box = $("#lines"); if (!box) return;
    if (!cart.length) { box.innerHTML = '<div class="empty">' + (lang === "ar" ? "طلبك فاضي لهلّق." : "Your order is empty for now.") + '<br><a class="btn btn-pu" href="menu.html">' + (lang === "ar" ? "شوف المنيو" : "See the menu") + "</a></div>"; }
    else box.innerHTML = cart.map(function (l, i) {
      var it = byId[l.id], p = priceOf(it, l.o);
      var th = it.img ? '<div class="t"><img src="' + esc(it.img) + '" alt=""></div>' : '<div class="t no"><img src="img/mark-pu.png" alt=""></div>';
      return '<div class="line">' + th + '<div class="n"><b>' + esc(tx(it.name)) + "</b><small>" + (l.o >= 0 ? esc(tx(it.opts[l.o])) + " · " : "") + fmt(p) + " · " + usd(p) + '</small></div>' +
        '<div class="qty"><button data-q="' + i + '" data-d="-1" aria-label="-">−</button><span>' + l.q + '</span><button data-q="' + i + '" data-d="1" aria-label="+">+</button></div>' +
        '<div class="p">' + (p ? lbp(p * l.q) + "<small>" + usd(p * l.q) + "</small>" : "—") + "</div></div>";
    }).join("");
    var tt = $("#total"); if (tt) tt.innerHTML = fmt(total()) + "<small>" + usd(total()) + "</small>";
    var bs = $("#bsel"); if (bs && !bs.children.length) bs.innerHTML = branches().map(function (b, i) {
      return '<label><input type="radio" name="branch" value="' + esc(b.id) + '"' + (i === 0 ? " checked" : "") + "><span>" + esc(tx(b.name)) + "<small>" + esc(tx(b.where)) + "</small></span></label>";
    }).join("");
    else if (bs) $$("label", bs).forEach(function (lb, i) { var b = branches()[i]; if (b) lb.querySelector("span").innerHTML = esc(tx(b.name)) + "<small>" + esc(tx(b.where)) + "</small>"; });
    var dn = $("#dnote"); if (dn) { var d = tx(D.info.delivery); dn.hidden = !d; dn.textContent = d; }
  }
  function send(e) {
    e.preventDefault();
    var f = e.target, er = $("#err"); er.textContent = "";
    if (!cart.length) return (er.textContent = t("needItems"));
    var name = f.elements["cname"].value.trim(); if (!name) return (er.textContent = t("needName"));
    var type = f.elements["otype"].value, addr = f.elements["addr"].value.trim();
    if (type === "delivery" && !addr) return (er.textContent = t("needAddr"));
    var b = branches().filter(function (x) { return x.id === f.elements["branch"].value; })[0] || branches()[0];
    var lines = cart.map(function (l) { var it = byId[l.id], p = priceOf(it, l.o); return "• " + l.q + "× " + it.name.en + (l.o >= 0 ? " (" + it.opts[l.o].en + ")" : "") + (p ? " = " + fmt(p * l.q) : ""); });
    var msg = [t("hi"), ""].concat(lines).concat(["", t("total") + ": " + fmtLL(total()), "", t("branch") + ": " + tx(b.name), t("waOrder") + ": " + (type === "delivery" ? t("delivery") : t("pickup")), t("name") + ": " + name]);
    if (type === "delivery") msg.push(t("addr") + ": " + addr);
    var nt = f.elements["notes"].value.trim(); if (nt) msg.push(t("notes") + ": " + nt);
    track("order_sent", { branch: b.id, total: total() });
    pick([b], msg.join("\n"), true);
  }

  /* ---------- cart UI ---------- */
  function paintCart() {
    var n = count();
    $$(".cartb b").forEach(function (b) { b.textContent = n; b.classList.toggle("on", n > 0); });
    var bar = $(".cbar"); if (bar) { bar.classList.toggle("on", n > 0); var s = $(".cbar b"); if (s) s.innerHTML = n + " " + (n === 1 ? t("item") : t("items")) + "<small>" + fmtLL(total()) + "</small>"; }
    document.body.classList.toggle("has-cart", n > 0 && !!bar);
  }
  var toT;
  function toast(m) { var el = $(".toast"); if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); } el.textContent = m; el.classList.add("on"); clearTimeout(toT); toT = setTimeout(function () { el.classList.remove("on"); }, 1700); }

  /* ---------- motion ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function observe() { $$(".rv:not(.in)").forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); }); }
  function countUp() {
    $$("[data-count]").forEach(function (el) {
      if (el._c) return; el._c = 1;
      var to = parseFloat(el.getAttribute("data-count")), suf = el.getAttribute("data-suf") || "", dec = to % 1 ? 1 : 0;
      var go = function () { var s = performance.now(); (function f(n) { var k = Math.min(1, (n - s) / 1400), e = 1 - Math.pow(1 - k, 3); el.textContent = (to * e).toFixed(dec) + suf; if (k < 1) requestAnimationFrame(f); })(s); };
      if (!io || matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = to + suf; return; }
      var o = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { go(); o.disconnect(); } }, { threshold: .4 }); o.observe(el);
    });
  }
  var mo = null;
  function spy() {
    var tabs = $$("#tabs a"); if (!tabs.length || !("IntersectionObserver" in window)) return;
    if (mo) mo.disconnect();
    mo = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { tabs.forEach(function (a) { var on = a.getAttribute("href") === "#" + x.target.id; a.classList.toggle("on", on); if (on) a.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); }); } }); }, { rootMargin: "-45% 0px -50% 0px" });
    $$(".mcat").forEach(function (s) { mo.observe(s); });
  }
  function track(ev, data) { try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: ev }, data || {})); if (window.clarity) window.clarity("event", ev); } catch (x) {} }

  function render() { index(); clean(); picks(); catCards(); menuPage(); tablePage(); branchCards(); fabPop(); renderOrder(); paintCart(); countUp(); observe(); if (window.LIVE && window.LIVE.paint) window.LIVE.paint(); }

  var WA_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>';

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-add]"); if (a) { e.preventDefault(); add(a.getAttribute("data-add"), a.getAttribute("data-o")); return; }
    var z = e.target.closest("[data-sz]"); if (z) { sel[z.getAttribute("data-sz")] = +z.getAttribute("data-i"); paintQty(z.getAttribute("data-sz")); return; }
    var q = e.target.closest("[data-q]"); if (q) { var i = +q.getAttribute("data-q"); setQ(i, cart[i].q + +q.getAttribute("data-d")); return; }
    if (e.target.closest(".lang")) { setLang(lang === "ar" ? "en" : "ar"); return; }
    if (e.target.closest(".burger")) { document.body.classList.toggle("menu-open"); return; }
    if (e.target.closest(".mob a")) document.body.classList.remove("menu-open");
    if (e.target.closest(".fab .w")) { e.preventDefault(); $(".fab").classList.toggle("open"); return; }
    if (!e.target.closest(".fab")) { var fb = $(".fab"); if (fb) fb.classList.remove("open"); }
    var pk = e.target.closest("[data-pick]"); if (pk) { var id = pk.getAttribute("data-pick"); pick(id ? branches().filter(function (b) { return b.id === id; }) : branches(), pk.getAttribute("data-msg"), !id); return; }
    if (e.target.closest("[data-wa]")) track("whatsapp_click", {});
    if (e.target.closest("a[href^='tel:']")) track("call_click", {});
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { document.body.classList.remove("menu-open"); var fb = $(".fab"); if (fb) fb.classList.remove("open"); } });
  document.addEventListener("change", function (e) { if (e.target.name === "otype") { var a = $("#addrf"); if (a) a.hidden = e.target.value !== "delivery"; } });
  var of = $("#oform"); if (of) of.addEventListener("submit", send);
  var hero = $(".hero");
  function onScroll() { document.body.classList.toggle("scrolled", scrollY > 20); document.body.classList.toggle("at-top", !!hero && scrollY < innerHeight * .6); }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  /* play videos only on screen */
  if ("IntersectionObserver" in window) { var vo = new IntersectionObserver(function (en) { en.forEach(function (x) { var v = x.target; if (x.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { threshold: .15 }); $$("video").forEach(function (v) { vo.observe(v); }); }
  window.addEventListener("lv:data", function () { D = window.KH; render(); });

  setLang(lang);
})();
