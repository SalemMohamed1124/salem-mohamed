"use client";

import { motion } from "framer-motion";
import {
  Code2,
  GitBranch,
  Terminal,
  Layers,
  Database,
  Globe,
  Cpu,
  Zap,
  Box,
  Package,
  Braces,
  Server,
  Shield,
  FileCode2,
  LayoutDashboard,
  Workflow,
} from "lucide-react";

const tools = [
  { icon: Code2, label: "JavaScript" },
  { icon: FileCode2, label: "TypeScript" },
  { icon: Globe, label: "React" },
  { icon: Layers, label: "Next.js" },
  { icon: Zap, label: "Redux" },
  { icon: Server, label: "Node.js" },
  { icon: Braces, label: "Express" },
  { icon: Database, label: "Supabase" },
  { icon: Shield, label: "Zod" },
  { icon: Cpu, label: "TanStack Query" },
  { icon: LayoutDashboard, label: "Shadcn/UI" },
  { icon: Box, label: "Tailwind" },
  { icon: Package, label: "npm" },
  { icon: GitBranch, label: "GitHub" },
  { icon: Terminal, label: "CSS" },
  { icon: Workflow, label: "HTML" },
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
              <Icon
                className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary"
                strokeWidth={1.6}
              />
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

export default function ToolsCarousel() {
  return (
    <section
      id="tools"
      className="relative border-y border-border bg-background py-24 md:py-32"
    >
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
            My go-to stack for building fast, scalable full-stack web
            applications.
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
