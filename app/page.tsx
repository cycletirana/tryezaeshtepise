import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import About from "@/components/About";
import FeaturedDishes from "@/components/FeaturedDishes";
import MenuSection from "@/components/MenuSection";
import LocationHours from "@/components/LocationHours";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/siteConfig";
import { weeklyHours } from "@/lib/hours";

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function restaurantJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.businessName,
    description: siteConfig.description,
    servesCuisine: "Albanian",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: "Tiranë",
      addressCountry: "AL",
    },
    ...(siteConfig.siteUrl && { url: siteConfig.siteUrl }),
    ...(siteConfig.phone && { telephone: siteConfig.phone }),
    ...(siteConfig.heroPhoto && { image: siteConfig.heroPhoto }),
    openingHoursSpecification: weeklyHours
      .map((day, i) =>
        day.open && day.close
          ? {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: DAY_NAMES[i],
              opens: day.open,
              closes: day.close,
            }
          : null
      )
      .filter(Boolean),
  };
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd()) }}
      />
      <Header />
      <main className="flex-1">
        <Hero />
        <Ticker />
        <About />
        <FeaturedDishes />
        <MenuSection />
        <LocationHours />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
