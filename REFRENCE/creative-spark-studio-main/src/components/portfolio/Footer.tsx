export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 font-mono text-xs uppercase tracking-widest text-muted-foreground md:flex-row md:px-8">
        <p>© {new Date().getFullYear()} studio.atlas — All rights reserved</p>
        <p>Designed & built in Berlin</p>
      </div>
    </footer>
  );
}
