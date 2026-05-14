"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "../ui/SectionTitle";
import { BarChart3, LayoutDashboard, Zap } from "lucide-react";

export const InteractiveDemos = () => {
  const [activeTab, setActiveTab] = useState("analytics");

  const tabs = [
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "pos", label: "Punto de Venta", icon: LayoutDashboard },
    { id: "automation", label: "Automatización", icon: Zap },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "analytics":
        return (
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <div className="h-6 w-32 bg-white/10 rounded" />
              <div className="h-8 w-24 bg-brand-blue/20 rounded-md border border-brand-blue/30" />
            </div>
            <div className="grid grid-cols-3 gap-4">
               {[1,2,3].map(i => (
                 <div key={i} className="h-20 glass rounded-lg p-3 flex flex-col gap-2">
                    <div className="h-2 w-1/2 bg-white/5 rounded" />
                    <div className="h-4 w-3/4 bg-brand-blue/40 rounded" />
                 </div>
               ))}
            </div>
            <div className="flex-1 h-48 glass rounded-xl flex items-end p-4 gap-2">
               {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                 <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  className="flex-1 bg-brand-blue/30 rounded-t-sm" 
                 />
               ))}
            </div>
          </div>
        );
      case "pos":
        return (
          <div className="grid grid-cols-4 gap-4 h-full">
            {[1,2,3,4,5,6,7,8].map(i => (
              <div key={i} className="aspect-square glass rounded-xl flex items-center justify-center border-white/5 hover:border-brand-blue/50 transition-colors cursor-pointer">
                <span className="text-white font-bold text-lg">{i}</span>
              </div>
            ))}
          </div>
        );
      case "automation":
        return (
          <div className="flex flex-col gap-8 items-center justify-center h-full">
            <div className="w-16 h-16 rounded-full bg-brand-blue/20 border border-brand-blue flex items-center justify-center">
              <Zap className="text-brand-blue" />
            </div>
            <div className="flex gap-4 items-center">
              <div className="w-32 h-12 glass rounded-lg border-brand-blue/30" />
              <div className="w-8 h-px bg-brand-blue/30" />
              <div className="w-32 h-12 glass rounded-lg border-brand-blue/30" />
            </div>
            <div className="text-center text-zinc-500 text-sm italic">
              Procesando flujo de mensajes...
            </div>
          </div>
        );
    }
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          tag="Tecnología"
          title="Experiencia Interactiva"
          subtitle="Explora la fluidez y el detalle de las interfaces que construimos."
        />

        <div className="flex flex-col items-center gap-8">
          {/* Tabs */}
          <div className="flex p-1 bg-white/5 rounded-full border border-white/10 backdrop-blur-sm">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeTab === tab.id ? "text-white" : "text-zinc-500 hover:text-white"
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-brand-blue rounded-full shadow-[0_0_15px_rgba(0,102,255,0.5)]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <tab.icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Demo Window */}
          <div className="w-full max-w-4xl aspect-[16/10] glass-dark rounded-3xl border border-white/20 p-1 overflow-hidden shadow-2xl backdrop-blur-sm">
            <div className="h-full w-full bg-brand-dark/20 rounded-[inherit] overflow-hidden flex flex-col">
              {/* Header */}
              <div className="h-10 border-b border-white/5 flex items-center px-4 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                </div>
              </div>
              
              {/* Content */}
              <div className="flex-1 p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="h-full"
                  >
                    {renderContent()}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
