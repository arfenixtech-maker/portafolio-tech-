import React from "react";

interface SectionTitleProps {
  tag?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export const SectionTitle = ({
  tag,
  title,
  subtitle,
  align = "center",
}: SectionTitleProps) => {
  return (
    <div className={`flex flex-col gap-4 mb-12 ${align === "center" ? "items-center text-center" : "items-start text-left"}`}>
      {tag && (
        <span className="px-3 py-1 text-xs font-semibold tracking-wider uppercase rounded-full bg-brand-blue/10 text-brand-blue border border-brand-blue/20">
          {tag}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-display font-bold text-gradient">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-lg text-zinc-400">
          {subtitle}
        </p>
      )}
    </div>
  );
};
