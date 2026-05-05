"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, Globe, Layers } from "lucide-react";

const lines = [
  "I'm Salem Mohamed — a Full Stack MERN developer based in Damietta, Egypt.",
  "I build end-to-end web applications with React, Next.js, Node.js, Express, and Supabase — with a strong focus on clean code, performance, and developer experience.",
  "I love turning complex problems into elegant, scalable solutions. When I'm not shipping features, I'm exploring new technologies and sharpening my TypeScript skills.",
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="about" ref={ref} className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-8">
        <motion.div style={{ y }} className="relative order-2 md:order-1 md:col-span-5">
          <div className="absolute -inset-2 -z-10 bg-gradient-to-br from-primary/30 to-secondary/30 blur-2xl" />
          <div className="relative overflow-hidden border border-border bg-card p-6 font-mono text-sm">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-secondary/70" />
              <span className="h-3 w-3 rounded-full bg-primary/70" />
              <span className="h-3 w-3 rounded-full bg-tertiary/70" />
              <span className="ml-2 font-mono text-xs text-muted-foreground">salem.config.ts</span>
            </div>
            <div className="space-y-1.5 text-xs leading-relaxed">
              <p className="text-muted-foreground">{"// Developer profile"}</p>
              <p>
                <span className="text-primary">const</span>{" "}
                <span className="text-tertiary">developer</span> = {"{"}
              </p>
              <p className="pl-4">
                <span className="text-secondary">name</span>:{" "}
                <span className="text-foreground/80">"Salem Mohamed"</span>,
              </p>
              <p className="pl-4">
                <span className="text-secondary">role</span>:{" "}
                <span className="text-foreground/80">"Full Stack MERN"</span>,
              </p>
              <p className="pl-4">
                <span className="text-secondary">location</span>:{" "}
                <span className="text-foreground/80">"Damietta, Egypt"</span>,
              </p>
              <p className="pl-4">
                <span className="text-secondary">stack</span>: [
              </p>
              <p className="pl-8">
                <span className="text-foreground/80">"React"</span>,{" "}
                <span className="text-foreground/80">"Next.js"</span>,
              </p>
              <p className="pl-8">
                <span className="text-foreground/80">"Node.js"</span>,{" "}
                <span className="text-foreground/80">"Express"</span>,
              </p>
              <p className="pl-8">
                <span className="text-foreground/80">"Supabase"</span>,{" "}
                <span className="text-foreground/80">"TypeScript"</span>,
              </p>
              <p className="pl-8">
                <span className="text-foreground/80">"TanStack Query"</span>
              </p>
              <p className="pl-4">],</p>
              <p className="pl-4">
                <span className="text-secondary">openToWork</span>:{" "}
                <span className="text-tertiary">true</span>,
              </p>
              <p>{"}"}</p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-border bg-background/80 px-4 py-3 font-mono text-xs uppercase tracking-widest backdrop-blur">
              <span className="text-primary">@SalemMohamed1124</span>
              <span className="text-muted-foreground">Damietta · Egypt</span>
            </div>
          </div>
        </motion.div>

        <div className="order-1 md:order-2 md:col-span-7">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">// about</p>
          <h2 className="font-display text-4xl font-bold leading-none md:text-6xl">
            Developer who <br />
            <span className="text-gradient">ships the details.</span>
          </h2>

          <div className="mt-8 space-y-5 text-lg text-muted-foreground">
            {lines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                {line}
              </motion.p>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
            {[
              { icon: Globe, k: "Frontend", v: "React / Next" },
              { icon: Database, k: "Backend", v: "Node / Express" },
              { icon: Layers, k: "Database", v: "Supabase / SQL" },
              { icon: Code2, k: "Language", v: "TS / JS" },
            ].map((s) => (
              <div key={s.k} className="bg-background p-4">
                <s.icon className="mb-2 h-4 w-4 text-primary" strokeWidth={1.6} />
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {s.k}
                </div>
                <div className="mt-1 font-display text-lg font-bold">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
