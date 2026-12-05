import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import { MouseTrail } from "@/components/MouseTrail";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

export default function Home() {
  return (
    <main>
      <MouseTrail />
      <ScrollToTopButton />
      <Hero />
      <About />
      <Projects />
      <Footer />
    </main>
  );
}
