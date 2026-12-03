/* Arayüz metinleri (RU ana, EN global) + ürün kelimeleri RU→EN. app.js ve scripts/site_prerender.js kullanır. */
(function (root) {
  function ruN(k, one, few, many) { var a = k % 10, b = k % 100; return k + " " + (a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 10 || b >= 20) ? few : many); }
  root.UI = {
    ru: {
      write: "Связаться", m1: "Серии", m2: "Образы", m5: "Коллекции", cta2: "Серии тканей", m8: "Размер полоски", all: "Все", allSeries: "Все серии", allCat: "Весь каталог", allPal: "Вся палитра", seeAll: function (n, b) { return "Вся серия " + b + " (" + n + ")"; }, moreScale: "Подробнее", catMiniP: "Подборка тканей в одной гамме — нажмите, чтобы увидеть ткань и код", tSerii: "Серии тканей — полоска, однотонные, стрейч T/C | SELIM Fabric", tKatalog: "Каталог тканей оптом | SELIM Fabric", tPalitra: "Палитра цветов | SELIM Fabric", tRazmer: "Размер полоски | SELIM Fabric", tSeries: " — ткани оптом в Бишкеке | SELIM Fabric",
      heroNote: "Бишкек · рынок Ала-Тоо · отправка в KG, KZ, UZ, RU",
      palH: "Палитра", palP: "Все цвета серии сразу — нажмите на цвет, чтобы открыть ткань", m6: "Палитра",
      scaleH: "Размер полоски", scaleP: "Одна линейка — все серии полоски в одном масштабе. 55A и 55B измерены линейкой на нашей съёмке.", step: "шаг ≈", mm: "мм", cm: "см", dec: ",", est: "оценка",
      rackH: "На вешалке", rackP: "Наведите на рубашку или на круг ткани — справа все цвета и коды серии", rackPT: "Нажмите на рубашку — появятся цвета и коды серии. Нажмите на код, чтобы открыть ткань", rackCol: "Цвета серии", rackOpen: "Открыть ткань", m7: "Вешалка",
      collH: "Коллекции", collP: "Серии тканей в студии — нажмите, чтобы открыть цвета серии", m3: "Каталог", m4: "Контакты",
      code: "Код", dl: "Скачать фото с кодом", share: "Поделиться", copied: "Ссылка скопирована", shH: "Что отправить?", shK: "Ткань с кодом", shM: "Модель с кодом", shB: "Ткань и модель", shL: "Только ссылка", shareTail: "Ткани оптом · SELIM Fabric, Бишкек", order: "Заказать в WhatsApp", order0: "Написать в WhatsApp", cta: "Смотреть каталог",
      addr: "Ала-Тоо (Мадина), блок А, A1/2-22 С", addrFull: "Рынок Ала-Тоо (бывш. Мадина), блок А, A1/2-22 С, Бишкек",
      orderAria: "Заказать в WhatsApp", note: "Только оптом, рулонами (~100 м)", refNote: "Фото на моделях — для примера: из‑за света и съёмки цвет и ширина полоски могут отличаться. Ткань вживую — в нашем магазине на рынке Ала‑Тоо.", use: "Например: ", zvAdd: "В заявку", zvIn: "В заявке", zvTitle: "Заявка", zvSend: "Отправить", zvFoto: "С фото", zvWait: "Фото загружаются — нажмите ещё раз", zvClear: "Очистить", zvAdded: "Добавлено в заявку", zvRemoved: "Убрано из заявки", zvMsg: function (rows) { return "Здравствуйте! Заявка с сайта — ткани оптом:\n" + rows + "\nРулонов по каждой: "; },
      hello: "Здравствуйте! Пишу с сайта.",
      msg: function (t, code, n) { return "Здравствуйте! Ткань оптом: " + t + ", код " + code + " (№" + n + "). Рулонов: "; },
      title: "Ткани оптом в Бишкеке: Х/Б полоска, лён, стрейч T/C — рынок Ала-Тоо (Мадина) | SELIM Fabric",
      h1: "Рубашечные ткани оптом в Бишкеке",
      lead: "Х/Б полоска, лён и однотонный стрейч T/C для швейных производств. Оптовые поставки рулонами из Бишкека.",
      catsH: "Серии тканей", catsP: "Нажмите на серию — откроются все цвета",
      picksH: "Ткань и образ", picksP: "Что шьют из наших тканей — нажмите, чтобы увидеть ткань и код", look: "Образ",
      catH: "Каталог", catP: "Код ткани — на каждой карточке. Нажмите на карточку, чтобы увидеть ткань и образы.",
      shopH: "Вся палитра — вживую в магазине", shopP: "Приходите: потрогайте ткань и сверьте цвет при дневном свете. Цвет на экране может немного отличаться.",
      s1: "Выберите ткань и запомните код", s2: "Напишите код в WhatsApp", s3: "Отправим рулоны в KG, KZ, UZ, RU",
      route: "Маршрут в 2GIS", qr: "Наведите камеру телефона — откроется WhatsApp", hours: "Ежедневно 09:00–18:00",
      n: function (k) { return ruN(k, "цвет", "цвета", "цветов"); },
      nOf: function (k, all) { return k + " из " + all + " цветов"; },
      looks: function (k) { return ruN(k, "образ", "образа", "образов"); }
    },
    en: {
      write: "Contact", m1: "Series", m2: "Looks", m5: "Collections", cta2: "Fabric series", m8: "Stripe size", all: "All", allSeries: "All series", allCat: "Full catalogue", allPal: "Full palette", seeAll: function (n, b) { return "Full series " + b + " (" + n + ")"; }, moreScale: "Learn more", catMiniP: "A colour-matched selection — tap to see the fabric and its code", tSerii: "Fabric series — stripes, plains, stretch T/C | SELIM Fabric", tKatalog: "Wholesale fabric catalogue | SELIM Fabric", tPalitra: "Colour palette | SELIM Fabric", tRazmer: "Stripe size | SELIM Fabric", tSeries: " — wholesale fabrics in Bishkek | SELIM Fabric",
      heroNote: "Bishkek · Ala-Too Market · shipping to KG, KZ, UZ, RU",
      palH: "Palette", palP: "Every colour of a series at once — tap a colour to open the fabric", m6: "Palette",
      scaleH: "Stripe size", scaleP: "One ruler — every stripe series at the same scale. 55A and 55B measured with a ruler in our studio shots.", step: "repeat ≈", mm: "mm", cm: "cm", dec: ".", est: "estimate",
      rackH: "On the rack", rackP: "Hover a shirt or a fabric circle — all colours and codes of the series appear on the right", rackPT: "Tap a shirt to see the series colours and codes. Tap the code to open the fabric", rackCol: "Series colours", rackOpen: "Open fabric", m7: "Rack",
      collH: "Collections", collP: "Our fabric series in the studio — tap to open the colours of a series", m3: "Catalogue", m4: "Contacts",
      code: "Code", dl: "Download photo with code", share: "Share", copied: "Link copied", shH: "What to send?", shK: "Fabric with code", shM: "Model with code", shB: "Fabric and model", shL: "Link only", shareTail: "Wholesale fabrics · SELIM Fabric, Bishkek", order: "Order on WhatsApp", order0: "Message us on WhatsApp", cta: "View catalogue",
      addr: "Ala-Too Market, Block A, A1/2-22 C", addrFull: "Ala-Too Market (former Madina), Block A, A1/2-22 C, Bishkek",
      orderAria: "Order on WhatsApp", note: "Wholesale only, by the roll (~100 m)", refNote: "Model photos are for reference: light and shooting can change the colour and stripe width. See the real fabric in our shop at Ala-Too Market.", use: "For example: ", zvAdd: "Add to list", zvIn: "In list", zvTitle: "Order list", zvSend: "Send", zvFoto: "With photos", zvWait: "Photos are loading — tap again", zvClear: "Clear", zvAdded: "Added to the list", zvRemoved: "Removed from the list", zvMsg: function (rows) { return "Hello! Order list from the website — wholesale fabrics:\n" + rows + "\nRolls of each: "; },
      hello: "Hello! I'm writing from your website.",
      msg: function (t, code, n) { return "Hello! Wholesale fabric: " + t + ", code " + code + " (No. " + n + "). Rolls: "; },
      title: "Wholesale fabrics in Bishkek: cotton stripe, linen, stretch T/C — Ala-Too Market | SELIM Fabric",
      h1: "Wholesale shirting fabrics in Bishkek",
      lead: "Cotton stripes, linen and plain stretch T/C for garment makers. Wholesale supply by the roll from Bishkek.",
      catsH: "Fabric series", catsP: "Tap a series to see all its colours",
      picksH: "Fabric and look", picksP: "What is sewn from our fabrics — tap to see the fabric and its code", look: "Look",
      catH: "Catalogue", catP: "Every card shows the fabric code. Tap a card to see the fabric and looks.",
      shopH: "See the full range in our shop", shopP: "Come and feel the fabric and check the colour in daylight. Screen colours may differ slightly.",
      s1: "Pick a fabric and note its code", s2: "Send the code on WhatsApp", s3: "We ship rolls to KG, KZ, UZ, RU",
      route: "Route in 2GIS", qr: "Point your phone camera — WhatsApp opens", hours: "Daily 09:00–18:00",
      n: function (k) { return k + (k === 1 ? " colour" : " colours"); },
      nOf: function (k, all) { return k + " of " + all + " colours"; },
      looks: function (k) { return k + (k === 1 ? " look" : " looks"); }
    }
  };
  // product words (RU in products.js -> EN)
  root.EN = {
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
    "Х/Б полоска": "Cotton stripe", "Полоска": "Stripe", "Х/Б стрейч T/C": "Stretch cotton T/C", "Х/Б Cotton полоска": "Quilted cotton stripe", "Полоска 55A": "Stripe 55A", "Полоска 55B": "Stripe 55B", "Полоска 63": "Stripe 63", "Полоска 053B": "Stripe 053B", "Полоска 57": "Stripe 57", "Полоска 60A": "Stripe 60A", "Полоска 66": "Stripe 66", "Полоска 67": "Stripe 67", "Однотонная": "Plain", "Однотонная A": "Plain A", "Однотонная B": "Plain B", "Однотонная E": "Plain E", "Однотонная F": "Plain F", "Однотонная G": "Plain G", "Полоска 64": "Stripe 64", "Белый фон, тонкая цветная полоска": "White ground, fine coloured stripe", "Цветной фон, тонкая белая полоска": "Coloured ground, fine white stripe", "Лён Х/Б полоска": "Linen-cotton stripe", "Х/Б Cotton полоска, стёганая": "Quilted cotton stripe",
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
    "школьная форма, медформа, рубашки": "school uniforms, medical uniforms, shirts", "рубашки": "shirts", "брюки, длинные платья, рубашки": "trousers, long dresses, shirts", "рубашки, в т.ч. школьные": "shirts, incl. school shirts"
  };
})(typeof window !== "undefined" ? window : this);
