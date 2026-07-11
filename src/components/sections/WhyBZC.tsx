"use client";

import { motion } from "framer-motion";
import { Globe, Layers, TrendingUp, CheckSquare, Handshake, Cpu } from "lucide-react";

export default function WhyBZC() {
  const features = [
    {
      title: "Global Experience, Local Insight",
      desc: "Dual presence in India and Canada enables region-specific compliance aligned with global standards.",
      icon: Globe,
    },
    {
      title: "Cross-Sector Capability",
      desc: "Integrated expertise across buildings, business, products, events and people for holistic sustainability impact.",
      icon: Layers,
    },
    {
      title: "Measurable, Long-Term Impact",
      desc: "Data-driven insights delivering verified results, emissions reduction and optimised performance over time.",
      icon: TrendingUp,
    },
    {
      title: "End-to-End Sustainability Support",
      desc: "Comprehensive support from strategy and modelling through documentation and certification.",
      icon: CheckSquare,
    },
    {
      title: "Partnership-Ready Delivery Models",
      desc: "Flexible collaboration options including front-end, back-end, hybrid, co-branded and referral-based models.",
      icon: Handshake,
    },
    {
      title: "Science-Driven Solutions",
      desc: "Technical excellence across modelling, simulation, carbon accounting, life-cycle assessment, ESG and net zero frameworks.",
      icon: Cpu,
    },
  ];

  return (
    <section id="why-choose-bzc" className="py-24 md:py-32 bg-bone border-t border-primary/10 relative overflow-hidden">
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
              Why Choose Us
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl text-charcoal font-medium max-w-3xl leading-tight"
          >
            Why leading organisations <span className="text-primary italic font-normal">trust BZC.</span>
          </motion.h2>
        </div>

        {/* 6-Item Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-5 p-6 rounded-xl border border-primary/5 hover:border-primary/20 bg-bone transition-all duration-300 group h-full"
              >
                <div className="w-10 h-10 rounded-lg bg-sage text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-bone transition-colors duration-300">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-lg text-charcoal font-medium leading-snug">
                    {feature.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-charcoal/70 leading-relaxed font-light">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
