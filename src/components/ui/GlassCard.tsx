"use client";

import React from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const GlassCard = ({
  children,
  className = "",
  delay = 0,
}: GlassCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className={`glass-dark rounded-2xl p-6 relative overflow-hidden group hover:border-brand-blue/30 transition-all duration-500 ${className}`}
    >
      {/* Background Glow Effect on Hover */}
      <div className="absolute -inset-px bg-gradient-to-r from-brand-blue/0 via-brand-blue/10 to-brand-blue/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
      
      {children}
    </motion.div>
  );
};
