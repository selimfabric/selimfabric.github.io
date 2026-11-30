(function () {
  var S = window.SHOP, P = window.PRODUCTS;

  /* ---------- i18n ---------- */
  var UI = {
    ru: {
      city: "Рынок Ала-Тоо · A1/2-22 С · Бишкек", write: "Написать",
      code: "Код", order: "Заказать в WhatsApp", openwa: "Открыть в каталоге WhatsApp",
      soon: "фото скоро", addr: "Ала-Тоо (Мадина), блок А, A1/2-22 С", orderAria: "Заказать в WhatsApp",
      note: "Только оптом, рулонами (~100 м)", use: "Для: ",
      hello: "Здравствуйте! Пишу с сайта.",
      msg: function (t, code, n) { return "Здравствуйте! Ткань оптом: " + t + ", код " + code + " (№" + n + "). Рулонов: "; },
      title: "Ткани оптом в Бишкеке: Х/Б полоска, лён, стрейч T/C — рынок Ала-Тоо (Мадина) | SELIM Fabric",
      h1: "Рубашечные ткани оптом в Бишкеке",
      lead: "Полоска и однотонные ткани для рубашек — рулонами. Выберите ткань и отправьте её код в WhatsApp.",
      f1: "Только опт, рулонами ~100 м", f2: "Заказ по коду в WhatsApp", f3: "Отправляем в KG, KZ, UZ, RU",
      series: "Серии", qr: "Наведите камеру телефона — откроется WhatsApp", hours: "Ежедневно 09:00–18:00",
      n: function (k) { var a = k % 10, b = k % 100; return k + (a === 1 && b !== 11 ? " цвет" : a >= 2 && a <= 4 && (b < 10 || b >= 20) ? " цвета" : " цветов"); }
    },
    en: {
      city: "Ala-Too Market · A1/2-22 C · Bishkek", write: "Message",
      code: "Code", order: "Order on WhatsApp", openwa: "Open in WhatsApp catalog",
      soon: "photo soon", addr: "Ala-Too Market, Block A, A1/2-22 C", orderAria: "Order on WhatsApp",
      note: "Wholesale only, by the roll (~100 m)", use: "For: ",
      hello: "Hello! I'm writing from your website.",
      msg: function (t, code, n) { return "Hello! Wholesale fabric: " + t + ", code " + code + " (No. " + n + "). Rolls: "; },
      title: "Wholesale fabrics in Bishkek: cotton stripe, linen, stretch T/C — Ala-Too Market | SELIM Fabric",
      h1: "Wholesale shirting fabrics in Bishkek",
      lead: "Striped and plain shirting fabrics, by the roll. Pick a fabric and send its code on WhatsApp.",
      f1: "Wholesale only, rolls of ~100 m", f2: "Order by code on WhatsApp", f3: "We ship to KG, KZ, UZ, RU",
      series: "Series", qr: "Point your phone camera — WhatsApp opens", hours: "Daily 09:00–18:00",
      n: function (k) { return k + (k === 1 ? " colour" : " colours"); }
    }
  };
  // product words (RU in products.js -> EN)
  var EN = {
    "Жаккард": "Jacquard", "Жаккард 26": "Jacquard 26", "Жаккард 8817": "Jacquard 8817", "Жаккард 8804": "Jacquard 8804",
    "Хлопок (Х/Б)": "Cotton", "Стрейч": "Stretch",
    "100% Х/Б": "100% Cotton", "Х/Б без стрейча": "Cotton, non-stretch", "Х/Б стрейч": "Stretch cotton",
    "Х/Б 100%": "CO-100", "Х/Б": "Cotton",
    "цветной набор": "multicolour set", "серый": "grey", "чёрный": "black", "серебристый": "silver",
    "коричневый": "brown", "зелёный": "green", "голубой": "light blue", "оливковый": "olive",
    "тёмно-зелёный": "dark green", "тёмно-синий": "navy",
    "Стрейч хлопок-лён, лёгкий и дышащий": "Stretch cotton-linen, light and breathable",
    // current catalog (series / names)
    "Х/Б стрейч T/C K": "Stretch cotton T/C K", "Х/Б полоска 58": "Cotton stripe 58", "Х/Б полоска 59": "Cotton stripe 59", "Х/Б полоска 61B": "Cotton stripe 61B",
    "Лён Х/Б полоска 68": "Linen-cotton stripe 68", "Лён Х/Б полоска 69": "Linen-cotton stripe 69",
    "Х/Б Cotton полоска P127": "Quilted cotton stripe P127",
    "Х/Б полоска": "Cotton stripe", "Полоска": "Stripe", "Х/Б стрейч T/C": "Stretch cotton T/C", "Х/Б Cotton полоска": "Quilted cotton stripe", "Полоска 55A": "Stripe 55A", "Полоска 55B": "Stripe 55B", "Полоска 63": "Stripe 63", "Полоска 64": "Stripe 64", "Белый фон, тонкая цветная полоска": "White ground, fine coloured stripe", "Цветной фон, тонкая белая полоска": "Coloured ground, fine white stripe", "Лён Х/Б полоска": "Linen-cotton stripe", "Х/Б Cotton полоска, стёганая": "Quilted cotton stripe",
    // colours
    "ярко-синий": "royal blue", "бирюзовый": "teal", "ярко-зелёный": "bright green", "сиреневый": "lilac", "фиолетовый": "purple", "фисташковый": "pistachio",
    "коньячный": "cognac", "малиновый": "crimson", "сине-фиолетовый": "violet", "жёлтый": "yellow",
    "тёмно-синяя полоска": "navy stripe", "бордовая полоска": "burgundy stripe", "оливковая полоска": "olive stripe",
    "серо-голубая полоска": "grey-blue stripe", "голубая полоска": "light blue stripe", "синяя полоска": "blue stripe",
    "серая полоска": "grey stripe", "жёлтая полоска": "yellow stripe", "бежевая полоска": "beige stripe",
    "коричневая полоска": "brown stripe", "чёрно-белая полоска": "black & white stripe",
    "белая с синей полоской": "white with blue stripe",
    // specs / use
    "ширина ~150 см": "width ~150 cm",
    "школьная форма, медформа, рубашки": "school uniforms, medical uniforms, shirts", "рубашки": "shirts", "рубашки, в т.ч. школьные": "shirts, incl. school shirts"
  };

  var CIS = /^(ru|ky|kk|uz|uk|be|tg|tk|az|hy|ka)\b/i;
  function detect() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "ru" || q === "en") return q;
    try { var s = localStorage.getItem("lang"); if (s === "ru" || s === "en") return s; } catch (e) {}
    var langs = navigator.languages || [navigator.language || "ru"];
    for (var i = 0; i < langs.length; i++) { if (CIS.test(langs[i])) return "ru"; }
    return "en";
  }
  var lang = detect();
  function L() { return UI[lang]; }
  function tr(s) { return lang === "en" && s ? (EN[s] || s) : s; }

  /* ---------- helpers ---------- */
  function wa(n, t) { return "https://wa.me/" + n + (t ? "?text=" + encodeURIComponent(t) : ""); }
  function each(s, f) { document.querySelectorAll(s).forEach(f); }
  function fmt(n) { return "+" + n.slice(0, 3) + " " + n.slice(3, 6) + " " + n.slice(6, 9) + " " + n.slice(9); }
  function ext(a) { a.target = "_blank"; a.rel = "noopener"; }
  function title(p) { return tr(p.name) + (p.color ? ", " + tr(p.color) : ""); }
  function code(p) { return tr(p.code); }
  function orderMsg(p) { return L().msg(title(p), code(p), p.n); }
  function slug(s) { return "c-" + s.toLowerCase().replace(/[^a-zа-яё0-9]+/gi, "-"); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

  each("[data-tel]", function (a) { a.href = "tel:" + S.phone; });
  each("[data-ig]", function (a) { a.href = "https://instagram.com/" + S.instagram; });
  each("[data-wa-label]", function (e) { e.textContent = fmt(S.whatsapp); });
  each("[data-wa2-label]", function (e) { e.textContent = fmt(S.whatsapp2); });
  each("[data-tel-label]", function (e) { e.textContent = S.phoneLabel; });
  each("[data-ig-label]", function (e) { e.textContent = "@" + S.instagram; });

  /* ---------- catalog ---------- */
  var groups = [];
  P.forEach(function (p) {
    var g = groups.find(function (x) { return x.name === p.collection; });
    if (!g) groups.push(g = { name: p.collection, big: p.sbig, sname: p.sname, desc: p.desc, items: [] });
    g.items.push(p);
  });
  var tabs = document.getElementById("tabs"), wrap = document.getElementById("sections"), index = document.getElementById("index");

  function meta(g) { return (g.desc ? tr(g.desc) + " · " : "") + L().n(g.items.length); }
  function strip(g) { return g.items.map(function (p) { return '<i style="background-image:url(' + p.thumb + ')"></i>'; }).join(""); }

  function build() {
    tabs.innerHTML = ""; wrap.innerHTML = ""; index.innerHTML = "";
    groups.forEach(function (g) {
      var id = slug(g.name);
      var t = document.createElement("a"); t.href = "#" + id; t.textContent = tr(g.name); t.dataset.id = id; tabs.appendChild(t);
      var ix = document.createElement("a"); ix.className = "ix"; ix.href = "#" + id;
      ix.innerHTML = '<span class="ix__big">' + esc(g.big) + '</span><span class="ix__txt"><b>' + esc(tr(g.sname)) + '</b><small>' + esc(meta(g)) +
        '</small></span><span class="ix__strip" aria-hidden="true">' + strip(g) + '</span>';
      index.appendChild(ix);
      var sec = document.createElement("section"); sec.className = "sec"; sec.id = id;
      sec.innerHTML = '<header class="sec__head"><h2><span class="sec__name">' + esc(tr(g.sname)) + '</span> <span class="sec__big">' + esc(g.big) +
        '</span></h2><p>' + esc(meta(g)) + '</p></header><ul class="grid"></ul>';
      var ul = sec.querySelector(".grid");
      g.items.forEach(function (p) {
        var li = document.createElement("li");
        li.className = "card"; li.tabIndex = 0; li.dataset.idx = P.indexOf(p);
        li.innerHTML = '<div class="card__img">' + (p.img ? '<img loading="lazy" src="' + p.img + '" alt="' + esc(title(p) + ' ' + code(p)) + '">' : '<div class="ph"><span>' + L().soon + '</span></div>') + '</div>' +
          '<div class="card__tag"><div><b class="card__code">' + esc(code(p)) + '</b><span class="card__name">' + esc(title(p)) + '</span></div>' +
          '<a class="card__go" target="_blank" rel="noopener" aria-label="' + L().orderAria + ' ' + esc(code(p)) + '" href="' + wa(S.whatsapp, orderMsg(p)) + '"><svg viewBox="0 0 24 24"><use href="#wa"/></svg></a></div>';
        ul.appendChild(li);
      });
      wrap.appendChild(sec);
    });
    each(".sec", function (s) { if (spy) spy.observe(s); });
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.title = L().title;
    each("[data-i18n]", function (e) { var v = L()[e.getAttribute("data-i18n")]; if (typeof v === "string") e.textContent = v; });
    each("[data-addr]", function (e) { e.textContent = L().addr; });
    each("[data-wa]", function (a) { a.href = wa(S.whatsapp, L().hello); ext(a); });
    each("[data-wa2]", function (a) { a.href = wa(S.whatsapp2, L().hello); ext(a); });
    each("[data-lang]", function (b) { b.classList.toggle("is-on", b.getAttribute("data-lang") === lang); b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang); });
  }

  /* ---------- active tab ---------- */
  var spy = null;
  if ("IntersectionObserver" in window) {
    spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        each(".tabs a", function (a) { a.classList.toggle("is-on", a.dataset.id === e.target.id); });
        var on = tabs.querySelector(".is-on");
        if (on) tabs.scrollTo({ left: on.offsetLeft - tabs.clientWidth / 2 + on.clientWidth / 2, behavior: "smooth" });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
  }

  applyLang();
  build();

  each("[data-lang]", function (b) {
    b.addEventListener("click", function () {
      var next = b.getAttribute("data-lang");
      if (next === lang) return;
      lang = next;
      try { localStorage.setItem("lang", lang); } catch (e) {}
      applyLang(); build();
      if (!sheet.hidden) show(cur);
    });
  });

  /* ---------- product sheet ---------- */
  var sheet = document.getElementById("sheet"), cur = 0;
  function show(i) {
    cur = (i + P.length) % P.length; var p = P[cur];
    var media = document.getElementById("sh-media"), alt = title(p) + ' ' + code(p);
    if (p.models) {   // galeri: kıyafet modelleri / kapak + sade kumaş (makro)
      var pics = p.models.concat([p.fabric]);
      media.innerHTML = '<div class="gal">' + pics.map(function (src) { return '<img src="' + src + '" alt="' + esc(alt) + '">'; }).join("") + '</div>' +
        '<div class="gal__dots">' + pics.map(function (_, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join("") + '</div>';
      var g = media.querySelector(".gal"), dots = media.querySelectorAll(".gal__dots i");
      g.addEventListener("scroll", function () {
        var k = Math.round(g.scrollLeft / g.clientWidth);
        dots.forEach(function (d, i) { d.className = i === k ? "on" : ""; });
      }, { passive: true });
    } else {
      media.innerHTML = p.img ? '<img src="' + p.img + '" alt="' + esc(alt) + '">' : '<div class="ph"><span>' + L().soon + '</span></div>';
    }
    document.getElementById("sh-col").textContent = tr(p.collection) + (p.desc ? " · " + tr(p.desc) : "");
    document.getElementById("sh-title").textContent = title(p);
    document.getElementById("sh-code").textContent = code(p);
    var sp = document.getElementById("sh-spec"); sp.textContent = tr(p.spec || ""); sp.hidden = !p.spec;
    var us = document.getElementById("sh-use"); us.textContent = p.use ? L().use + tr(p.use) : ""; us.hidden = !p.use;
    document.getElementById("sh-order").href = wa(S.whatsapp, orderMsg(p));
    var w = document.getElementById("sh-wa"); w.hidden = !p.wa; if (p.wa) w.href = p.wa;
  }
  function open(i) { show(i); sheet.hidden = false; document.body.style.overflow = "hidden"; document.querySelector(".sheet__x").focus(); }
  function close() { sheet.hidden = true; document.body.style.overflow = ""; }
  wrap.addEventListener("click", function (e) {
    if (e.target.closest(".card__go")) return;
    var c = e.target.closest(".card"); if (c) open(+c.dataset.idx);
  });
  wrap.addEventListener("keydown", function (e) { var c = e.target.closest(".card"); if (c && e.key === "Enter") open(+c.dataset.idx); });
  each("[data-close]", function (b) { b.addEventListener("click", close); });
  document.getElementById("sh-prev").onclick = function () { show(cur - 1); };
  document.getElementById("sh-next").onclick = function () { show(cur + 1); };
  document.addEventListener("keydown", function (e) {
    if (sheet.hidden) return;
    if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1);
  });
})();
