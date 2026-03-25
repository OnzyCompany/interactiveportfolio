import { motion } from "motion/react";
import { fadeUp } from "./Hero";

const features = [
  {
    title: "Curated Feed",
    description: "A distraction-free environment focused on the content that matters most to you.",
  },
  {
    title: "Writer Tools",
    description: "Powerful publishing tools designed for depth, clarity, and meaningful reach.",
  },
  {
    title: "Community",
    description: "Engage in thoughtful conversations with a community of like-minded thinkers.",
  },
  {
    title: "Distribution",
    description: "Seamless multi-channel delivery to ensure your voice is heard where it counts.",
  },
];

export default function Solution() {
  return (
    <section className="px-8 md:px-28 py-32 md:py-44 border-t border-border/30 bg-background">
      <motion.div {...fadeUp(0.1)} className="mb-16">
        <span className="text-xs tracking-[3px] uppercase text-muted-foreground block mb-4">
          SOLUTION
        </span>
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight">
          The platform for <span className="font-serif italic font-normal">meaningful</span> content
        </h2>
      </motion.div>

      <motion.div {...fadeUp(0.2)} className="mb-20">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full rounded-2xl aspect-[3/1] object-cover grayscale"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_125119_8e5ae31c-0021-4396-bc08-f7aebeb877a2.mp4"
            type="video/mp4"
          />
        </video>
      </motion.div>

      <div className="grid md:grid-cols-4 gap-8">
        {features.map((feature, i) => (
          <motion.div key={feature.title} {...fadeUp(0.3 + i * 0.1)}>
            <h3 className="font-semibold text-base mb-3">{feature.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
