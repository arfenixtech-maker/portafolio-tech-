import React from "react";
import { SectionTitle } from "../ui/SectionTitle";
import { Utensils, Truck, Globe, ShoppingBag, MessageCircle, BarChart3, ShieldCheck, Zap } from "lucide-react";

export const Solutions = () => {
  const solutions = [
    { title: "Restaurantes", icon: Utensils, desc: "POS & Gestión de mesas" },
    { title: "Distribuidores", icon: Truck, desc: "Logística & Inventario" },
    { title: "Importadores", icon: Globe, desc: "Tracking internacional" },
    { title: "E-commerce", icon: ShoppingBag, desc: "Tiendas de alta conversión" },
    { title: "WhatsApp AI", icon: MessageCircle, desc: "Chatbots & Automatización" },
    { title: "Gestión ERP", icon: BarChart3, desc: "Dashboards administrativos" },
    { title: "Seguridad", icon: ShieldCheck, desc: "Sistemas robustos" },
    { title: "Performance", icon: Zap, desc: "Carga instantánea" },
  ];

  return (
    <section id="soluciones" className="py-24 px-6 bg-brand-dark/20 backdrop-blur-[2px]">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          tag="Sectores"
          title="Soluciones a Medida"
          subtitle="Arquitecturas diseñadas específicamente para los desafíos de tu industria."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {solutions.map((item, index) => (
            <div 
              key={item.title}
              className="p-6 rounded-2xl glass-dark border border-white/5 hover:border-brand-blue/20 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue mb-4 group-hover:scale-110 transition-transform">
                <item.icon className="w-5 h-5" />
              </div>
              <h4 className="text-white font-display font-semibold mb-1">{item.title}</h4>
              <p className="text-zinc-500 text-xs">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
