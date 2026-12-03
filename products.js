/*
  Каталог — Ткани • Ала-Тоо (Мадина) A1/2-22 С
  Актуальные товары (съёмка 10.11.2026). Источник данных: assets/katalog/katalog-tablosu.csv + этикетки.
  Каждое фото сверено с этикеткой своего кода (кадр с этикеткой → ткань под этой этикеткой).
  img   = img/<код>.webp (4:5)
  color = только с этикетки / таблицы; если неизвестно — пусто.
  spec  = только примерная ширина (~150 см). Состав не пишем (пользователь 16.11: не всё точно известно).
  Продажа только оптом, рулонами; цены не публикуются.
*/
window.SHOP = {
  name: "Ткани • Ала-Тоо (Мадина) A1/2-22 С",
  wholesaleOnly: true,
  address: "Рынок Ала-Тоо (бывш. Мадина), блок А, A1/2-22 С, Бишкек",
  whatsapp: "996502982798",
  whatsapp2: "996501915793",
  phone: "+996509641888",
  phoneLabel: "0509 641 888",
  instagram: "tkani_selim_alatoo",
  catalog: "https://wa.me/c/996502982798",
  // 2GIS: своей карточки пока нет → карточка комплекса «Ала-Тоо» (пр. Шабдан Баатыра, 2а/7; рядом кафе «Атуш», 2а/8).
  // Когда своя карточка откроется — вписать её в card2gis (/bishkek/firm/<id>): она заменит ссылку и попадёт в sameAs.
  map2gis: "https://2gis.kg/bishkek/firm/70000001119069965",
  card2gis: "",
  // Магазин: ежедневно 09:00–18:00 (пользователь 20.11); WhatsApp отвечает в любое время
  hours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "18:00" }
};

