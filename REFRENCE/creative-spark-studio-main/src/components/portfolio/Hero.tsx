import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-28 md:min-h-screen"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60 mask-radial" />
      <div className="pointer-events-none absolute inset-0 bg-glow" />

      <motion.div
        style={{ y }}
        className="pointer-events-none absolute right-[-12%] top-1/4 h-[520px] w-[520px] rounded-full bg-primary/20 blur-[120px] animate-pulse-glow"
      />
      <motion.div
        style={{ y }}
        className="pointer-events-none absolute -left-32 bottom-10 h-[420px] w-[420px] rounded-full bg-secondary/20 blur-[120px] animate-pulse-glow"
      />

      <motion.div style={{ opacity }} className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 border border-border bg-card/60 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.2em] backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tertiary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-tertiary" />
          </span>
          Available · Q1 / 2026
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-7 font-display text-[3rem] font-bold leading-[0.95] sm:text-7xl md:text-[8rem]"
        >
          DESIGN.<br />
          BUILD. <span className="text-gradient">SHIP.</span>
        </motion.h1>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-md text-lg text-muted-foreground md:text-xl"
          >
            I'm <span className="text-foreground">Atlas</span> — an independent
            product designer & engineer crafting sharp, considered digital
            experiences for ambitious teams.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap items-center gap-3 md:justify-end"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 bg-primary px-6 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground transition-transform hover:translate-x-1"
            >
              View work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-border bg-card/60 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.2em] backdrop-blur transition-colors hover:border-primary hover:text-primary"
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-20 grid grid-cols-3 gap-4 border-t border-border pt-6 md:max-w-2xl"
        >
          {[
            { k: "07+", v: "Years" },
            { k: "60", v: "Projects" },
            { k: "11", v: "Awards" },
          ].map((s) => (
            <div key={s.v}>
              <div className="font-display text-3xl font-bold md:text-4xl">{s.k}</div>
              <div className="mt-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {s.v}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-6 right-5 hidden md:right-8 md:block"
        >
          <div className="flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Scroll
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
              <ArrowDown className="h-4 w-4" />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
