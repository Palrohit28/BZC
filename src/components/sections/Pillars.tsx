"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Briefcase, Package, Calendar, Award, ArrowUpRight } from "lucide-react";

export default function Pillars() {
  const pillars = [
    {
      id: "buildings",
      title: "Buildings",
      href: "/services/buildings",
      desc: "High-performance buildings through modelling, certification, climate-responsive design & retrofits.",
      icon: Building2,
    },
    {
      id: "businesses",
      title: "Businesses",
      href: "/services/businesses",
      desc: "ESG, carbon and sustainability strategies that align performance, compliance and long-term value.",
      icon: Briefcase,
    },
    {
      id: "products",
      title: "Products",
      href: "/services/products",
      desc: "Life Cycle Assessment (LCA), Environmental Product Declarations (EPD) and low-carbon product development.",
      icon: Package,
    },
    {
      id: "events",
      title: "Events",
      href: "/services/events",
      desc: "Carbon-neutral, low-waste and responsible events — planning, measurement and impact reporting.",
      icon: Calendar,
    },
    {
      id: "training",
      title: "Training",
      href: "/services/training",
      desc: "Upskilling leaders, organisations, institutions & technical professionals.",
      icon: Award,
    },
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-sage relative overflow-hidden">
      {/* Background circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-4"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold">
              Our Five Pillars
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl text-charcoal font-medium max-w-3xl leading-tight"
          >
            Science-led capability, <span className="text-primary italic font-normal">integrated at scale.</span>
          </motion.h2>
        </div>

        {/* 5 Pillars Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-center">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            // For the last 2 items on large screens, make them slightly wider or center them. We can span 1 on desktop for events/training or just keep a standard grid. Let's make events/training span 1.5 columns on desktop if desired, or let them fit naturally. Let's style them elegantly.
            const isLastTwo = index >= 3;
            
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`group bg-bone p-8 md:p-10 rounded-xl border border-primary/10 hover:border-primary transition-all duration-500 hover:shadow-xl flex flex-col justify-between h-full ${
                  isLastTwo ? "lg:col-span-1" : ""
                }`}
              >
                <div>
                  {/* Forest green icon accent */}
                  <div className="w-14 h-14 rounded-lg bg-sage flex items-center justify-center text-primary mb-8 group-hover:scale-105 transition-transform duration-300">
                    <Icon className="w-6 h-6 stroke-[1.5]" />
                  </div>

                  <h3 className="font-serif text-2xl text-charcoal font-medium mb-4 group-hover:text-primary transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="font-sans text-sm text-charcoal/70 leading-relaxed font-light mb-8">
                    {pillar.desc}
                  </p>
                </div>

                <Link
                  href={pillar.href}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-primary hover:text-primary-hover group/link mt-auto pt-4 border-t border-primary/5 w-fit"
                >
                  <span>Explore Pillar</span>
                  <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-300" />
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
