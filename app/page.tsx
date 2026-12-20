import HomePage from "@/components/HomePage";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import Experience from "@/components/Experience";
import Toolkit from "@/components/Toolkit";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";
import { metaBuilder } from "@/helpers/metabuilders";

export async function generateMetadata() {
  return metaBuilder({
    title: "Victor Higoy Jr",
    description: "Frontend Developer based in the Philippines",
  });
}

export default function Home() {
  return (
    <>
      <main>
        <HomePage />
        <Projects />
        <About />
        <Expertise />
        <Experience />
        <Toolkit />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  );
}
