"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Marquee from "@/components/Marquee";
import Magnetic from "@/components/Magnetic";
import { ArrowRight, Trophy, Star, Shield } from "lucide-react";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Parallax for the hero image
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <main ref={containerRef} className="w-full relative bg-background overflow-hidden cursor-none">
      
      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
          <Image
            src="/messi-real.png"
            alt="Lionel Messi"
            fill
            className="object-contain object-center opacity-70"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </motion.div>

        <div className="relative z-10 w-full px-6 flex flex-col justify-between h-full py-12 md:py-24">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.33, 1, 0.68, 1] }}
            className="flex justify-between items-start"
          >
            <h2 className="text-xl md:text-3xl font-light text-white uppercase tracking-[0.2em] mix-blend-difference">
              The Goat
            </h2>
            <Magnetic>
              <button data-magnetic className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-md hover:bg-white hover:text-black transition-colors duration-500 group">
                <span className="text-sm font-semibold tracking-widest uppercase relative overflow-hidden flex flex-col h-5">
                  <span className="group-hover:-translate-y-full transition-transform duration-500 ease-in-out">Explore</span>
                  <span className="absolute top-full group-hover:-translate-y-full transition-transform duration-500 ease-in-out">Explore</span>
                </span>
              </button>
            </Magnetic>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
            className="text-[15vw] leading-[0.8] font-black uppercase text-white mix-blend-overlay flex flex-col items-center select-none"
          >
            <span>Lionel</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-white to-accent-gold ml-[10vw]">Messi</span>
          </motion.h1>
        </div>
      </section>

      {/* Marquee Banner */}
      <section className="relative z-20 -mt-8 py-10 bg-background rotate-[-2deg] scale-110 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        <Marquee text="8x Ballon d'Or • World Cup Winner • 4x Champions League • " />
      </section>

      {/* Stats / Interactive Section */}
      <section className="relative z-10 w-full py-32 px-6 md:px-12 lg:px-24 bg-background">
        <div className="max-w-7xl mx-auto flex flex-col gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          >
            <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-tight">
              Defying <br/><span className="text-accent-blue">Physics</span><br/>Since 2004.
            </h2>
            <div className="flex flex-col justify-end text-lg md:text-2xl font-light text-gray-400">
              <p className="max-w-md border-l border-accent-gold pl-6">
                A career defined by impossible moments, unrivaled vision, and a relentless pursuit of perfection on the pitch.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Vision", icon: <Star className="w-10 h-10 mb-6 text-accent-gold" />, desc: "Seeing passes others can't even dream of." },
              { title: "Agility", icon: <Shield className="w-10 h-10 mb-6 text-accent-blue" />, desc: "Gliding through defenses with effortless precision." },
              { title: "Legacy", icon: <Trophy className="w-10 h-10 mb-6 text-white" />, desc: "The most decorated player in football history." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                whileHover={{ y: -20, backgroundColor: "rgba(255,255,255,0.05)" }}
                className="p-8 md:p-12 border border-white/10 rounded-[2rem] bg-white/5 backdrop-blur-sm transition-all duration-500 cursor-none group"
                data-magnetic
              >
                {item.icon}
                <h3 className="text-3xl font-bold mb-4 uppercase tracking-wider">{item.title}</h3>
                <p className="text-gray-400 font-light">{item.desc}</p>
                <div className="mt-8 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent-gold group-hover:text-black transition-colors duration-300">
                  <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Parallax */}
      <section className="relative h-[50vh] w-full flex items-center justify-center overflow-hidden bg-black">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-center z-10"
        >
          <h2 className="text-[8vw] font-black uppercase tracking-tighter text-white">
            Forever <span className="text-accent-gold">10</span>
          </h2>
        </motion.div>
      </section>
    </main>
  );
}
