"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Marquee({ text }: { text: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <div ref={containerRef} className="overflow-hidden whitespace-nowrap bg-accent-gold text-black py-4 w-full flex">
      <motion.div style={{ x }} className="flex text-4xl md:text-6xl font-black uppercase tracking-tighter">
        <span className="pr-12">{text}</span>
        <span className="pr-12">{text}</span>
        <span className="pr-12">{text}</span>
        <span className="pr-12">{text}</span>
      </motion.div>
    </div>
  );
}
