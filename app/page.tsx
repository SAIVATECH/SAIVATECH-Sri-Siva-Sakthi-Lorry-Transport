import Hero from "../components/Hero";
import TrustBuilding from "../components/TrustBuilding";
import Services from "../components/Services";
import Reviews from "../components/Reviews";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main className="flex-grow">
      <Hero />
      <TrustBuilding />
      <Services />
      <Reviews />
      <Contact />
    </main>
  );
}
