"use client";

import { motion } from "framer-motion";
import { Eye, ShieldAlert, Users } from "lucide-react";

export default function Ecosystem() {
  const items = [
    {
      title: "Why We Exist",
      subtitle: "Our Vision",
      text: "A world where net-zero becomes the default, shaping how the built environment, organisations and experiences are conceived, delivered and lived.",
      icon: Eye,
    },
    {
      title: "How We Deliver",
      subtitle: "Our Methodology",
      text: "Through technical excellence, systems thinking and people-centred capacity building that translate ambition into measurable outcomes.",
      icon: ShieldAlert,
    },
    {
      title: "Our Ecosystem",
      subtitle: "Our Network",
      text: "BZC collaborates across a connected global ecosystem of clients, partners and institutions to deliver credible, scalable sustainability outcomes.",
      icon: Users,
    },
  ];

  return (
    <section id="ecosystem" className="py-24 md:py-32 bg-bone relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Subtle section label */}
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
              Core Purpose
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl text-charcoal font-medium max-w-3xl leading-tight"
          >
            Defining the course of <span className="text-primary italic font-normal">measurable impact.</span>
          </motion.h2>
        </div>

        {/* Three Column Grid with Hairline Dividers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border border-primary/10 rounded-2xl overflow-hidden bg-bone">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className={`p-8 md:p-12 flex flex-col gap-6 hover:bg-sage/20 transition-colors duration-500 relative ${
                  index !== 2 ? "lg:border-r lg:border-primary/10 border-b border-primary/10 lg:border-b-0" : ""
                }`}
              >
                {/* Accent Icon */}
                <div className="w-12 h-12 rounded-lg bg-sage flex items-center justify-center text-primary">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-gold font-bold">
                    {item.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl text-charcoal font-medium">
                    {item.title}
                  </h3>
                </div>

                <p className="font-sans text-sm md:text-base text-charcoal/70 leading-relaxed font-light mt-2">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
