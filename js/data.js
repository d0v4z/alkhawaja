/* Al Khawaja menu. Same format the admin panel saves, so the owner can edit it all from /admin.
   Prices are in thousands of Lebanese pounds, as on their own menu: 350 = 350,000 L.L. */
window.KH = {
  cats: [
    { id: "pancakes", en: "Mini Pancakes", ar: "ميني بانكيك" },
    { id: "crepes", en: "Crêpes", ar: "كريب" },
    { id: "cups", en: "Cups", ar: "كاسات" },
    { id: "specials", en: "Special Items", ar: "أصناف مميّزة" }
  ],
  menu: [
    // mini pancakes: 8 or 12 pieces
    { id: "mp-white", cat: "pancakes", name: { en: "White", ar: "وايت" }, desc: { en: "Mini pancakes with white chocolate.", ar: "ميني بانكيك مع شوكولا بيضا." }, opts: [{ en: "8 pcs", ar: "٨ قطع", price: 250 }, { en: "12 pcs", ar: "١٢ قطعة", price: 350 }], img: "img/menu/mp-white.webp" },
    { id: "mp-lotus", cat: "pancakes", name: { en: "Lotus", ar: "لوتس" }, desc: { en: "Mini pancakes with Lotus.", ar: "ميني بانكيك مع لوتس." }, opts: [{ en: "8 pcs", ar: "٨ قطع", price: 250 }, { en: "12 pcs", ar: "١٢ قطعة", price: 350 }], img: "img/menu/mp-lotus.webp" },
    { id: "mp-nutella", cat: "pancakes", name: { en: "Nutella", ar: "نوتيلا" }, desc: { en: "Mini pancakes with Nutella.", ar: "ميني بانكيك مع نوتيلا." }, opts: [{ en: "8 pcs", ar: "٨ قطع", price: 300 }, { en: "12 pcs", ar: "١٢ قطعة", price: 400 }], img: "img/menu/mp-nutella.webp" },
    { id: "mp-kinder", cat: "pancakes", name: { en: "Kinder", ar: "كيندر" }, desc: { en: "Mini pancakes with Kinder.", ar: "ميني بانكيك مع كيندر." }, opts: [{ en: "8 pcs", ar: "٨ قطع", price: 300 }, { en: "12 pcs", ar: "١٢ قطعة", price: 400 }], img: "img/menu/mp-kinder.webp" },
    { id: "mp-pistachio", cat: "pancakes", name: { en: "Pistachio", ar: "فستق" }, desc: { en: "Mini pancakes with pistachio.", ar: "ميني بانكيك مع فستق." }, opts: [{ en: "8 pcs", ar: "٨ قطع", price: 300 }, { en: "12 pcs", ar: "١٢ قطعة", price: 400 }], img: "img/menu/mp-pistachio.webp" },
    { id: "mp-2spreads", cat: "pancakes", name: { en: "2 Spreads", ar: "صوصين" }, desc: { en: "Pick any two spreads.", ar: "اختار أي صوصين." }, opts: [{ en: "8 pcs", ar: "٨ قطع", price: 350 }, { en: "12 pcs", ar: "١٢ قطعة", price: 450 }], img: "img/menu/mp-2spreads.webp" },
    { id: "mp-3spreads", cat: "pancakes", name: { en: "3 Spreads", ar: "٣ صوصات" }, desc: { en: "Pick any three spreads.", ar: "اختار أي ٣ صوصات." }, opts: [{ en: "8 pcs", ar: "٨ قطع", price: 370 }, { en: "12 pcs", ar: "١٢ قطعة", price: 470 }], img: "img/menu/mp-3spreads.webp" },
    { id: "mp-jat", cat: "pancakes", name: { en: "Jat Khawaja", ar: "جاط الخواجة" }, desc: { en: "12 pieces, the house way.", ar: "١٢ قطعة على طريقة الخواجة." }, price: 550, img: "img/menu/mp-jat.webp" },
    // crepes
    { id: "cr-white", cat: "crepes", name: { en: "Crêpe White", ar: "كريب وايت" }, desc: { en: "", ar: "" }, price: 350, img: "img/menu/cr-white.webp" },
    { id: "cr-lotus", cat: "crepes", name: { en: "Crêpe Lotus", ar: "كريب لوتس" }, desc: { en: "", ar: "" }, price: 350, img: "img/menu/cr-lotus.webp" },
    { id: "cr-nutella", cat: "crepes", name: { en: "Crêpe Nutella", ar: "كريب نوتيلا" }, desc: { en: "", ar: "" }, price: 400, img: "img/menu/cr-nutella.webp" },
    { id: "cr-pistachio", cat: "crepes", name: { en: "Crêpe Pistachio", ar: "كريب فستق" }, desc: { en: "", ar: "" }, price: 400, img: "img/menu/cr-pistachio.webp" },
    { id: "cr-kinder", cat: "crepes", name: { en: "Crêpe Kinder", ar: "كريب كيندر" }, desc: { en: "", ar: "" }, price: 400, img: "img/menu/cr-kinder.webp" },
    { id: "cr-mix", cat: "crepes", name: { en: "Crêpe Mix", ar: "كريب ميكس" }, desc: { en: "A box of crêpe loaded with a bit of everything.", ar: "علبة كريب فيها من كل شي." }, price: 450, img: "img/menu/cr-mix.webp" },
    { id: "cr-khawaja", cat: "crepes", name: { en: "Crêpe Khawaja", ar: "كريب الخواجة" }, desc: { en: "The house crêpe.", ar: "كريب البيت." }, price: 500, img: "img/menu/cr-khawaja.webp" },
    { id: "cr-dubai", cat: "crepes", name: { en: "Crêpe Dubai", ar: "كريب دبي" }, desc: { en: "", ar: "" }, price: 580, img: "img/menu/cr-dubai.webp" },
    // cups
    { id: "cup-fruit", cat: "cups", name: { en: "Cup Fruit", ar: "كاسة فواكه" }, desc: { en: "", ar: "" }, price: 350, img: "img/menu/cup-fruit.webp" },
    { id: "cup-khawaja", cat: "cups", name: { en: "Cup Khawaja", ar: "كاسة الخواجة" }, desc: { en: "The house cup.", ar: "كاسة البيت." }, price: 400, img: "img/menu/cup-khawaja.webp" },
    { id: "cup-dubai", cat: "cups", name: { en: "Cup Dubai", ar: "كاسة دبي" }, desc: { en: "", ar: "" }, price: 450, img: "img/menu/cup-dubai.webp" },
    { id: "dish", cat: "cups", name: { en: "Dish", ar: "صحن" }, desc: { en: "", ar: "" }, price: 550, img: "img/menu/dish.webp" },
    // specials
    { id: "sp-24", cat: "specials", name: { en: "24 Mixed", ar: "٢٤ ميكس" }, desc: { en: "24 pieces, mixed.", ar: "٢٤ قطعة ميكس." }, price: 770, img: "img/menu/sp-24.webp" },
    { id: "sp-cookie", cat: "specials", name: { en: "Cookie", ar: "كوكي" }, desc: { en: "", ar: "" }, price: 1100, img: "img/menu/sp-cookie.webp" },
    { id: "sp-zamel", cat: "specials", name: { en: "Ahmad Zamel Cake", ar: "كيكة أحمد زامل" }, desc: { en: "", ar: "" }, price: 300, img: "img/menu/sp-zamel.webp" },
    { id: "sp-35", cat: "specials", name: { en: "35 Mixed", ar: "٣٥ ميكس" }, desc: { en: "35 pieces, mixed.", ar: "٣٥ قطعة ميكس." }, price: 1150, img: "img/menu/sp-35.webp" },
    { id: "sp-fettuccine", cat: "specials", name: { en: "Fettuccine", ar: "فيتوتشيني" }, desc: { en: "", ar: "" }, price: 500, img: "img/menu/sp-fettuccine.webp" },
    { id: "sp-35extra", cat: "specials", name: { en: "35 pcs Extra", ar: "٣٥ قطعة إكسترا" }, desc: { en: "35 pieces with extras.", ar: "٣٥ قطعة مع إكسترا." }, price: 1300, img: "img/menu/sp-35extra.webp" },
    { id: "sp-xmas", cat: "specials", name: { en: "Christmas Offer", ar: "عرض الميلاد" }, desc: { en: "", ar: "" }, price: 1300, img: "img/menu/sp-xmas.webp" }
  ],
  offers: [],
  info: {
    insta: "al_khawaj", tiktok: "al_khawaja70",
    rate: 89500, // LBP per 1 USD, used for the dollar prices
    announce: { on: false, en: "", ar: "" },
    closed: { on: false, en: "We’re closed today. See you tomorrow!", ar: "مسكّرين اليوم. منشوفكن بكرا!" },
    delivery: { en: "", ar: "" },
    branches: [
      { id: "abed", name: { en: "Bir el Abed", ar: "بئر العبد" }, phone: "81 937521", phone2: "78 729387",
        where: { en: "Opposite Dia Stores", ar: "مقابل ضيا ستورز" }, map: "https://www.google.com/maps/search/?api=1&query=Al+Khawaja+Bir+el+Abed" },
      { id: "bh", name: { en: "Burj Hammoud", ar: "برج حمود" }, phone: "81 002393", phone2: "81 342693",
        where: { en: "BH Mall", ar: "BH mall" }, map: "https://www.google.com/maps/search/?api=1&query=BH+Mall+Burj+Hammoud" },
      // exact address and map pin to add once the owner sends them
      { id: "hamra", name: { en: "Hamra", ar: "الحمرا" }, phone: "70 716407", phone2: "71 481214",
        where: { en: "New branch", ar: "فرع جديد" }, map: "" }
    ]
  }
};
/* category photos (real shots from their own videos) */
window.KH_CATIMG = { pancakes: "img/menu/col-bowl.webp", crepes: "img/menu/col-crepes.webp", cups: "img/menu/col-cup.webp", specials: "img/menu/col-mixbox.webp" };
/* shown under "Start here" on the home page until the owner marks best sellers in the admin */
window.KH_PICKS = ["mp-3spreads", "cr-khawaja", "cup-dubai", "sp-24"];
