import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import Hls from "hls.js";
import { fadeUp } from "./Hero";

export default function CTA() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsUrl = "https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(hlsUrl);
      hls.attachMedia(video);
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = hlsUrl;
    }
  }, []);

  return (
    <section className="relative px-8 md:px-28 py-32 md:py-44 border-t border-border/30 overflow-hidden bg-background flex items-center justify-center text-center">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 grayscale opacity-40"
      />
      
      <div className="absolute inset-0 bg-background/45 z-[1]" />

      <div className="relative z-10 max-w-3xl">
        <motion.div {...fadeUp(0.1)} className="flex justify-center mb-8">
          <div className="relative flex items-center justify-center w-10 h-10 border-2 border-foreground/60 rounded-full">
            <div className="w-5 h-5 border border-foreground/60 rounded-full" />
          </div>
        </motion.div>

        <motion.h2
          {...fadeUp(0.2)}
          className="text-5xl md:text-7xl font-medium tracking-tight mb-6"
        >
          Start Your <span className="font-serif italic font-normal">Journey</span>
        </motion.h2>

        <motion.p
          {...fadeUp(0.3)}
          className="text-muted-foreground text-lg mb-12 max-w-xl mx-auto"
        >
          Join a community of thinkers and creators. Get the depth you've been looking for.
        </motion.p>

        <motion.div {...fadeUp(0.4)} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a
            href="https://wa.me/5573988027104"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-foreground text-background font-bold rounded-lg px-8 py-3.5 w-full sm:w-auto inline-block"
          >
            Subscribe Now
          </motion.a>
          <motion.a
            href="https://wa.me/5573988027104"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="liquid-glass font-bold rounded-lg px-8 py-3.5 w-full sm:w-auto text-foreground inline-block"
          >
            Start Writing
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
