"use client";

import React from "react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface GlowButtonProps {
  children: React.ReactNode;
  icon?: LucideIcon;
  variant?: "primary" | "secondary" | "glass";
  className?: string;
  onClick?: () => void;
}

export const GlowButton = ({
  children,
  icon: Icon,
  variant = "primary",
  className = "",
  onClick,
}: GlowButtonProps) => {
  const variants = {
    primary: "bg-brand-blue text-white blue-glow hover:bg-brand-blue/90",
    secondary: "border border-white/10 text-white hover:bg-white/5",
    glass: "glass text-white hover:bg-white/10",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 ${variants[variant]} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
      
      {variant === "primary" && (
        <div className="absolute inset-0 rounded-full bg-brand-blue/20 blur-xl -z-10 animate-pulse-glow" />
      )}
    </motion.button>
  );
};
