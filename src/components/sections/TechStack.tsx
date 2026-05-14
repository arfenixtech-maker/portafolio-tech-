import React from "react";
import { SectionTitle } from "../ui/SectionTitle";

export const TechStack = () => {
  const techs = [
    { name: "Next.js", color: "hover:text-white" },
    { name: "React", color: "hover:text-blue-400" },
    { name: "Tailwind CSS", color: "hover:text-cyan-400" },
    { name: "TypeScript", color: "hover:text-blue-600" },
    { name: "Node.js", color: "hover:text-green-500" },
    { name: "PostgreSQL", color: "hover:text-indigo-400" },
    { name: "Supabase", color: "hover:text-emerald-500" },
    { name: "Firebase", color: "hover:text-yellow-500" },
    { name: "Framer Motion", color: "hover:text-pink-500" },
    { name: "Vercel", color: "hover:text-white" },
  ];

  return (
    <section className="py-24 px-6 border-y border-white/5 bg-brand-dark/10 backdrop-blur-[2px]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-md">
            <SectionTitle
              align="left"
              title="Stack de Vanguardia"
              subtitle="Utilizamos las herramientas más potentes y modernas para garantizar que tu producto sea rápido, seguro y escalable."
            />
          </div>

          <div className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-6 max-w-2xl">
            {techs.map((tech) => (
              <span
                key={tech.name}
                className={`text-2xl md:text-3xl font-display font-bold text-zinc-700 transition-all duration-500 cursor-default ${tech.color}`}
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
