export default function Footer() {
  return (
    <footer className="px-8 md:px-28 py-12 bg-background flex flex-col md:flex-row items-center justify-between gap-6 border-t border-border/10">
      <p className="text-muted-foreground text-sm">
        © 2026 Mindloop. All rights reserved.
      </p>
      
      <div className="flex items-center gap-8">
        {["Privacy", "Terms", "Contact"].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-muted-foreground text-sm hover:text-foreground transition-colors"
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
}
