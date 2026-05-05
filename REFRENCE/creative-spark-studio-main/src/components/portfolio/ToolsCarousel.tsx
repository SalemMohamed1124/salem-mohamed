import { motion } from "framer-motion";
import {
  Figma, Code2, Palette, Layers, Box, Github, Terminal, Rocket,
  Sparkles, Zap, Cpu, Wand2, Pen, Camera, Boxes, Cog,
} from "lucide-react";

const tools = [
  { icon: Figma, label: "Figma" },
  { icon: Code2, label: "TypeScript" },
  { icon: Palette, label: "Design Systems" },
  { icon: Layers, label: "Framer" },
  { icon: Box, label: "Blender" },
  { icon: Github, label: "GitHub" },
  { icon: Terminal, label: "CLI" },
  { icon: Rocket, label: "Vercel" },
  { icon: Sparkles, label: "After Effects" },
  { icon: Zap, label: "Webflow" },
  { icon: Cpu, label: "Three.js" },
  { icon: Wand2, label: "GSAP" },
  { icon: Pen, label: "Illustrator" },
  { icon: Camera, label: "Photoshop" },
  { icon: Boxes, label: "Spline" },
  { icon: Cog, label: "Notion" },
];

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = [...tools, ...tools];
  return (
    <div className="flex overflow-hidden">
      <div
        className={`flex shrink-0 gap-4 pr-4 ${reverse ? "animate-marquee-reverse" : "animate-marquee"} pause-on-hover`}
      >
        {items.map((t, i) => {
          const Icon = t.icon;
          return (
            <div
              key={i}
              className="group flex shrink-0 items-center gap-3 rounded-md border border-border bg-card px-5 py-4 transition-colors hover:border-primary/60"
            >
              <Icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" strokeWidth={1.6} />
              <span className="font-mono text-sm uppercase tracking-wider text-foreground/80">
                {t.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ToolsCarousel() {
  return (
    <section id="tools" className="relative border-y border-border py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40 mask-radial" />

      <div className="relative mx-auto mb-12 max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
              // toolkit
            </p>
            <h2 className="font-display text-4xl font-bold leading-none md:text-6xl">
              Built with the
              <br />
              <span className="text-gradient">sharpest tools.</span>
            </h2>
          </div>
          <p className="max-w-sm font-mono text-sm text-muted-foreground">
            A curated stack I reach for daily — from concept sketches to
            shipped pixels.
          </p>
        </motion.div>
      </div>

      <div className="relative space-y-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background to-transparent" />
        <Row />
        <Row reverse />
      </div>
    </section>
  );
}
