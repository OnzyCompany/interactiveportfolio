import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

interface WordProps {
  children: string;
  progress: any;
  range: [number, number];
  isHighlight?: boolean;
}

function Word({ children, progress, range, isHighlight }: any) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.25em] ${isHighlight ? "text-foreground" : "text-hero-subtitle"}`}
    >
      {children}
    </motion.span>
  );
}

export default function Mission() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const text1 = "We're building a space where curiosity meets clarity — where readers find depth, writers find reach, and every newsletter becomes a conversation worth having.";
  const text2 = "A platform where content, community, and insight flow together — with less noise, less friction, and more meaning for everyone involved.";

  const words1 = text1.split(" ");
  const words2 = text2.split(" ");

  const highlights = ["curiosity", "meets", "clarity"];

  return (
    <section ref={containerRef} className="px-8 md:px-28 pt-0 pb-32 md:pb-44 bg-background">
      <div className="flex justify-center mb-32">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full max-w-[800px] aspect-square object-cover grayscale"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      <div className="max-w-5xl mx-auto">
        <p className="text-2xl md:text-4xl lg:text-5xl font-medium tracking-[-1px] leading-tight">
          {words1.map((word, i) => {
            const start = i / (words1.length + words2.length);
            const end = (i + 1) / (words1.length + words2.length);
            const cleanWord = word.replace(/[—,.]/g, "");
            return (
              <Word
                key={i}
                progress={scrollYProgress}
                range={[start, end]}
                isHighlight={highlights.includes(cleanWord)}
              >
                {word}
              </Word>
            );
          })}
        </p>

        <p className="text-xl md:text-2xl lg:text-3xl font-medium mt-10 leading-relaxed">
          {words2.map((word, i) => {
            const offset = words1.length;
            const start = (i + offset) / (words1.length + words2.length);
            const end = (i + offset + 1) / (words1.length + words2.length);
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </Word>
            );
          })}
        </p>
      </div>
    </section>
  );
}
