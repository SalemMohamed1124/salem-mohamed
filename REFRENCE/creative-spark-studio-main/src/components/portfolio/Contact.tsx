import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Github, Twitter, Instagram, Linkedin } from "lucide-react";

const socials = [
  { Icon: Twitter, href: "#", label: "Twitter" },
  { Icon: Instagram, href: "#", label: "Instagram" },
  { Icon: Github, href: "#", label: "GitHub" },
  { Icon: Linkedin, href: "#", label: "LinkedIn" },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative overflow-hidden border-t border-border py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40 mask-radial" />
      <div className="pointer-events-none absolute -left-20 top-10 h-80 w-80 rounded-full bg-primary/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-secondary/15 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
            // contact
          </p>
          <h2 className="font-display text-5xl font-bold leading-[0.95] md:text-8xl">
            Got a project?<br />
            <span className="text-gradient">Let's build it.</span>
          </h2>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-5">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 2500);
            }}
            className="border border-border bg-card p-6 md:col-span-3 md:p-8"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Name
                </span>
                <input
                  required
                  type="text"
                  placeholder="John Doe"
                  className="mt-2 w-full border-b border-border bg-transparent px-0 py-2.5 text-sm transition-colors focus:border-primary focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Email
                </span>
                <input
                  required
                  type="email"
                  placeholder="hi@example.com"
                  className="mt-2 w-full border-b border-border bg-transparent px-0 py-2.5 text-sm transition-colors focus:border-primary focus:outline-none"
                />
              </label>
            </div>
            <label className="mt-6 block">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Project brief
              </span>
              <textarea
                required
                rows={4}
                placeholder="Tell me what you're working on..."
                className="mt-2 w-full resize-none border-b border-border bg-transparent px-0 py-2.5 text-sm transition-colors focus:border-primary focus:outline-none"
              />
            </label>

            <motion.button
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-primary px-6 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground transition-shadow hover:shadow-glow"
            >
              {sent ? "Message sent ✓" : "Send message"}
              <ArrowUpRight className="h-4 w-4" />
            </motion.button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 md:col-span-2"
          >
            <div className="border border-border bg-card p-6">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Email
              </p>
              <a
                href="mailto:hi@studioatlas.com"
                className="mt-2 block break-all font-display text-lg font-bold hover:text-primary"
              >
                hi@studioatlas.com
              </a>
            </div>
            <div className="border border-border bg-card p-6">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Based in
              </p>
              <p className="mt-2 font-display text-lg font-bold">Berlin · DE</p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                Working worldwide
              </p>
            </div>
            <div>
              <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Elsewhere
              </p>
              <ul className="flex gap-2">
                {socials.map(({ Icon, href, label }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      className="inline-flex h-11 w-11 items-center justify-center border border-border bg-card transition-colors hover:border-primary hover:text-primary"
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
