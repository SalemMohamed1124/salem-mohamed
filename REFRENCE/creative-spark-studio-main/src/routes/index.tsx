import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { ToolsCarousel } from "@/components/portfolio/ToolsCarousel";
import { About } from "@/components/portfolio/About";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "studio.atlas — Sharp design & development portfolio" },
      {
        name: "description",
        content:
          "Independent designer & developer crafting bold brands, websites and product interfaces with a sharp, modern edge.",
      },
      { property: "og:title", content: "studio.atlas — Sharp design portfolio" },
      {
        property: "og:description",
        content: "Bold brands, sharp websites and product interfaces.",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="relative">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Projects />
      <ToolsCarousel />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
