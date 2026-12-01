/*
  Ortak işaretleme (01.12.2026): app.js (tarayıcı, RU/EN) ve scripts/site_prerender.js (JS'siz HTML, RU) aynı fonksiyonları kullanır.
  window.RENDER(ctx) → { kartela, coll, cats, picks, tabs, sections, foot }  (HTML string)
  ctx = { P, S, PICKS, L (UI sözlüğü), tr (ürün kelimesi çevirisi) }
*/
(function (root) {
  // Hero kartelası: halkada asılı numuneler (img/kartela/<kod>.webp — gerçek kapak fotoğrafı, dişli kesim). Sıra = arkadan öne.
  var KARTELA = ["69-2", "68-5", "61B-4", "K-24", "K-50", "K-4", "64-12", "63-2", "55B-12", "55B-5", "55B-3", "55A-3"];
  // Koleksiyon mozaiği: stüdyo görselleri (img/studyo/<ad>.webp) → seri. Codex ile, gerçek kumaş fotoğrafları referans alınarak üretildi.
  // v2 (kullanıcı: «full ferah, tam kadraj»): hepsi 4:5, kırpılmadan gösterilir
  var STUDYO = [["rulo-k", "Х/Б стрейч T/C K", "K"], ["rulo-55a", "Полоска 55A", "55A"], ["rulo-55b", "Полоска 55B", "55B"],
                ["rulo-6364", "Полоска 63", "63 · 64"], ["rulo-keten", "Лён Х/Б полоска 68", "68 · 69"], ["rulo-61b", "Х/Б полоска 61B", "61B"]];
  // Askı (raf) bileşeni: askıda gömlekler (img/aski/<kod>.webp, şeffaf) — soldan sağa
  var ASKI = ["55A-2", "55B-12", "63-2", "61B-4", "55B-3", "64-12", "58-28", "55A-6"];
  var A0 = 86, A1 = -8, TAG = 34;   // açı aralığı (derece): arkadaki en solda, öndeki en sağda

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function wa(n, t) { return "https://wa.me/" + n + (t ? "?text=" + encodeURIComponent(t) : ""); }
  function fmt(n) { return "+" + n.slice(0, 3) + " " + n.slice(3, 6) + " " + n.slice(6, 9) + " " + n.slice(9); }
  function slug(s) { return "c-" + s.toLowerCase().replace(/[^a-zа-яё0-9]+/gi, "-"); }
  function ico(id) { return '<svg viewBox="0 0 24 24"><use href="#' + id + '"/></svg>'; }

  root.RENDER = function (c) {
    var P = c.P, S = c.S, L = c.L, tr = c.tr;
    var V = c.MEDIA && c.MEDIA.v ? "?v=" + c.MEDIA.v : "";      // önbellek kırıcı (görsel içeriği değişince)
    function title(p) { return tr(p.name) + (p.color ? ", " + tr(p.color) : ""); }
    function orderMsg(p) { return L.msg(title(p), tr(p.code), p.n); }
    function byCode(k) { for (var i = 0; i < P.length; i++) if (P[i].code === k) return P[i]; return null; }

    var groups = [];
    P.forEach(function (p) {
      var g = null;
      for (var i = 0; i < groups.length; i++) if (groups[i].name === p.collection) g = groups[i];
      if (!g) groups.push(g = { name: p.collection, big: p.sbig, sname: p.sname, desc: p.desc, items: [] });
      g.items.push(p);
    });
    function meta(g) { return (g.desc ? tr(g.desc) + " · " : "") + L.n(g.items.length); }

    /* ---- hero kartela ---- */
    var n = KARTELA.length, sw = KARTELA.map(function (k, i) {
      var p = byCode(k); if (!p) return "";
      var a = (A0 + (A1 - A0) * i / (n - 1)).toFixed(1);
      return '<a class="sw" href="#' + slug(p.collection) + '" style="--i:' + i + ';--a:' + a + 'deg" aria-label="' + esc(tr(p.collection) + " · " + p.code) + '">' +
        '<img src="img/kartela/' + k + '.webp' + V + '" width="560" height="560" alt="' + esc(title(p) + " " + p.code) + '"' + (i > n - 4 ? "" : ' loading="lazy"') + '>' +
        '<span class="sw__code">' + esc(tr(p.code)) + "</span></a>";
    }).join("");
    var kartela = '<svg class="ring ring--back" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/></svg>' +
      '<div class="fan">' + sw +
      '<span class="sw sw--tag" style="--i:' + n + ";--a:" + TAG + 'deg" aria-hidden="true"><img src="img/brand/selim-ink.png" alt="" width="132" height="52"></span></div>' +
      '<svg class="ring ring--front" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" pathLength="360"/></svg>';

    /* ---- koleksiyon mozaiği ---- */
    var coll = STUDYO.map(function (x, i) {
      var g = null; groups.forEach(function (y) { if (y.name === x[1]) g = y; }); if (!g) return "";
      var big = x[2];
      return '<a class="tile" href="#' + slug(g.name) + '"><img loading="lazy" src="img/studyo/' + x[0] + '.webp' + V + '" width="880" height="1100" alt="' + esc(tr(g.name)) + '" draggable="false">' +
        '<span class="tile__cap"><b>' + esc(big) + "</b><span>" + esc(tr(g.sname)) + (g.desc ? " · " + esc(tr(g.desc).split(",")[0].toLowerCase()) : "") + '</span><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg></span></a>';
    }).join("\n");
    coll = coll + '<div class="coll__dup" aria-hidden="true">' + coll.replace(/<a class="tile"/g, '<a tabindex="-1" class="tile"') + "</div>";   // dikişsiz döngü için ikinci kopya

    /* ---- askı: raf sağdan gelir; gömleğe / renk dairesine gelince öne çıkar, sağda serinin renkleri ve kodları ---- */
    var hang = ASKI.filter(function (k) { return byCode(k) && (!c.MEDIA || !c.MEDIA.aski || c.MEDIA.aski.indexOf(k) >= 0); });
    // ray: Blender'da render edilmiş paslanmaz çelik boru (img/ray: sol uç + tekrar eden orta + sağ uç), kancalar boruya oturur
    function rackStage() {
      return '<div class="rack__stage"><span class="rail" aria-hidden="true" style="--rl:url(img/ray/sol.webp' + V + ');--rm:url(img/ray/orta.webp' + V + ');--rr:url(img/ray/sag.webp' + V + ')"><i class="rail__l"></i><i class="rail__m"></i><i class="rail__r"></i></span><ul class="rack__items">' +
        hang.map(function (k, i) {
          var p = byCode(k);
          return '<li class="hang" tabindex="0" data-k="' + i + '" data-idx="' + P.indexOf(p) + '" style="--i:' + i + ";--n:" + hang.length + '"><img loading="lazy" src="img/aski/' + esc(k) + '.webp' + V + '" alt="' + esc(title(p) + " " + k) + '"><span class="hang__code">' + esc(tr(k)) + "</span></li>";
        }).join("") + '</ul></div><div class="rack__dots" role="group">' +
        hang.map(function (k, i) { var p = byCode(k); return '<button type="button" data-k="' + i + '" aria-label="' + esc(k) + '"><img loading="lazy" src="' + esc(p.swirl || p.kapak) + '" alt=""></button>'; }).join("") + "</div>";
    }
    var rack = hang.length ? '<aside class="rack__info" id="rack-info">' + rackInfo(0) + "</aside>" + rackStage() : "";
    var heroRack = hang.length ? '<div class="rack rack--hero" id="hrack">' + rackStage() + "</div>" : "";
    function rackInfo(i) {
      var p = byCode(hang[i]); if (!p) return "";
      var g = null; groups.forEach(function (y) { if (y.name === p.collection) g = y; });
      return '<p class="rack__ser">' + esc(tr(p.collection)) + '</p><b class="rack__code">' + esc(tr(p.code)) + '</b><p class="rack__name">' + esc(title(p)) + "</p>" +
        '<p class="rack__lab">' + esc(L.rackCol) + " · " + esc(L.n(g.items.length)) + '</p><div class="rack__sw">' +
        g.items.slice(0, 15).map(function (q) {
          return '<button type="button" class="' + (q === p ? "on" : "") + '" data-idx="' + P.indexOf(q) + '" title="' + esc(tr(q.code)) + '"><img loading="lazy" src="' + esc(q.swirl || q.kapak) + '" alt="' + esc(tr(q.code)) + '"><span>' + esc(tr(q.code)) + "</span></button>";
        }).join("") + '</div><button type="button" class="btn btn--ink rack__open" data-idx="' + P.indexOf(p) + '">' + esc(L.rackOpen) + "</button>";
    }

    /* ---- seri daireleri ---- */
    var cats = groups.map(function (g) {
      var kind = g.desc ? tr(g.desc).split(",")[0] : "";
      return '<a class="cat" href="#' + slug(g.name) + '"><span class="cat__img"><img loading="lazy" src="img/cat/' + esc(g.big) + '.webp' + V + '" width="440" height="440" alt="' +
        esc(tr(g.name)) + '"></span><b class="cat__big">' + esc(g.big) + '</b><span class="cat__name">' + esc(tr(g.sname)) + (kind ? " · " + esc(kind.toLowerCase()) : "") +
        '</span><small class="cat__n">' + esc(L.n(g.items.length)) + "</small></a>";
    }).join("\n");

    /* ---- seçki: model + kumaş ---- */
    var picks = (c.PICKS || []).map(function (x) {
      var p = byCode(x[0]); if (!p || !p.models[x[1] - 1]) return "";
      return '<li class="pick" tabindex="0" data-idx="' + P.indexOf(p) + '" data-g="' + (x[1] - 1) + '"><figure class="pick__img"><img loading="lazy" src="' + esc(p.models[x[1] - 1]) +
        '" width="800" height="1000" alt="' + esc(L.look + ": " + title(p) + " " + tr(p.code)) + '"></figure>' +
        '<div class="pick__tag"><span class="pick__sw"><img loading="lazy" src="' + esc(p.swirl || p.kapak) + '" alt=""></span><span><b>' + esc(tr(p.code)) +
        "</b><small>" + esc(title(p)) + "</small></span></div></li>";
    }).join("\n");

    /* ---- katalog ---- */
    var tabs = groups.map(function (g) { return '<a href="#' + slug(g.name) + '" data-id="' + slug(g.name) + '">' + esc(tr(g.name)) + "</a>"; }).join("");
    var sections = groups.map(function (g) {
      var cards = g.items.map(function (p) {
        var t = title(p), alt = t + " " + tr(p.code), k = p.models.length;
        // «Ткань и образ» kartıyla aynı dil: büyük görsel (model varsa model) + köşede yuvarlak kumaş + büyük kod
        return '<li class="card" tabindex="0" data-idx="' + P.indexOf(p) + '"><figure class="card__img"><img loading="lazy" src="' + esc(p.img) + '" alt="' + esc(alt) + '">' +
          (k ? '<span class="card__k">' + esc(L.looks(k)) + "</span>" : "") + "</figure>" +
          '<div class="card__tag"><span class="card__sw"><img loading="lazy" src="' + esc(p.sw) + '" alt=""></span><span class="card__txt"><b class="card__code">' + esc(tr(p.code)) +
          '</b><small class="card__name">' + esc(t) + "</small></span>" +
          '<a class="card__go" target="_blank" rel="noopener" aria-label="' + esc(L.orderAria + " " + tr(p.code)) + '" href="' + esc(wa(S.whatsapp, orderMsg(p))) + '">' + ico("wa") + "</a></div></li>";
      }).join("");
      return '<section class="sec" id="' + slug(g.name) + '"><header class="sec__head"><h3><span class="sec__big">' + esc(g.big) + '</span> <span class="sec__name">' +
        esc(tr(g.sname)) + "</span></h3><p>" + esc(meta(g)) + '</p></header><ul class="grid">' + cards + "</ul></section>";
    }).join("\n");

    /* ---- palitra: serinin bütün renkleri zımba-dişli şeritler hâlinde (renk kartelası) ---- */
    var palTabs = groups.map(function (g, i) {
      return '<button type="button" data-pal="' + i + '"' + (g.big === "K" ? ' class="is-on"' : "") + ">" + esc(g.big) + "</button>";
    }).join("");
    function palette(gi) {
      var g = groups[gi]; if (!g) return "";
      return '<p class="pal__title"><b>' + esc(g.big) + "</b> " + esc(tr(g.sname)) + " · " + esc(L.n(g.items.length)) + '</p><ol class="pal__list">' +
        g.items.map(function (p) {
          return '<li class="chip" tabindex="0" data-idx="' + P.indexOf(p) + '"><img loading="lazy" src="' + esc(p.chip) + '" width="400" height="80" alt="' + esc(title(p) + " " + tr(p.code)) +
            '"><span><b>' + esc(tr(p.code)) + "</b>" + (p.color ? "<small>" + esc(tr(p.color)) + "</small>" : "") + "</span></li>";
        }).join("") + "</ol>";
    }
    var palK = 0; groups.forEach(function (g, i) { if (g.big === "K") palK = i; });

    /* ---- ölçek: kumaş şeritleri cetvelle aynı ölçekte (cetvelli çekimden ölçülen çizgi aralığı) ---- */
    var OL = (c.MEDIA && c.MEDIA.olcek) || {};
    var ruler = '<svg class="ruler" viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true">' + (function () {
      var r = "";
      for (var mm = 0; mm <= 100; mm++) {
        var x = mm * 10 - (mm === 100 ? 1 : 0) + (mm === 0 ? 1 : 0), h = mm % 10 === 0 ? 30 : mm % 5 === 0 ? 20 : 12;
        r += '<line x1="' + x + '" y1="64" x2="' + x + '" y2="' + (64 - h) + '"/>';
        if (mm % 10 === 0) r += '<text x="' + Math.min(Math.max(x, 8), 985) + '" y="22">' + mm / 10 + "</text>";
      }
      return r;
    })() + "</svg>";
    // Tek cetvel + her çizgili aileden bir şerit (aynı ölçek): aile içindeki bütün kodlarda çizgi aralığı aynı
    var REP = { "55A": "55A-16", "55B": "55B-8", "63": "63-13", "64": "64-6" };   // çizgileri en düz çekilmiş kodlar
    var rows = groups.map(function (y) { return y.big; }).filter(function (a) { return OL[a]; }).map(function (a) {
      var o = OL[a], g = null; groups.forEach(function (y) { if (y.big === a) g = y; });
      if (!g || !o.codes.length) return "";
      var k = o.codes.indexOf(REP[a]) >= 0 ? REP[a] : o.codes[0], p = byCode(k); if (!p) return "";
      return '<li class="strip" tabindex="0" data-idx="' + P.indexOf(p) + '"><span class="strip__lab"><b>' + esc(a) + "</b><small>" + esc(tr(g.desc || g.sname)) + "</small></span>" +
        '<span class="strip__img"><img loading="lazy" src="img/olcek/' + esc(k) + '.webp" width="1000" height="120" alt="' + esc(title(p) + " " + k) + '"></span>' +
        '<span class="strip__mm">' + esc(L.step) + " " + String(o.mm).replace(".", L.dec) + " " + esc(L.mm) + (o.est ? '<small>' + esc(L.est) + "</small>" : "") + "</span></li>";
    }).join("");
    var scale = rows ? '<div class="scale__board"><div class="scale__head"><span></span>' + ruler + '<span class="scale__unit">' + esc(L.cm) + '</span></div><ol class="scale__list">' + rows + "</ol></div>" : "";

    /* ---- altbilgi (NAP) ---- */
    var foot = [
      '<a data-wa href="' + esc(wa(S.whatsapp, L.hello)) + '" target="_blank" rel="noopener">' + ico("wa") + "<span>" + fmt(S.whatsapp) + "</span></a>",
      '<a data-wa2 href="' + esc(wa(S.whatsapp2, L.hello)) + '" target="_blank" rel="noopener">' + ico("wa") + "<span>" + fmt(S.whatsapp2) + "</span></a>",
      '<a href="tel:' + esc(S.phone) + '">' + ico("tel") + "<span>" + esc(S.phoneLabel) + "</span></a>",
      '<a href="https://instagram.com/' + esc(S.instagram) + '" target="_blank" rel="noopener">' + ico("ig") + "<span>@" + esc(S.instagram) + "</span></a>",
      '<a href="' + esc(S.card2gis || S.map2gis) + '" target="_blank" rel="noopener" title="' + esc(S.address) + '">' + ico("pin") + "<span>" + esc(L.addr) + "</span></a>"
    ].join("\n      ");

    return { rack: rack, heroRack: heroRack, rackInfo: rackInfo, groups: groups, title: title, orderMsg: orderMsg, slug: slug, wa: wa, esc: esc, palette: palette, palTabs: palTabs, pal: palette(palK), scale: scale,
      kartela: kartela, coll: coll, cats: cats, picks: picks, tabs: tabs, sections: sections, foot: foot };
  };
})(typeof window !== "undefined" ? window : this);
