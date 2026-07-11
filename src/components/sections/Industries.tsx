"use client";

import { motion } from "framer-motion";
import { Factory, Landmark, Milestone, Package, ShieldCheck, Briefcase } from "lucide-react";

const INDUSTRIES = [
  {
    title: "Manufacturing",
    icon: Factory,
    focus: "Scope 1 reductions, process optimization, heat recovery, circular supply chain engineering.",
  },
  {
    title: "Buildings",
    icon: Landmark,
    focus: "High-performance commercial & residential real estate, LEED / EDGE / IGBC compliance, net-zero retrofits.",
  },
  {
    title: "Infrastructure",
    icon: Milestone,
    focus: "Biophilic public spaces, green logistics terminals, smart grid systems, and resource-efficient developments.",
  },
  {
    title: "Products",
    icon: Package,
    focus: "Materials footprint calculation, Life Cycle Assessments (LCA), Environmental Product Declarations (EPD).",
  },
  {
    title: "Events",
    icon: ShieldCheck,
    focus: "Zero-waste planning, green event logistics compliance, verified carbon offset sourcing, certification.",
  },
  {
    title: "Business",
    icon: Briefcase,
    focus: "ESG corporate reports disclosures, governance audits, carbon tax audits, capacity building programs.",
  },
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 md:py-32 bg-brand-warm-cream border-t border-brand-light-gray relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-emerald" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-brand-forest font-semibold">
              Sectors We Serve
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-brand-forest font-medium leading-tight">
            Tailored carbon advisory <br />
            <span className="italic text-brand-emerald font-normal">for complex corporate ecosystems.</span>
          </h2>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((ind, index) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.title}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="group relative p-8 rounded-2xl bg-brand-warm-white border border-brand-light-gray hover:border-brand-forest/20 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Visual Accent */}
                <div className="absolute right-0 top-0 w-24 h-24 bg-brand-emerald/5 rounded-bl-[100px] group-hover:bg-brand-emerald/10 transition-colors duration-300 pointer-events-none" />

                <div>
                  <div className="w-10 h-10 rounded-lg bg-brand-warm-cream flex items-center justify-center text-brand-forest mb-6 group-hover:scale-105 transition-transform duration-300">
                    <Icon className="w-5.5 h-5.5 stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-brand-forest mb-3">
                    {ind.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-brand-gray/80 leading-relaxed font-light">
                    {ind.focus}
                  </p>
                </div>

                <div className="mt-8 border-t border-brand-light-gray/60 pt-4 flex items-center justify-between">
                  <span className="font-sans text-[10px] text-brand-gray/40 uppercase tracking-wider">
                    BZC SECTOR MODEL
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald group-hover:bg-brand-bronze transition-colors duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
