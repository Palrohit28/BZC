"use client";

import { motion } from "framer-motion";
import { Hammer, Landmark, Building, Factory, Briefcase, Calendar } from "lucide-react";

export default function WhoWeWorkWith() {
  const categories = [
    {
      title: "Architects & Engineers",
      desc: "Delivering advanced engineering simulations, thermal comfort studies, and LEED/EDGE audit support directly integrated into design cycles.",
      icon: Hammer,
    },
    {
      title: "Institutions/NGOs & Academia",
      desc: "Partnering on research initiatives, policy advisory, climate strategy frameworks, and multi-lateral sustainability programming.",
      icon: Landmark,
    },
    {
      title: "Developers & Asset Owners",
      desc: "Optimizing real estate portfolios for green compliance, higher valuation, ESG disclosures, and long-term asset decarbonization.",
      icon: Building,
    },
    {
      title: "Manufacturers & Product Brands",
      desc: "Providing certified Life Cycle Assessments (LCA) and Environmental Product Declarations (EPD) to verify low-carbon credentials.",
      icon: Factory,
    },
    {
      title: "Corporates & Enterprises",
      desc: "Formulating complete Scope 1, 2, and 3 carbon accounting models and science-based targets aligning with ESG global disclosures.",
      icon: Briefcase,
    },
    {
      title: "Event Organisers & Managers",
      desc: "Enabling carbon-neutral event certifications, zero-waste planning, and transparent greenhouse gas offset validation.",
      icon: Calendar,
    },
  ];

  return (
    <section id="sectors" className="py-24 md:py-32 bg-bone relative overflow-hidden">
      {/* Subtle details */}
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[80px] pointer-events-none" />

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
              Who We Work With
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl text-charcoal font-medium max-w-3xl leading-tight"
          >
            Tailored solutions across the <span className="text-primary italic font-normal">sustainability landscape.</span>
          </motion.h2>
        </div>

        {/* 6-item Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-8 rounded-xl bg-bone border border-primary/10 hover:border-primary/35 transition-all duration-500 hover:shadow-lg flex flex-col gap-5 h-full"
              >
                {/* Icon Container with subtle color scale */}
                <div className="w-12 h-12 rounded-lg bg-sage text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-bone transition-all duration-500">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-xl text-charcoal font-medium group-hover:text-primary transition-colors duration-300">
                    {cat.title}
                  </h3>
                  <div className="w-10 h-0.5 bg-gold/50 group-hover:w-20 transition-all duration-500" />
                </div>

                <p className="font-sans text-xs md:text-sm text-charcoal/70 leading-relaxed font-light">
                  {cat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
