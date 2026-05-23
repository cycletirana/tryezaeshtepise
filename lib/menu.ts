export type MenuItemPrice = number | string;

export interface MenuItem {
  slug: string;
  name: { sq: string; en: string };
  description?: { sq: string; en: string };
  price: MenuItemPrice;
}

export interface MenuCategory {
  slug: string;
  name: { sq: string; en: string };
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    slug: "pjata-kryesore",
    name: { sq: "Pjata Kryesore", en: "Main Dishes" },
    items: [
      {
        slug: "omelette",
        name: {
          sq: "Omëletë (vezë, djathë, qofte, domate, kastravec)",
          en: "Omelette (eggs, cheese, meatball, tomato, cucumber)",
        },
        description: {
          sq: "E butë dhe e ngrohtë, e bërë me vezë të freskëta, djathë, qofte shtëpie dhe perime.",
          en: "Soft and warm, made with fresh eggs, cheese, homemade meatball and vegetables.",
        },
        price: 350,
      },
      {
        slug: "tasqebap-vici",
        name: { sq: "Tasqebap viçi", en: "Beef tas kebab (stew)" },
        description: {
          sq: "Mish viçi i butë i zier ngadalë në lëng me erëza tradicionale shqiptare.",
          en: "Tender beef slow-braised in a rich sauce with traditional Albanian spices.",
        },
        price: 300,
      },
      {
        slug: "qofte-vici-me-leng",
        name: { sq: "Qofte viçi me lëng", en: "Beef meatballs in sauce" },
        description: {
          sq: "Qofte shtëpie viçi të gatuara me kujdes, të zhytura në salcë domateje.",
          en: "Homemade beef meatballs simmered in a rich tomato sauce.",
        },
        price: 200,
      },
      {
        slug: "fileto-pule-me-pilaf",
        name: { sq: "Fileto pule me pilaf", en: "Chicken fillet with pilaf" },
        description: {
          sq: "Fileto pule e pjekur, e shijshme, e shoqëruar me pilaf aromatik të bërë në shtëpi.",
          en: "Roasted chicken fillet served alongside fragrant homemade pilaf rice.",
        },
        price: 300,
      },
      {
        slug: "fileto-pule-me-pure",
        name: {
          sq: "Fileto pule me pure",
          en: "Chicken fillet with mashed potatoes",
        },
        description: {
          sq: "Fileto pule e pjekur mbi shtresë kremoze pure patate shtëpie.",
          en: "Roasted chicken fillet on a bed of creamy homemade mashed potatoes.",
        },
        price: 300,
      },
      {
        slug: "qofte-me-pure",
        name: { sq: "Qofte me pure", en: "Meatballs with mashed potatoes" },
        description: {
          sq: "Qofte shtëpie të shijshme të shoqëruara me pure patate të buta dhe kremoze.",
          en: "Delicious homemade meatballs served with soft, creamy mashed potatoes.",
        },
        price: 200,
      },
      {
        slug: "shnicel",
        name: { sq: "Shnicel", en: "Schnitzel" },
        description: {
          sq: "Shnicel i panatyr dhe i skuqur, krokant nga jashtë dhe i butë nga brenda.",
          en: "Breaded and fried schnitzel, golden and crispy on the outside, tender inside.",
        },
        price: 600,
      },
      {
        slug: "melci-vici",
        name: { sq: "Mëlçi viçi", en: "Beef liver" },
        description: {
          sq: "Mëlçi viçi e zier me qepë karamelizuara dhe erëza tradicionale.",
          en: "Beef liver cooked with caramelized onions and traditional spices.",
        },
        price: 500,
      },
      {
        slug: "kotolete-pule",
        name: { sq: "Kotolete pule", en: "Chicken cutlets" },
        description: {
          sq: "Kotoleta pule të vogla dhe të shijshme, të skuqura me artë.",
          en: "Small, delicious chicken cutlets, golden-fried to perfection.",
        },
        price: 100,
      },
      {
        slug: "kremvice-vici",
        name: { sq: "Kremvice viçi", en: "Beef frankfurters" },
        description: {
          sq: "Kremvice viçi të zgjedhura, të skuqura dhe të lëngshme.",
          en: "Select beef frankfurters, grilled and juicy.",
        },
        price: 100,
      },
      {
        slug: "suxhuk",
        name: { sq: "Suxhuk", en: "Sujuk (spiced sausage)" },
        description: {
          sq: "Suxhuk me erëza orientale, i skuqur në tavë deri sa të marrë ngjyrë të artë.",
          en: "Spiced sujuk sausage with Eastern spices, pan-fried until golden.",
        },
        price: 200,
      },
      {
        slug: "qofte-shtepie",
        name: { sq: "Qofte shtëpie", en: "Homemade meatball" },
        description: {
          sq: "Qoftja jonë e preferuar e shtëpisë, e bërë çdo ditë me recetën tonë sekrete.",
          en: "Our beloved house meatball, made fresh daily with our secret recipe.",
        },
        price: 40,
      },
      {
        slug: "makarona-me-salce",
        name: { sq: "Makarona me salcë", en: "Pasta with tomato sauce" },
        description: {
          sq: "Makarona klasike me salcë domateje të freskët dhe bimë aromatike.",
          en: "Classic pasta with fresh tomato sauce and aromatic herbs.",
        },
        price: 150,
      },
      {
        slug: "makarona-me-kime",
        name: { sq: "Makarona me kimë", en: "Pasta with minced meat" },
        description: {
          sq: "Makarona me kimë viçi të pasur dhe salcë domateje të shtëpisë.",
          en: "Pasta with rich beef mince and homemade tomato sauce.",
        },
        price: 300,
      },
      {
        slug: "fergese-me-gjize-e-veze",
        name: {
          sq: "Fërgesë me gjizë e vezë",
          en: "Fërgesë with cottage cheese & eggs",
        },
        description: {
          sq: "Gjellë tradicionale tiranase e bërë me gjizë, vezë dhe speca, e pjekur në furrë.",
          en: "Traditional Tirana dish made with cottage cheese, eggs and peppers, baked to perfection.",
        },
        price: 200,
      },
      {
        slug: "tave-dheu-me-mish",
        name: {
          sq: "Tavë dheu me mish",
          en: "Clay-pot baked meat (Tavë dheu)",
        },
        description: {
          sq: "Mish i pjekur ngadalë në tavë dheu tradicionale — recetë e trashëguar brez pas brezi.",
          en: "Meat slow-baked in a traditional clay pot — a recipe passed down through generations.",
        },
        price: 350,
      },
    ],
  },
  {
    slug: "supa-gjelle",
    name: { sq: "Supa & Gjellë", en: "Soups & Stews" },
    items: [
      {
        slug: "pace-koke",
        name: { sq: "Paçe koke", en: "Paçe (traditional head soup)" },
        description: {
          sq: "Supë tradicionale shqiptare e pasur dhe ushqyese, e dashur si mëngjes festiv.",
          en: "Rich and nourishing traditional Albanian soup, beloved as a festive morning dish.",
        },
        price: 300,
      },
      {
        slug: "supe-perime",
        name: { sq: "Supë perime", en: "Vegetable soup" },
        description: {
          sq: "Supë e lehtë dhe e freskët me perime të sezonit, e gatuar me dashuri.",
          en: "Light and fresh soup with seasonal vegetables, cooked with care.",
        },
        price: 180,
      },
      {
        slug: "turli",
        name: { sq: "Turli", en: "Turli (vegetable stew)" },
        description: {
          sq: "Gjellë tradicionale me perime të ndryshme të pjekura në furrë me vaj ulliri.",
          en: "Traditional baked vegetable medley with olive oil, rich in color and flavor.",
        },
        price: 200,
      },
      {
        slug: "fasule",
        name: { sq: "Fasule", en: "Bean stew" },
        description: {
          sq: "Fasule shtëpie të ziera ngadalë me erëza dhe vaj ulliri, shije e vërtetë shtëpie.",
          en: "Homemade beans slow-cooked with spices and olive oil — the true taste of home.",
        },
        price: 150,
      },
    ],
  },
  {
    slug: "garnitura",
    name: { sq: "Garnitura", en: "Sides" },
    items: [
      {
        slug: "pure-patate",
        name: { sq: "Pure patate", en: "Mashed potatoes" },
        description: {
          sq: "Pure kremoze e bërë me patate të freskëta dhe gjalp.",
          en: "Creamy mashed potatoes made with fresh potatoes and butter.",
        },
        price: 120,
      },
      {
        slug: "pilaf",
        name: { sq: "Pilaf", en: "Pilaf rice" },
        description: {
          sq: "Pilaf i lehtë dhe aromatik, i gatuar me supë dhe erëza.",
          en: "Light and fragrant pilaf rice, cooked in broth with spices.",
        },
        price: 80,
      },
      {
        slug: "patate-te-skuqura",
        name: { sq: "Patate të skuqura", en: "French fries" },
        description: {
          sq: "Patate të skuqura krokante dhe të arta, të kriposura menjëherë pas gatimit.",
          en: "Crispy golden fries, salted right after frying.",
        },
        price: 150,
      },
      {
        slug: "perime-zgare",
        name: { sq: "Perime zgare", en: "Grilled vegetables" },
        description: {
          sq: "Perime të stinës të gatuar në zgare me vaj ulliri dhe barishte.",
          en: "Seasonal vegetables grilled with olive oil and fresh herbs.",
        },
        price: 200,
      },
    ],
  },
  {
    slug: "sallata-antipasta",
    name: { sq: "Sallata & Antipasta", en: "Salads & Starters" },
    items: [
      {
        slug: "sallate-domate",
        name: { sq: "Sallatë domate", en: "Tomato salad" },
        description: {
          sq: "Domate të freskëta të prerë me qepë, vaj ulliri dhe kripë.",
          en: "Fresh sliced tomatoes with onion, olive oil and salt.",
        },
        price: 150,
      },
      {
        slug: "sallate-jeshile",
        name: { sq: "Sallatë jeshile", en: "Green salad" },
        description: {
          sq: "Sallatë e freskët me marule, tranguj dhe barishte të stinës.",
          en: "Fresh salad with lettuce, cucumber and seasonal herbs.",
        },
        price: 150,
      },
      {
        slug: "sallate-turshi",
        name: { sq: "Sallatë turshi", en: "Pickled vegetable salad" },
        description: {
          sq: "Perime turshi tradicionale shqiptare — lakër, speca dhe tranguj.",
          en: "Traditional Albanian pickled vegetables — cabbage, peppers and cucumbers.",
        },
        price: 150,
      },
      {
        slug: "ullinj",
        name: { sq: "Ullinj", en: "Olives" },
        description: {
          sq: "Ullinj të zgjedhur, të marinuar me vaj ulliri dhe erëza.",
          en: "Select olives marinated with olive oil and spices.",
        },
        price: 120,
      },
    ],
  },
  {
    slug: "bulmet",
    name: { sq: "Bulmet", en: "Dairy" },
    items: [
      {
        slug: "kos",
        name: { sq: "Kos", en: "Yogurt" },
        description: {
          sq: "Kos i trashë dhe i freskët, i bërë çdo ditë.",
          en: "Thick and fresh yogurt, made every day.",
        },
        price: 80,
      },
      {
        slug: "djathe-i-bardhe",
        name: { sq: "Djathë i bardhë", en: "White cheese" },
        description: {
          sq: "Djathë i bardhë tradicional shqiptar, i kripur dhe i shijshëm.",
          en: "Traditional Albanian white cheese, salted and flavorful.",
        },
        price: 200,
      },
      {
        slug: "salce-kosi",
        name: { sq: "Salcë kosi", en: "Yogurt sauce" },
        description: {
          sq: "Salcë e freskët kosi e bërë me barishte dhe hudhër.",
          en: "Fresh yogurt sauce made with herbs and garlic.",
        },
        price: 150,
      },
    ],
  },
  {
    slug: "pijet",
    name: { sq: "Pijet", en: "Drinks" },
    items: [
      {
        slug: "birra-vendi",
        name: { sq: "Birra vendi", en: "Local beer" },
        price: 150,
      },
      {
        slug: "birra-importi",
        name: { sq: "Birra importi", en: "Imported beer" },
        price: "170–200",
      },
      {
        slug: "vere-e-kuqe-gote",
        name: { sq: "Verë e kuqe (gotë)", en: "Red wine (glass)" },
        price: 150,
      },
      {
        slug: "vere-1-liter",
        name: { sq: "Verë 1 litër", en: "Wine (1 liter)" },
        price: 700,
      },
      {
        slug: "raki",
        name: { sq: "Raki", en: "Raki" },
        description: {
          sq: "Raki tradicional shqiptar, i distiluar me kujdes.",
          en: "Traditional Albanian raki, carefully distilled.",
        },
        price: 70,
      },
      {
        slug: "uje",
        name: { sq: "Ujë", en: "Water" },
        price: 60,
      },
      {
        slug: "kola-fanta",
        name: { sq: "Kola, Fanta", en: "Coke, Fanta" },
        price: 120,
      },
    ],
  },
];
