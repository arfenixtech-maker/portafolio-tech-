"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlowButton } from "../ui/GlowButton";
import { ChevronRight, Play } from "lucide-react";

export const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-transparent">
      {/* Background Glows - Subtly highlight the center logo area */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-[140px] animate-pulse-glow -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 border border-white/20 text-white text-xs font-medium mb-8 backdrop-blur-md shadow-2xl"
        >
          <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
          Sistemas de alta gama desde Buenos Aires
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-8xl font-display font-bold tracking-tight text-white mb-6 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
        >
          Software inteligente para <br />
          <span className="text-gradient drop-shadow-none">negocios modernos.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-white font-medium mb-10 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
        >
          Desarrollamos sistemas web, SaaS y automatizaciones para empresas reales. 
          De la idea a la producción con diseño premium y arquitectura escalable.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <GlowButton icon={ChevronRight} className="px-8 shadow-2xl">
            Ver Demos
          </GlowButton>
          <GlowButton variant="glass" icon={Play} className="px-8 shadow-2xl">
            Cómo trabajamos
          </GlowButton>
        </motion.div>

        {/* Hero Mockup Area - Made more transparent to see the background through it */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 relative w-full max-w-5xl aspect-video rounded-2xl border border-white/20 glass-dark shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden group backdrop-blur-sm"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />
          
          {/* Simulated Dashboard UI */}
          <div className="p-8 h-full flex flex-col gap-6 opacity-80 group-hover:opacity-100 transition-all duration-700">
            <div className="flex gap-4">
              <div className="h-4 w-32 bg-white/20 rounded" />
              <div className="h-4 w-24 bg-white/20 rounded" />
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div className="h-32 bg-white/10 rounded-xl border border-white/10" />
              <div className="h-32 bg-white/10 rounded-xl border border-white/10" />
              <div className="h-32 bg-white/10 rounded-xl border border-white/10" />
            </div>
            <div className="flex-1 bg-white/10 rounded-xl border border-white/10 p-6">
               <div className="w-full h-full bg-gradient-to-r from-brand-blue/30 to-transparent rounded opacity-30" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
