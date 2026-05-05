import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";

const projects = [
  { img: p1, title: "Helix Identity", tag: "Branding · Identity", year: "2025", num: "01" },
  { img: p2, title: "Orbit Mobile", tag: "Product · iOS", year: "2025", num: "02" },
  { img: p3, title: "Volt Editorial", tag: "Art Direction", year: "2024", num: "03" },
  { img: p4, title: "Nimbus Web", tag: "Web · SaaS", year: "2024", num: "04" },
];

export function Projects() {
  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col items-start justify-between gap-4 border-b border-border pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
              // selected_work
            </p>
            <h2 className="font-display text-4xl font-bold leading-none md:text-6xl">
              Recent <span className="text-gradient">projects</span>
            </h2>
          </div>
          <p className="max-w-sm font-mono text-sm text-muted-foreground">
            A handful of things I've shipped lately with kind humans and
            ambitious teams.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href="#"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
              className="group relative block bg-background p-6 transition-colors hover:bg-card md:p-8"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={800}
                  height={640}
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-0" />
                <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center bg-primary text-primary-foreground opacity-0 transition-all duration-300 -translate-y-1 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
                <div className="absolute left-4 top-4 font-mono text-xs uppercase tracking-widest text-foreground/90">
                  / {p.num}
                </div>
              </div>
              <div className="mt-5 flex items-end justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold md:text-3xl">{p.title}</h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {p.tag}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted-foreground">{p.year}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
