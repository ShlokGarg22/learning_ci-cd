"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface StatsCardProps {
  title: string;
  value: string;
  description: string;
  icon: ReactNode;
  delay?: number;
}

export default function StatsCard({ title, value, description, icon, delay = 0 }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="glass-panel rounded-2xl p-6 md:p-8 flex flex-col items-center text-center relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-125 transition-transform duration-500">
        {icon}
      </div>
      
      <div className="text-accent-gold mb-4 p-3 rounded-full bg-accent-gold/10">
        {icon}
      </div>
      
      <h3 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
        {value}
      </h3>
      
      <h4 className="text-lg font-medium text-accent-blue mb-2">
        {title}
      </h4>
      
      <p className="text-sm text-gray-400 font-light">
        {description}
      </p>
    </motion.div>
  );
}
