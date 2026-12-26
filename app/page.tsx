import Hero from "./components/Hero";
import TechConstellation from "./components/TechConstellation";
import SolutionsGrid from "./components/SolutionsGrid";
import BlogSection from "./components/BlogSection";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main className="relative min-h-screen selection:bg-[var(--accent)] selection:text-white">
      <div className="relative z-10">
        <Hero />
        <TechConstellation />
        <SolutionsGrid />
        <BlogSection />
        <FAQ />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
