"use client";

import React from "react";
import { SectionTitle } from "../ui/SectionTitle";
import { GlassCard } from "../ui/GlassCard";
import { GlowButton } from "../ui/GlowButton";
import { ShoppingCart, Package, MessageSquare, Ship, ExternalLink } from "lucide-react";

export const Products = () => {
  const products = [
    {
      title: "RestoManager POS",
      description: "Sistema de gestión integral para restaurantes con mapa interactivo de mesas, comandas digitales y analytics.",
      icon: ShoppingCart,
      tags: ["Next.js", "Supabase", "Framer Motion"],
      color: "from-orange-500/20 to-red-500/20",
    },
    {
      title: "Martin Store ERP",
      description: "Plataforma multi-tenant de catálogo digital y gestión de inventario con sincronización en tiempo real.",
      icon: Package,
      tags: ["React", "Firebase", "Node.js"],
      color: "from-blue-500/20 to-indigo-500/20",
    },
    {
      title: "WhatsApp Commerce",
      description: "Automatización de ventas y atención al cliente mediante flujos inteligentes integrados con WhatsApp.",
      icon: MessageSquare,
      tags: ["API WhatsApp", "Automation", "AI"],
      color: "from-green-500/20 to-emerald-500/20",
    },
    {
      title: "ImportFlow",
      description: "Dashboard de seguimiento y gestión logística para importadores y distribuidores internacionales.",
      icon: Ship,
      tags: ["Next.js", "PostgreSQL", "Tailwind"],
      color: "from-purple-500/20 to-pink-500/20",
    },
  ];

  return (
    <section id="productos" className="py-24 px-6 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          tag="Showroom"
          title="Productos de Clase Mundial"
          subtitle="Sistemas reales implementados para empresas que demandan fiabilidad y diseño premium."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <GlassCard key={product.title} delay={index * 0.1}>
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${product.color} blur-3xl -z-10`} />
              
              <div className="flex flex-col gap-6">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 glass border border-white/10 rounded-xl flex items-center justify-center text-brand-blue">
                    <product.icon className="w-6 h-6" />
                  </div>
                  <div className="flex gap-2">
                    {product.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-white/5 border border-white/5 rounded text-[10px] text-zinc-500 font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">{product.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="flex gap-4">
                  <GlowButton variant="glass" className="py-2 text-xs flex-1" icon={ExternalLink}>
                    Ver Sistema
                  </GlowButton>
                  <GlowButton variant="secondary" className="py-2 text-xs flex-1">
                    Solicitar Similar
                  </GlowButton>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};
