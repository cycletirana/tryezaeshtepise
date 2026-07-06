export type Lang = "sq" | "en";

export const translations = {
  sq: {
    // Nav
    nav_home: "Kryefaqja",
    nav_menu: "Menuja",
    nav_location: "Vendndodhja",
    nav_reviews: "Vlerësimet",

    // Hero
    hero_tagline: "Gjellë shtëpie, dashuri e vërtetë.",
    hero_cta: "Shiko Menunë",

    // About
    about_heading: "Rreth nesh",
    about_text:
      "Tryeza e Shtëpisë është një restorant i vogël dhe i ngrohtë në zemër të Tiranës, ku përgatisim gjellë tradicionale shqiptare çdo ditë, me përbërës të freskët, cilësorë dhe me shumë dashuri. Një vend i thjeshtë, mikpritës dhe me atmosferë familjare.",

    // Menu
    menu_heading: "Menuja jonë",
    menu_price_suffix: "Lek",

    // Location & Hours
    location_heading: "Vendndodhja & Orari",
    address_label: "Adresa",
    address_value: "Rruga Bardhok Biba, Tiranë 1001, Shqipëri",
    hours_heading: "Orari i hapjes",
    open_now: "Hapur tani",
    closed_now: "Mbyllur",
    day_monday: "E Hënë",
    day_tuesday: "E Martë",
    day_wednesday: "E Mërkurë",
    day_thursday: "E Enjte",
    day_friday: "E Premte",
    day_saturday: "E Shtunë",
    day_sunday: "E Diel",
    closed: "Mbyllur",

    // Reviews
    reviews_heading: "Çfarë thonë të tjerët",

    // Footer
    footer_tagline: "Gjellë shtëpie, dashuri e vërtetë.",
    footer_copyright: "© 2026 Tryeza e Shtëpisë. Të gjitha të drejtat e rezervuara.",
    footer_hours_summary: "Hën–Pre: 08:00–16:00 · Sht: 08:00–14:00",
  },
  en: {
    // Nav
    nav_home: "Home",
    nav_menu: "Menu",
    nav_location: "Location",
    nav_reviews: "Reviews",

    // Hero
    hero_tagline: "Home cooking, with real love.",
    hero_cta: "See Our Menu",

    // About
    about_heading: "About Us",
    about_text:
      "Tryeza e Shtëpisë ('The Home Table') is a small, warm restaurant in the heart of Tirana, serving traditional Albanian home cooking made fresh every day with quality ingredients and a lot of care. A simple, welcoming place with a friendly, family atmosphere.",

    // Menu
    menu_heading: "Our Menu",
    menu_price_suffix: "Lek",

    // Location & Hours
    location_heading: "Location & Hours",
    address_label: "Address",
    address_value: "Rruga Bardhok Biba, Tirana 1001, Albania",
    hours_heading: "Opening Hours",
    open_now: "Open now",
    closed_now: "Closed",
    day_monday: "Monday",
    day_tuesday: "Tuesday",
    day_wednesday: "Wednesday",
    day_thursday: "Thursday",
    day_friday: "Friday",
    day_saturday: "Saturday",
    day_sunday: "Sunday",
    closed: "Closed",

    // Reviews
    reviews_heading: "What our guests say",

    // Footer
    footer_tagline: "Home cooking, with real love.",
    footer_copyright: "© 2026 Tryeza e Shtëpisë. All rights reserved.",
    footer_hours_summary: "Mon–Fri: 08:00–16:00 · Sat: 08:00–14:00",
  },
} as const;

export type TranslationKey = keyof typeof translations["sq"];
