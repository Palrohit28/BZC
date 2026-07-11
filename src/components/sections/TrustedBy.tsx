"use client";

import { Award, ShieldCheck, Globe, Building2, Leaf, Cpu } from "lucide-react";

const INSTITUTIONS = [
  { name: "GBCI Alliance", icon: Award },
  { name: "EDGE Certified", icon: ShieldCheck },
  { name: "Climate Group", icon: Globe },
  { name: "Integra Build", icon: Building2 },
  { name: "EcoCore Labs", icon: Leaf },
  { name: "Nexus Systems", icon: Cpu },
];

export default function TrustedBy() {
  // Duplicate for smooth loop ticker
  const marqueeItems = [...INSTITUTIONS, ...INSTITUTIONS, ...INSTITUTIONS, ...INSTITUTIONS];

  return (
    <section className="bg-sage/40 py-16 border-y border-primary/10 overflow-hidden relative select-none">
      <div className="mx-auto max-w-7xl px-6 md:px-12 flex flex-col lg:flex-row items-center gap-10 justify-between">
        
        {/* Section Title */}
        <div className="shrink-0 text-center lg:text-left max-w-xs">
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-primary font-bold">
            Credentials
          </span>
          <h3 className="font-serif text-base font-semibold text-charcoal leading-snug mt-1">
            Trusted by the Most Esteemed Organisations Across Sectors
          </h3>
        </div>

        {/* Ticker Container */}
        <div className="relative w-full overflow-hidden">
          {/* Gradient shading overlays for smooth border fade */}
          <div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-sage/90 via-sage/40 to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-sage/90 via-sage/40 to-transparent z-10 pointer-events-none" />

          {/* Scrolling Marquee */}
          <div className="animate-marquee flex items-center gap-16 py-2">
            {marqueeItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.name}-${idx}`}
                  className="flex items-center gap-2.5 grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all duration-300 cursor-default shrink-0 group"
                >
                  <Icon className="w-5.5 h-5.5 text-primary group-hover:scale-105 transition-transform duration-300" />
                  <span className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-charcoal">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
