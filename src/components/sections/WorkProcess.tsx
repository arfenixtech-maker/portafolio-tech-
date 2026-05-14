"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "../ui/SectionTitle";

export const WorkProcess = () => {
  const steps = [
    {
      number: "01",
      title: "Briefing & Estrategia",
      description: "Entendemos tus objetivos de negocio y definimos el stack tecnológico óptimo."
    },
    {
      number: "02",
      title: "Diseño UX/UI Premium",
      description: "Creamos interfaces cinematográficas que transmiten autoridad y convierten."
    },
    {
      number: "03",
      title: "Desarrollo MVP",
      description: "Construimos el núcleo del sistema con tecnologías de última generación."
    },
    {
      number: "04",
      title: "Deploy & Escalamiento",
      description: "Lanzamos a producción y optimizamos para miles de usuarios concurrentes."
    },
    {
      number: "05",
      title: "Soporte Continuo",
      description: "Acompañamos el crecimiento de tu sistema con mantenimiento proactivo."
    }
  ];

  return (
    <section id="proceso" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <SectionTitle
          tag="Metodología"
          title="El Camino al Éxito"
          subtitle="Un proceso refinado para garantizar la entrega de software de alto impacto."
        />

        <div className="relative flex flex-col gap-12 mt-20">
          {/* Vertical Line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-brand-blue/50 via-brand-blue/20 to-transparent md:left-1/2" />

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative flex items-center gap-8 md:gap-0 ${
                index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-brand-dark border-2 border-brand-blue flex items-center justify-center z-10 shadow-[0_0_15px_rgba(0,102,255,0.3)]">
                <span className="text-white text-xs font-bold">{step.number}</span>
              </div>

              {/* Content Card */}
              <div className={`flex-1 md:w-1/2 ${
                index % 2 === 0 ? "md:pr-16" : "md:pl-16"
              } pl-12`}>
                <div className="glass-dark p-6 rounded-2xl border border-white/5 hover:border-brand-blue/20 transition-all">
                  <h4 className="text-xl font-display font-bold text-white mb-2">{step.title}</h4>
                  <p className="text-zinc-400 text-sm">{step.description}</p>
                </div>
              </div>

              {/* Spacer for MD */}
              <div className="hidden md:block md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
