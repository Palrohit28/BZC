"use client";

import { motion } from "framer-motion";
import { Award, Compass, HelpCircle } from "lucide-react";

export default function Credibility() {
  const cards = [
    {
      num: "01",
      title: "Affiliations, Memberships & Social Commitment",
      text: "BZC and its team actively engage with global professional bodies, academic institutions and non-profit organisations, contributing expertise, time and knowledge to strengthen the sustainability ecosystem.",
      icon: Award,
    },
    {
      num: "02",
      title: "Trusted by Purpose-Driven Clients",
      text: "Organizations across global markets trust BZC for technical excellence and measurable sustainability performance.",
      icon: Compass,
    },
    {
      num: "03",
      title: "Partners & Collaborators",
      text: "We collaborate with strategic partners, technical specialists and regional experts to extend capability, deepen impact and deliver integrated sustainability solutions at scale.",
      icon: HelpCircle,
    },
  ];

  return (
    <section id="credibility" className="py-20 bg-sage/40 border-y border-primary/10 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.num}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="flex flex-col gap-5 p-8 rounded-xl bg-bone/40 border border-primary/5 hover:border-primary/15 transition-all duration-300 relative shadow-sm h-full"
              >
                {/* Large Background Number */}
                <div className="absolute top-4 right-6 font-serif text-5xl font-bold text-primary/5 select-none">
                  {card.num}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary text-bone flex items-center justify-center">
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <span className="font-serif text-sm font-semibold text-primary">
                    Commitment {card.num}
                  </span>
                </div>

                <h3 className="font-serif text-lg md:text-xl text-charcoal font-medium leading-snug">
                  {card.title}
                </h3>

                <p className="font-sans text-xs md:text-sm text-charcoal/70 leading-relaxed font-light mt-1">
                  {card.text}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
