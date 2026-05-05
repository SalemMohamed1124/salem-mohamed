import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import portrait from "@/assets/about-portrait.jpg";

const lines = [
  "I'm Atlas — a designer & engineer based in Berlin.",
  "For the past 7 years I've helped startups, studios and indie founders ship products that look sharp and feel right.",
  "I obsess over typography, motion and the tiny details that turn good interfaces into great ones. Off the clock, you'll find me at the climbing gym or chasing analog film.",
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="about" ref={ref} className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-8">
        <motion.div style={{ y }} className="relative order-2 md:order-1 md:col-span-5">
          <div className="absolute -inset-2 -z-10 bg-gradient-to-br from-primary/30 to-secondary/30 blur-2xl" />
          <div className="relative overflow-hidden border border-border bg-card">
            <img
              src={portrait}
              alt="Portrait of Atlas, designer"
              loading="lazy"
              width={800}
              height={960}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-border bg-background/80 px-4 py-3 font-mono text-xs uppercase tracking-widest backdrop-blur">
              <span className="text-primary">@atlas</span>
              <span className="text-muted-foreground">Berlin · DE</span>
            </div>
          </div>
        </motion.div>

        <div className="order-1 md:order-2 md:col-span-7">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
            // about
          </p>
          <h2 className="font-display text-4xl font-bold leading-none md:text-6xl">
            Designer who <br />
            <span className="text-gradient">codes the details.</span>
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
              { k: "Brand", v: "Identity" },
              { k: "Product", v: "UI / UX" },
              { k: "Web", v: "Dev" },
              { k: "Motion", v: "Direction" },
            ].map((s) => (
              <div key={s.k} className="bg-background p-4">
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
