"use client";

import React from "react";
import { GlowButton } from "../ui/GlowButton";
import { Send, Calendar } from "lucide-react";

export const CtaFinal = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-blue/5 to-brand-dark -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-blue/10 blur-[120px] rounded-full -z-10" />

      <div className="max-w-4xl mx-auto glass-dark border border-white/10 rounded-[3rem] p-8 md:p-16 text-center relative overflow-hidden">
        {/* Sparkles or subtle glow */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-blue to-transparent opacity-50" />
        
        <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
          ¿Listo para escalar <br /> 
          <span className="text-gradient">tu próximo gran sistema?</span>
        </h2>
        
        <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
          Estamos buscando socios estratégicos para construir productos tecnológicos que definan industrias. Hablemos hoy.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <GlowButton icon={Calendar} className="px-10">
            Agendar Reunión
          </GlowButton>
          <GlowButton 
            variant="glass" 
            icon={Send} 
            className="px-10"
            onClick={() => window.open("https://wa.me/5491123968119", "_blank")}
          >
            Enviar Mensaje
          </GlowButton>
        </div>

        <p className="mt-8 text-zinc-500 text-xs flex items-center justify-center gap-4">
          <span>✓ Sin compromiso</span>
          <span>✓ Consultoría gratuita</span>
          <span>✓ Diseño premium</span>
        </p>
      </div>
    </section>
  );
};