(function () {
  var SPEC_K = "ширина ~150 см";
  var SPEC_58 = "ширина ~150 см";
  var SPEC_LEN = "ширина ~150 см";

  // [код, цвет, фото]  — порядок = порядок на сайте
  var SERIES = [
    // Студийный каталог (съёмка 23–30.11.2026): фото = обложка + макро; цвет пустой (этикетки ещё не сняты)
    { collection: "Полоска 55A", fam: "55A", desc: "Белый фон, тонкая цветная полоска", name: "Полоска", spec: "", use: "рубашки", items: [
      ["55A-1", ""], ["55A-2", ""], ["55A-3", ""], ["55A-4", ""], ["55A-5", ""], ["55A-6", ""], ["55A-7", ""], ["55A-8", ""], ["55A-9", ""], ["55A-10", ""], ["55A-11", ""], ["55A-12", ""], ["55A-13", ""], ["55A-14", ""], ["55A-15", ""], ["55A-16", ""], ["55A-20", ""]
    ]},
    { collection: "Полоска 55B", fam: "55B", desc: "Цветной фон, тонкая белая полоска", name: "Полоска", spec: "", use: "рубашки", items: [
      ["55B-1", ""], ["55B-2", ""], ["55B-3", ""], ["55B-4", ""], ["55B-5", ""], ["55B-6", ""], ["55B-7", ""], ["55B-8", ""], ["55B-10", ""], ["55B-11", ""], ["55B-12", ""], ["55B-13", ""], ["55B-14", ""], ["55B-15", ""], ["55B-16", ""], ["55B-17", ""], ["55B-18", ""], ["55B-19", ""], ["55B-20", ""]
    ]},
    { collection: "Полоска 63", fam: "63", name: "Полоска", spec: "", use: "рубашки", items: [
      ["63-2", ""], ["63-6", ""], ["63-7", ""], ["63-9", ""], ["63-13", ""], ["63-14", ""], ["63-15", ""]
    ]},
    { collection: "Полоска 64", fam: "64", name: "Полоска", spec: "", use: "брюки, длинные платья, рубашки", items: [   // kullanıcı 03.12 (örnek; ne dikileceğine alıcı karar verir)
      ["64-1", ""], ["64-2", ""], ["64-5", ""], ["64-6", ""], ["64-6A", ""], ["64-7", ""], ["64-9", ""], ["64-12", ""], ["64-13", ""], ["64-14", ""], ["64-15", ""], ["64-16", ""], ["64-20", ""]
    ]},
    // 02.12: yeni stüdyo serileri — ürünler stüdyodan kendiliğinden gelir (yalnız kapak fotoğrafı); renk adı ve kumaş adı etiketten girilene kadar boş
    { collection: "Полоска 053B", fam: "053B", name: "Полоска", spec: "", use: "", items: [] },
    { collection: "Полоска 57", fam: "57", name: "Полоска", spec: "", use: "", items: [] },
    { collection: "Полоска 60A", fam: "60A", name: "Полоска", spec: "", use: "", items: [] },
    { collection: "Полоска 66", fam: "66", name: "Полоска", spec: "", use: "", items: [] },
    { collection: "Полоска 67", fam: "67", name: "Полоска", spec: "", use: "", items: [] },
    { collection: "Х/Б стрейч T/C K", fam: "K", name: "Х/Б стрейч", spec: SPEC_K, use: "рубашки, в т.ч. школьные", items: [
      ["K-01", "чёрный"], ["K-4", "ярко-синий"], ["K-6", "сиреневый"], ["K-10", "фиолетовый"],
      ["K-12", "бирюзовый"], ["K-14", "тёмно-зелёный"], ["K-24", "фисташковый"], ["K-38", "ярко-зелёный"], ["K-39", "тёмно-синий"],
      ["K-42", ""], ["K-44", ""], ["K-46", "коньячный"], ["K-50", "малиновый"],
      ["K-52", "сине-фиолетовый"], ["K-53", "жёлтый"]
    ]},
    { collection: "Однотонная A", fam: "A", name: "Однотонная", spec: "", use: "", items: [] },
    { collection: "Однотонная B", fam: "B", name: "Однотонная", spec: "", use: "", items: [] },
    { collection: "Однотонная E", fam: "E", name: "Однотонная", spec: "", use: "", items: [] },
    { collection: "Однотонная F", fam: "F", name: "Однотонная", spec: "", use: "", items: [] },
    { collection: "Однотонная G", fam: "G", name: "Однотонная", spec: "", use: "", items: [] },
    { collection: "Х/Б полоска 58", name: "Х/Б полоска", spec: SPEC_58, use: "рубашки", items: [
      ["58-28", "тёмно-синяя полоска"], ["58-25", "бордовая полоска"],
      ["58-23", "оливковая полоска"], ["58-16", "серо-голубая полоска"]
    ]},
    { collection: "Х/Б полоска 59", name: "Х/Б полоска", spec: SPEC_58, use: "рубашки", items: [
      ["59-13", ""]
    ]},
    { collection: "Х/Б полоска 61B", fam: "61B", name: "Х/Б полоска", spec: "ширина ~150 см", use: "рубашки", items: [
      ["61B-2", ""], ["61B-3", "голубая полоска"], ["61B-4", "синяя полоска"], ["61B-5", "серая полоска"],
      ["61B-6", "жёлтая полоска"], ["61B-8", "бежевая полоска"], ["61B-9", ""], ["61B-10", ""],
      ["61B-11", ""], ["61B-12", ""], ["61B-13", "коричневая полоска"], ["61B-14", ""],
      ["61B-15", ""], ["61B-16", ""], ["61B-17", "чёрно-белая полоска"], ["61B-18", ""]
    ]},
    { collection: "Лён Х/Б полоска 68", fam: "68", name: "Лён Х/Б полоска", spec: SPEC_LEN, use: "рубашки", items: [
      ["68-1", ""], ["68-2", ""], ["68-5", ""], ["68-7", ""], ["68-10", ""], ["68-13", ""], ["68-15", ""]
    ]},
    { collection: "Лён Х/Б полоска 69", fam: "69", name: "Лён Х/Б полоска", spec: SPEC_LEN, use: "рубашки", items: [
      ["69-1", ""], ["69-2", "бежевая полоска"], ["69-3", ""], ["69-5", ""], ["69-7", ""], ["69-10", ""], ["69-13", ""]
    ]},
    { collection: "Х/Б Cotton полоска P127", name: "Х/Б Cotton полоска, стёганая", spec: "ширина ~150 см", use: "", items: [
      ["P127-3", "белая с синей полоской"], ["P127-4", "голубая полоска"], ["P127-6", "тёмно-синяя полоска"]
    ]}
  ];

  // Kumaş + uygun kıyafet modeli görselleri (img/model/). Kıyafet rengi gerçek kumaş fotoğrafına eşlendi;
  // yalnız deseni/rengi kumaşla uyan modeller. İlk görsel kartta görünür; detayda kaydırmalı galeri + sade kumaş.
  var MODELS = {
    "K-4": ["img/model/K-4.webp", "img/model/K-4-forma-erkek.webp"],   // 20.11: K-4 тонкая — только мужские рубашки (медформа/юбка убраны)
    "K-01": ["img/model/K-01.webp"],
    "K-6": ["img/model/K-6.webp"],
    "K-10": ["img/model/K-10.webp"],
    "K-12": ["img/model/K-12.webp"],
    "K-14": ["img/model/K-14.webp"],
    "58-25": ["img/model/58-25.webp"],
    "61B-2": ["img/model/61B-2.webp"],
    "61B-4": ["img/model/61B-4.webp"],
    "61B-5": ["img/model/61B-5.webp"],
    "61B-15": ["img/model/61B-15.webp"],
    "61B-16": ["img/model/61B-16.webp"],
    "61B-17": ["img/model/61B-17.webp"],
    "68-5": ["img/model/68-5.webp"],
    "68-10": ["img/model/68-10.webp"],
    "68-13": ["img/model/68-13.webp"],
    "69-1": ["img/model/69-1.webp"],
    "69-10": ["img/model/69-10.webp"]
  };

  // Ana sayfa «Подборка»: [kod, model görseli sırası (1'den)] — img/m/<KOD>-NN.webp (AI model, kumaş dokusu korunarak)
  window.PICKS = [["55A-1", 1], ["55B-3", 2], ["K-4", 1], ["64-12", 1], ["58-28", 2], ["69-2", 1], ["K-08", 1], ["61B-4", 2]];   // 1 = podyum/stüdyo, 2 = tesettür (01.12)
  // Ana sayfa özetleri (03.12, kullanıcı: «en güzel eşleşen, en uygun renkleri topla; her şey olsun ama çok fazla dökülmesin»):
  //   sample = katalog özeti (8 kart, «Ткань и образ»dakilerle tekrar yok; üst sıra pastel, alt sıra toprak tonları)
  //   pal    = palet özeti: K serisinden tayf sırasıyla 10 renk (turuncu → sarı → yeşil → mavi → mor → pembe → kırmızı)
  window.HOME = {
    sample: ["55B-12", "55A-7", "55B-20", "63-6", "61B-9", "69-1", "55B-17", "K-46"],
    pal: ["K-025", "K-08", "K-035", "K-43", "K-19", "K-32", "K-4", "K-10", "K-28", "K-50"]
  };

  var M = window.MEDIA || { models: {}, swirl: [], studyo: {} };
  var STUDYO = {};   // makro fotoğrafı olan stüdyo kodları (02.12'den beri çoğu üründe yalnız kapak var)
  if (M.makro) M.makro.forEach(function (k) { STUDYO[k] = 1; });
  else Object.keys(M.studyo || {}).forEach(function (f) { M.studyo[f].forEach(function (k) { STUDYO[k] = 1; }); });
  function num(k) { var m = /[-+]0*(\d+)/.exec(k); return m ? +m[1] : 0; }   // A+9 da sayılır

  var out = [], n = 0;
  SERIES.forEach(function (s) {
    // Stüdyo ailesi: stüdyoda yeni çekilen kodlar otomatik eklenir (renk adı etiketten girilene kadar boş)
    if (s.fam && M.studyo && M.studyo[s.fam]) {
      var have = s.items.map(function (it) { return it[0]; });
      M.studyo[s.fam].forEach(function (k) { if (have.indexOf(k) < 0) s.items.push([k, ""]); });
      s.items.sort(function (a, b) { return num(a[0]) - num(b[0]) || (a[0] < b[0] ? 1 : a[0] > b[0] ? -1 : 0); });
    }
    s.items.forEach(function (it) {
      n++;
      var code = it[0], ai = M.models[code] || [], old = MODELS[code] || [], st = !!STUDYO[code];
      var swirl = M.swirl.indexOf(code) >= 0 ? "img/sw/" + code + ".webp" : null;   // stüdyo «karışık» (yuvarlak çevrilmiş) çekim
      var kapak = "img/" + code + ".webp", makro = st ? "img/" + code + "-makro.webp" : null;
      var models = ai.length ? ai : old;
      var gallery = models.concat([swirl, kapak, makro]).filter(function (v, i, a) { return v && a.indexOf(v) === i; });
      var img = models[0] || "img/k/" + code + ".webp";          // kart: önce bu kumaştan dikilmiş model; yoksa kumaşın 600 px kopyası
      var sw = "img/t2/" + code + ".webp";                         // yuvarlak kumaş daireleri: 160 px küçük kopya (hız)
      out.push({
        n: (n < 10 ? "0" : "") + n,
        name: s.name, color: it[1], code: code,
        collection: s.collection, spec: s.spec, use: s.use, desc: s.desc || "",
        // seri başlığı: büyük seri kodu (son kelime: 55A, 58, K, P127) + kalan ad
        sbig: s.collection.replace(/^.*\s/, ""), sname: s.collection.replace(/\s*\S+$/, ""),
        img: img, sw: sw, t2: sw, chip: "img/cip/" + code + ".webp",
        fabric: makro || kapak, swirl: swirl, kapak: kapak,
        models: models, gallery: gallery
      });
    });
  });
  window.PRODUCTS = out;
})();
