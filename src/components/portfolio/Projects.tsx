"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

/* Inline SVG GitHub icon */
const GithubIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

interface Project {
  title: string;
  description: string;
  tag: string;
  year: string;
  num: string;
  github: string;
  live?: string;
  note?: string;
  tech: string[];
}

const projects: Project[] = [
  {
    num: "01",
    title: "The Wild Oasis",
    tag: "Full Stack · Hotel Management",
    year: "2024",
    description:
      "A full-featured hotel management dashboard for hotel staff to manage bookings, cabins, users, and settings. Features dark mode, interactive charts, and Supabase auth.",
    tech: ["React", "Supabase", "React Query", "Recharts", "React Hook Form"],
    github: "https://github.com/SalemMohamed1124/The-Wild-Oasis",
    live:"https://github.com/SalemMohamed1124/The-Wild-Oasis/deployments/Production%20–%20the-wild-oasis"
  },
  {
    num: "02",
    title: "Vault Scan",
    tag: "Frontend · AI Security Scanner",
    year: "2025",
    description:
      "AI-powered vulnerability scanner dashboard — graduation project at Damietta University. Built the full Next.js frontend with real-time scan progress, role-based access control, and interactive data visualization.",
    tech: ["Next.js", "TypeScript", "Shadcn/UI", "TanStack Query", "Tailwind"],
    github: "https://github.com/SalemMohamed1124/Vault-Scan",
    live: "https://vault-scan.vercel.app",
    note: "Frontend only",
  },
];

/* Stagger animation variants */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const charVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

const tagVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export default function Projects() {
  return (
    <section id="work" className="relative py-24 md:py-32 bg-background">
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
            A selection of things I&apos;ve built — from dashboards to full-stack apps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" as const }}
              className="group relative block bg-background p-6 transition-colors hover:bg-card md:p-8"
            >
              {/* Header */}
              <div className="mb-5 flex items-start justify-between">
                <div>
                  <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.12 + 0.1 }}
                    className="font-mono text-xs uppercase tracking-widest text-muted-foreground"
                  >
                    / {p.num}
                  </motion.div>

                  {/* Animated title — each character staggers in */}
                  <motion.h3
                    className="mt-2 font-display text-2xl font-bold md:text-3xl"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                  >
                    {p.title.split("").map((char, ci) => (
                      <motion.span key={ci} variants={charVariants} className="inline-block">
                        {char === " " ? "\u00A0" : char}
                      </motion.span>
                    ))}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.12 + 0.25 }}
                    className="mt-1 font-mono text-xs uppercase tracking-widest text-muted-foreground"
                  >
                    {p.tag}
                    {p.note && (
                      <span className="ml-2 rounded bg-primary/15 px-1.5 py-0.5 text-primary">
                        {p.note}
                      </span>
                    )}
                  </motion.p>
                </div>
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.12 + 0.15 }}
                  className="font-mono text-xs text-muted-foreground"
                >
                  {p.year}
                </motion.span>
              </div>

              {/* Description — fade + slide */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 + 0.2 }}
                className="mb-5 text-sm text-muted-foreground leading-relaxed"
              >
                {p.description}
              </motion.p>

              {/* Tech tags — stagger in */}
              <motion.div
                className="mb-6 flex flex-wrap gap-2"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
              >
                {p.tech.map((t) => (
                  <motion.span
                    key={t}
                    variants={tagVariants}
                    className="border border-border bg-card px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                  >
                    {t}
                  </motion.span>
                ))}
              </motion.div>

              {/* Links — slide up */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.12 + 0.35 }}
                className="flex items-center gap-3"
              >
                <Link
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.title} GitHub`}
                  className="inline-flex items-center gap-1.5 border border-border bg-card px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors hover:border-primary hover:text-primary"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </Link>
                {p.live && (
                  <Link
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-primary px-4 py-2 font-mono text-xs uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Live
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
