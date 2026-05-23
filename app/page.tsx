import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuSection from "@/components/MenuSection";
import LocationHours from "@/components/LocationHours";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <MenuSection />
        <LocationHours />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
