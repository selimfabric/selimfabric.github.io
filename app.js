(function () {
  var S = window.SHOP, P = window.PRODUCTS, UI = window.UI, EN = window.EN;

  /* ---------- dil ---------- */
  var CIS = /^(ru|ky|kk|uz|uk|be|tg|tk|az|hy|ka)\b/i;
  function detect() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "ru" || q === "en") return q;
    try { var s = localStorage.getItem("lang"); if (s === "ru" || s === "en") return s; } catch (e) {}
    var langs = navigator.languages || [navigator.language || "ru"];
    for (var i = 0; i < langs.length; i++) { if (CIS.test(langs[i])) return "ru"; }
    return "en";
  }
  var lang = detect(), R;
  function L() { return UI[lang]; }
  function tr(s) { return lang === "en" && s ? (EN[s] || s) : s; }
  function each(s, f) { document.querySelectorAll(s).forEach(f); }
  function $(id) { return document.getElementById(id); }

  /* ---------- çizim (render.js ile ön-render aynı işaretlemeyi üretir) ---------- */
  function build() {
    R = window.RENDER({ P: P, S: S, PICKS: window.PICKS, MEDIA: window.MEDIA, L: L(), tr: tr });
    $("kartela").innerHTML = R.kartela;
    if ($("coll")) $("coll").innerHTML = R.coll;
    $("pal-tabs").innerHTML = R.palTabs; $("pal").innerHTML = R.pal;
    $("scale").innerHTML = R.scale;
    $("rack").innerHTML = R.rack; rackSel($("rack"), 0); rackObs($("rack"));
    if (heroReady) heroRack();
    $("cats").innerHTML = R.cats;
    $("picks").innerHTML = R.picks;
    $("tabs").innerHTML = R.tabs;
    $("sections").innerHTML = R.sections;
    document.querySelector(".foot__links").innerHTML = R.foot;
    if (spy) each(".sec", function (s) { spy.observe(s); });
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.title = L().title;
    each("[data-i18n]", function (e) { var key = e.getAttribute("data-i18n"); if (!hoverable() && L()[key + "T"]) key += "T"; var v = L()[key]; if (typeof v === "string") e.textContent = v; });   // …T = dokunmatik ekran metni
    each("[data-wa]", function (a) { a.href = R.wa(S.whatsapp, L().hello); a.target = "_blank"; a.rel = "noopener"; });
    each("[data-map]", function (a) { a.href = S.card2gis || S.map2gis; });
    each("[data-lang]", function (b) { var on = b.getAttribute("data-lang") === lang; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
  }

  /* ---------- aktif seri sekmesi ---------- */
  var tabs = $("tabs"), spy = null;
  if ("IntersectionObserver" in window) {
    spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        each(".tabs a", function (a) { a.classList.toggle("is-on", a.dataset.id === e.target.id); });
        var on = tabs.querySelector(".is-on");
        if (on) tabs.scrollTo({ left: on.offsetLeft - tabs.clientWidth / 2 + on.clientWidth / 2, behavior: "smooth" });
      });
    }, { rootMargin: "-35% 0px -60% 0px" });
  }

  // hero askı slaytı (gizli ikinci slayt) ilk açılışta indirilmez; sayfa yüklendikten sonra eklenir
  var heroReady = false;
  function heroRack() { $("hrack-wrap").innerHTML = R.heroRack; rackSel($("hrack"), 3); }
  build();
  applyLang();
  window.addEventListener("load", function () { setTimeout(function () { heroReady = true; heroRack(); }, 400); });

  each("[data-lang]", function (b) {
    b.addEventListener("click", function () {
      var next = b.getAttribute("data-lang");
      if (next === lang) return;
      lang = next;
      try { localStorage.setItem("lang", lang); } catch (e) {}
      build(); applyLang();
      document.body.classList.add("no-intro");
      if (!sheet.hidden) show(cur);
    });
  });

  /* ---------- askı (bölüm + hero) ---------- */
  function rackSel(r, i) {
    if (!r || !r.querySelector(".hang")) return;
    r.querySelectorAll(".hang").forEach(function (h) { h.classList.toggle("on", +h.dataset.k === i); });
    r.querySelectorAll(".rack__dots button").forEach(function (b) { b.classList.toggle("on", +b.dataset.k === i); });
    var info = r.querySelector(".rack__info"); if (info) info.innerHTML = R.rackInfo(i);
  }
  function rackObs(r) {
    if (!r) return;
    if (!("IntersectionObserver" in window)) { r.classList.add("is-in"); return; }
    new IntersectionObserver(function (es, o) { es.forEach(function (e) { if (e.isIntersecting) { r.classList.add("is-in"); o.disconnect(); } }); }, { threshold: .25 }).observe(r);
  }
  function hoverable() { return !!(window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches); }
  function rackEvents(holder) {
    holder.addEventListener("mouseover", function (e) { var t = e.target.closest("[data-k]"); if (t) rackSel(t.closest(".rack"), +t.dataset.k); });
    holder.addEventListener("focusin", function (e) { var t = e.target.closest("[data-k]"); if (t) rackSel(t.closest(".rack"), +t.dataset.k); });
    // dokunmatik ekran (kullanıcı 02.12): hover yok → gömleğe dokununca SEÇİLİR (bilgi/kod görünür); kod etiketine dokununca ürün açılır.
    // Seçim durumu pointerdown'da okunur (dokunuşta tarayıcı click'ten önce mouseover da gönderir).
    var was = null;
    holder.addEventListener("pointerdown", function (e) { var h = e.target.closest(".hang"); was = h && h.classList.contains("on") ? h : null; });
    holder.addEventListener("click", function (e) {
      var k = e.target.closest(".rack__dots [data-k]"); if (k) { rackSel(k.closest(".rack"), +k.dataset.k); return; }
      var h = e.target.closest(".hang");
      if (h && !hoverable()) {
        if (e.target.closest(".hang__code") && was === h) open(+h.dataset.idx); else rackSel(h.closest(".rack"), +h.dataset.k);
        return;
      }
      var t = e.target.closest(".hang, .rack__sw [data-idx], .rack__open"); if (t) open(+t.dataset.idx);
    });
  }
  rackEvents($("rack")); rackEvents($("hrack-wrap"));

  /* ---------- hero slaytları: kendiliğinden döner, üzerine gelince durur ---------- */
  var slides = $("slides"), sDots = $("slide-dots"), sCur = 0, sTimer = null;
  function slide(n) {
    var all = slides.querySelectorAll(".slide"); sCur = (n + all.length) % all.length;
    all.forEach(function (s, i) { s.classList.toggle("is-on", i === sCur); });
    sDots.querySelectorAll("button").forEach(function (b, i) { b.classList.toggle("on", i === sCur); });
    var hr = $("hrack");
    if (hr) { hr.classList.remove("is-in"); if (sCur === 1) { void hr.offsetWidth; hr.classList.add("is-in"); } }

  }
  function play() { clearInterval(sTimer); sTimer = setInterval(function () { slide(sCur + 1); }, 6500); }
  sDots.addEventListener("click", function (e) { var b = e.target.closest("[data-s]"); if (b) { slide(+b.dataset.s); play(); } });
  slides.addEventListener("mouseenter", function () { clearInterval(sTimer); });
  slides.addEventListener("mouseleave", play);
  slides.addEventListener("touchstart", function () { clearInterval(sTimer); }, { passive: true });   // dokunmatikte askıyla oynarken slayt kaymasın
  if (!window.matchMedia || !matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(play, 2500);

  /* ---------- hero: kartela intro bitince hafif salınım; parmakla/fareyle dokununca numune öne çıkar ---------- */
  var k = $("kartela");
  setTimeout(function () { k.classList.add("is-live"); }, 1900);
  var top = document.querySelector(".top");
  function stuck() { top.classList.toggle("is-stuck", window.scrollY > 8); }
  window.addEventListener("scroll", stuck, { passive: true }); stuck();

  /* ---------- ürün paneli ---------- */
  var sheet = $("sheet"), cur = 0;
  function show(i, g) {
    cur = (i + P.length) % P.length; var p = P[cur];
    var media = $("sh-media"), alt = R.title(p) + " " + tr(p.code), pics = p.gallery;
    media.innerHTML = '<div class="gal">' + pics.map(function (src) { return '<img src="' + src + '" alt="' + R.esc(alt) + '">'; }).join("") + "</div>" +
      (pics.length > 1 ? '<div class="gal__dots">' + pics.map(function (_, i) { return "<i" + (i ? "" : ' class="on"') + "></i>"; }).join("") + "</div>" : "");
    var gal = media.querySelector(".gal"), dots = media.querySelectorAll(".gal__dots i"), th = $("sh-thumbs");
    th.innerHTML = pics.length > 1 ? pics.map(function (src, i) { return '<button type="button" data-g="' + i + '"' + (i ? "" : ' class="on"') + '><img src="' + src + '" alt=""></button>'; }).join("") : "";
    var thb = th.querySelectorAll("button");
    function mark(k) { dots.forEach(function (d, i) { d.className = i === k ? "on" : ""; }); thb.forEach(function (b, i) { b.className = i === k ? "on" : ""; }); }
    gal.addEventListener("scroll", function () { mark(Math.round(gal.scrollLeft / gal.clientWidth)); }, { passive: true });
    thb.forEach(function (b) { b.onclick = function () { mark(+b.dataset.g); gal.scrollTo({ left: gal.clientWidth * +b.dataset.g, behavior: "smooth" }); }; });
    if (g) requestAnimationFrame(function () { gal.scrollLeft = gal.clientWidth * g; mark(g); });
    $("sh-col").textContent = tr(p.collection) + (p.desc ? " · " + tr(p.desc) : "");
    $("sh-title").textContent = R.title(p);
    $("sh-code").textContent = tr(p.code);
    var sp = $("sh-spec"); sp.textContent = tr(p.spec || ""); sp.hidden = !p.spec;
    var us = $("sh-use"); us.textContent = p.use ? L().use + tr(p.use) : ""; us.hidden = !p.use;
    $("sh-order").href = R.wa(S.whatsapp, R.orderMsg(p));
    var dl = $("sh-dl"); dl.href = "img/share/" + encodeURIComponent(p.code) + ".jpg"; dl.setAttribute("download", "SELIM-" + p.code + ".jpg");
    setP(p.code); menu(false);
  }
  function open(i, g) { show(i, g); sheet.hidden = false; document.body.style.overflow = "hidden"; document.querySelector(".sheet__x").focus(); }
  function close() { menu(false); sheet.hidden = true; document.body.style.overflow = ""; setP(null); }

  /* ---------- ürün linki: ürün açıkken adres çubuğu kısa ürün adresi /KOD (önizlemeli statik sayfa → kopyalanan link de
     fotoğraf + kod gösterir); kapanınca ana adres. Aynı klasörde kaldığı için göreli dosya yolları bozulmaz. ---------- */
  var ROOT = location.pathname.replace(/[^/]*$/, "");
  function setP(code) {
    try {
      var q = new URLSearchParams(location.search); q.delete("p");
      var s = q.toString();
      history.replaceState(null, "", ROOT + (code ? encodeURIComponent(code) : "") + (s ? "?" + s : "") + (code ? "" : location.hash));
    } catch (e) {}
  }
  function shareUrl(code) { return location.origin + ROOT + encodeURIComponent(code); }
  function toast(t) {
    var el = $("toast"); el.textContent = t; el.hidden = false; el.classList.add("on");
    clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove("on"); setTimeout(function () { el.hidden = true; }, 300); }, 2200);
  }
  /* Paylaş (kullanıcı 02.12): ne gideceği seçilir — yalnız kumaş+kod / yalnız model+kod / ikisi birlikte / yalnız link.
     Görsel seçilince YALNIZ fotoğraf gider (link eklenmez → karşıda tek resim). Dosyalar menü açılınca indirilir; Safari paylaşımı
     tıklamanın içinde ister, o yüzden dosyası hazır olmayan seçenek kısa bir an «bekliyor» görünür. Dosya paylaşımı olmayan
     tarayıcıda (masaüstü) fotoğraf indirilir, link panoya kopyalanır. */
  var shareFile = {}, KIND = { k: "img/share/k/", m: "img/share/m/", b: "img/share/" };
  function canFiles() { return !!(navigator.canShare && window.File && window.fetch); }
  function shKey(kind, code) { return kind + ":" + code; }
  function shSrc(kind, code) { return KIND[kind] + encodeURIComponent(code) + ".jpg"; }
  function shName(kind, code) { return "SELIM-" + code + (kind === "k" ? "-tkan" : kind === "m" ? "-model" : "") + ".jpg"; }
  function menu(on) {
    var m = $("sh-menu"), btn = $("sh-share"); if (!m) return;
    if (!on) { m.hidden = true; btn.setAttribute("aria-expanded", "false"); return; }
    var p = P[cur], hasM = !!(p.models && p.models.length);
    $("shm-k").style.backgroundImage = "url(" + p.t2 + ")";
    $("shm-m").style.backgroundImage = hasM ? "url(" + p.models[0] + ")" : "";
    $("shm-b").style.backgroundImage = hasM ? "url(" + p.models[0] + "), url(" + p.t2 + ")" : "";
    m.querySelectorAll("[data-kind]").forEach(function (b) {
      var k = b.dataset.kind; b.hidden = (k === "m" || k === "b") && !hasM;
      if (k === "l" || b.hidden || !canFiles()) { b.classList.remove("is-wait"); return; }
      var key = shKey(k, p.code);
      if (shareFile[key]) { b.classList.remove("is-wait"); return; }
      b.classList.add("is-wait");
      fetch(shSrc(k, p.code)).then(function (r) { return r.ok ? r.blob() : null; }).then(function (bl) {
        if (bl) shareFile[key] = new File([bl], shName(k, p.code), { type: "image/jpeg" });
      }).catch(function () {}).then(function () { if (P[cur].code === p.code) b.classList.remove("is-wait"); });
    });
    m.hidden = false; btn.setAttribute("aria-expanded", "true");
  }
  function shareLink(url) {
    if (navigator.share) { navigator.share({ url: url }).catch(function () {}); return; }
    var done = function () { toast(L().copied); };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { prompt(L().share, url); });
    else prompt(L().share, url);
  }
  function saveImg(kind, code) {
    var a = document.createElement("a"); a.href = shSrc(kind, code); a.download = shName(kind, code);
    document.body.appendChild(a); a.click(); a.remove();
  }
  $("sh-share").onclick = function (e) { e.stopPropagation(); menu($("sh-menu").hidden); };
  $("sh-menu").addEventListener("click", function (e) {
    e.stopPropagation();
    var b = e.target.closest("[data-kind]"); if (!b || b.classList.contains("is-wait")) return;
    var p = P[cur], k = b.dataset.kind; menu(false);
    if (k === "l") { shareLink(shareUrl(p.code)); return; }
    var f = shareFile[shKey(k, p.code)];
    if (f && canFiles() && navigator.canShare({ files: [f] })) {
      navigator.share({ files: [f] }).catch(function (er) { if (er && er.name !== "AbortError") saveImg(k, p.code); });
      return;
    }
    saveImg(k, p.code);
  });
  document.addEventListener("click", function (e) { if (!e.target.closest("#sh-menu")) menu(false); });
  function pick(e) {
    if (e.target.closest(".card__go")) return;
    var c = e.target.closest(".card, .pick, .chip, .strip"); if (c) open(+c.dataset.idx, +(c.dataset.g || 0));
  }
  $("pal-tabs").addEventListener("click", function (e) {
    var b = e.target.closest("[data-pal]"); if (!b) return;
    each("#pal-tabs button", function (x) { x.classList.toggle("is-on", x === b); });
    $("pal").innerHTML = R.palette(+b.dataset.pal);
  });
  ["sections", "picks", "pal", "scale"].forEach(function (id) {
    $(id).addEventListener("click", pick);
    $(id).addEventListener("keydown", function (e) { if (e.key === "Enter") pick(e); });
  });
  each("[data-close]", function (b) { b.addEventListener("click", close); });
  $("sh-prev").onclick = function () { show(cur - 1); };
  $("sh-next").onclick = function () { show(cur + 1); };
  // link ile gelindiyse (?p=KOD) ürünü aç
  (function () {
    var k = new URLSearchParams(location.search).get("p"); if (!k) return;
    for (var i = 0; i < P.length; i++) if (P[i].code.toLowerCase() === k.toLowerCase()) { open(i); break; }
  })();
  document.addEventListener("keydown", function (e) {
    if (sheet.hidden) return;
    if (e.key === "Escape") { if (!$("sh-menu").hidden) { menu(false); $("sh-share").focus(); } else close(); return; }
    if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1);
  });
})();
