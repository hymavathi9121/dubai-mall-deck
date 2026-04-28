import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Stats from "./components/Stats";
import Retail from "./components/Retail";
import Luxury from "./components/Luxury";
import Dining from "./components/Dining";
import Entertainment from "./components/Entertainment";
import Events from "./components/Events";
import CTA from "./components/CTA";
import SectionWrapper from "./components/SectionWrapper";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Navbar />

      <SectionWrapper>
        <Hero />
      </SectionWrapper>

      <SectionWrapper>
        <Stats />
      </SectionWrapper>

      <SectionWrapper>
        <Retail />
      </SectionWrapper>

      <SectionWrapper>
        <Luxury />
      </SectionWrapper>

      <SectionWrapper>
        <Dining />
      </SectionWrapper>

      <SectionWrapper>
        <Entertainment />
      </SectionWrapper>

      <SectionWrapper>
        <Events />
      </SectionWrapper>

      <SectionWrapper>
        <CTA />
      </SectionWrapper>
      <Footer/>
    </main>
  );
}