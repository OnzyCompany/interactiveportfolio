import { Instagram, Linkedin, Twitter } from "lucide-react";
import { motion } from "motion/react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-28 py-4 bg-transparent">
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center w-7 h-7 border-2 border-foreground/60 rounded-full">
          <div className="w-3 h-3 border border-foreground/60 rounded-full" />
        </div>
        <span className="text-lg font-bold tracking-tight">Mindloop</span>
      </div>

      <div className="hidden md:flex items-center gap-6">
        {["Home", "How It Works", "Philosophy", "Use Cases"].map((link, i, arr) => (
          <div key={link} className="flex items-center gap-6">
            <a
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link}
            </a>
            {i < arr.length - 1 && <span className="text-muted-foreground/30 text-xs">•</span>}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3">
        {[Instagram, Linkedin, Twitter].map((Icon, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="liquid-glass flex items-center justify-center w-10 h-10 rounded-full text-foreground/80 hover:text-foreground transition-colors"
          >
            <Icon size={18} />
          </motion.button>
        ))}
      </div>
    </nav>
  );
}
