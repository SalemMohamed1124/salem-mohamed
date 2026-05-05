"use client";

import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useCallback } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import ShapeGrid from "./ShapeGrid";
import GradientText from "@/components/GradientText";
import Shuffle from "@/components/Shuffle";
import Link from "next/link";

/* ─── Click particle types ────────────────────────────────── */
interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  color: string;
}

const PARTICLE_COLORS = [
  "oklch(0.78 0.15 200)", // primary (cyan)
  "oklch(0.65 0.27 0)",   // secondary (magenta)
  "oklch(0.88 0.2 130)",  // tertiary (lime)
];

let particleId = 0;

/* ─── Single burst particle ───────────────────────────────── */
function BurstParticle({ x, y, angle, color, onDone }: Particle & { onDone: () => void }) {
  const dist = 60 + Math.random() * 80;
  const tx = Math.cos(angle) * dist;
  const ty = Math.sin(angle) * dist;
  const size = 4 + Math.random() * 5;

  return (
    <motion.span
      className="pointer-events-none absolute rounded-full"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        background: color,
        translateX: "-50%",
        translateY: "-50%",
      }}
      initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      animate={{ opacity: 0, scale: 0.3, x: tx, y: ty }}
      transition={{ duration: 0.7 + Math.random() * 0.3, ease: "easeOut" }}
      onAnimationComplete={onDone}
    />
  );
}

/* ─── Hero component ──────────────────────────────────────── */
export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [particles, setParticles] = useState<Particle[]>([]);

  /* Scroll parallax */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  /* Spawn particles on click */
  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const count = 10 + Math.floor(Math.random() * 6);

    const newParticles: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: ++particleId,
      x,
      y,
      angle: (i / count) * Math.PI * 2 + Math.random() * 0.5,
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
    }));

    setParticles((prev) => [...prev, ...newParticles]);
  }, []);

  const removeParticle = useCallback((id: number) => {
    setParticles((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      onClick={handleClick}
      className="relative flex min-h-[92vh] cursor-crosshair items-center overflow-hidden pt-28 md:min-h-screen"
    >
      {/* Interactive Shape Grid Background */}
      <div className="pointer-events-none absolute inset-0 opacity-60 mask-radial">
        <ShapeGrid
          speed={0.5}
          squareSize={40}
          direction="diagonal"
          borderColor="#2F293A"
          hoverFillColor="#222"
          shape="square"
          hoverTrailAmount={0}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-glow" />

      {/* ── Ambient blobs (parallax + magnet effect) ────────── */}
      <motion.div
        style={{ y: parallaxY }}
        className="pointer-events-none absolute right-[-12%] top-1/4 h-[520px] w-[520px] rounded-full bg-primary/20 blur-[120px] animate-pulse-glow"
      />
      <motion.div
        style={{ y: parallaxY }}
        className="pointer-events-none absolute -left-32 bottom-10 h-[420px] w-[420px] rounded-full bg-secondary/20 blur-[120px] animate-pulse-glow"
      />

      {/* ── Click burst particles ────────────────────────────── */}
      {particles.map((p) => (
        <BurstParticle key={p.id} {...p} onDone={() => removeParticle(p.id)} />
      ))}

      {/* ── Content ─────────────────────────────────────────── */}
      <motion.div
        style={{ opacity: fadeOut }}
        className="relative z-20 mx-auto w-full max-w-7xl px-5 md:px-8"
      >
        {/* Badge */}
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
          Open to Work · 2026
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          
          className="flex flex-col mt-7 font-display text-[3rem] font-bold leading-[0.95] sm:text-7xl md:text-[8rem]"
        >

<span>PLAN.</span>
      <div className="flex items-center gap-2">
            <span>CODE.</span>
          <GradientText
          colors={["#00d3dd","#ff0088","#00ff00"]}
          animationSpeed={8}
          showBorder={false}
          direction="diagonal"
          className="custom-class p-0 m-0">
          SHIP.
          </GradientText>
      </div>
        </motion.h1>

           {/* Sub-copy + CTA row */}
        <div className="mt-10 grid gap-10 md:grid-cols-2 md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-md text-lg text-muted-foreground md:text-xl"
          >
            I&apos;m <span className="text-foreground">Salem Mohamed</span> — a Full Stack MERN
            developer building fast, scalable web apps with modern tooling and a sharp eye for clean
            architecture.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-row flex-wrap items-center gap-3 md:justify-end"
          >
            <Link
              href="#work"
              className="group inline-flex items-center gap-2 bg-primary px-6 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground transition-transform hover:translate-x-1"
              onClick={(e) => e.stopPropagation()}
            >
              View work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 border border-border bg-card/60 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.2em] backdrop-blur transition-colors hover:border-primary hover:text-primary"
              onClick={(e) => e.stopPropagation()}
            >
              Get in touch
            </Link>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-20 grid grid-cols-3 gap-4  p-1 md:max-w-2xl"
        >
          {[
            { k: "3+", v: "Years" },
            { k: "2+", v: "Projects" },
            { k: "1", v: "Universities" },
          ].map((s) => (
            <div key={s.v} className="bg-black/20 p-1 flex flex-row items-center gap-2">
              <div className="font-display text-3xl font-bold md:text-4xl">{s.k}</div>
              <div className="mt-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {s.v}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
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
