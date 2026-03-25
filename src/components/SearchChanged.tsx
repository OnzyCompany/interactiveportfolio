import { motion } from "motion/react";
import { fadeUp } from "./Hero";

const platforms = [
  {
    name: "ChatGPT",
    icon: "https://picsum.photos/seed/chatgpt/200/200", // Fallback for local asset
    description: "The pioneer of conversational AI, changing how we interact with information.",
  },
  {
    name: "Perplexity",
    icon: "https://picsum.photos/seed/perplexity/200/200", // Fallback for local asset
    description: "A new way to search that provides direct answers with cited sources.",
  },
  {
    name: "Google AI",
    icon: "https://picsum.photos/seed/google/200/200", // Fallback for local asset
    description: "The search giant's evolution into generative experiences and deep learning.",
  },
];

export default function SearchChanged() {
  return (
    <section className="px-8 md:px-28 pt-52 md:pt-64 pb-6 md:pb-9 bg-background text-center">
      <motion.h2
        {...fadeUp(0.1)}
        className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] leading-[0.95] mb-8"
      >
        Search has <span className="font-serif italic font-normal">changed.</span> Have you?
      </motion.h2>

      <motion.p
        {...fadeUp(0.2)}
        className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-24"
      >
        The era of static links is over. We are moving towards a world where depth and context matter more than ever.
      </motion.p>

      <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-20">
        {platforms.map((platform, i) => (
          <motion.div
            key={platform.name}
            {...fadeUp(0.3 + i * 0.1)}
            className="flex flex-col items-center"
          >
            <div className="w-48 h-48 mb-6 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500">
              <img
                src={platform.icon}
                alt={platform.name}
                className="max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className="font-semibold text-base mb-2">{platform.name}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-[240px]">
              {platform.description}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.p
        {...fadeUp(0.6)}
        className="text-muted-foreground text-sm"
      >
        If you don't answer the questions, someone else will.
      </motion.p>
    </section>
  );
}
