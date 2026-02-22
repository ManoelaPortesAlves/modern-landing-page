import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Projects } from "@/components/sections/Projects";
import { ParallaxSection } from "@/components/parallax/ParallaxSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>

        <Hero />

        <Features />

        <Projects />

        <ParallaxSection
          title="Modern Architecture"
          subtitle="Professional frontend architecture"
          imageUrl="/images/city-1.png"
        />

      </main>

      <Footer />

    </>
  );
}