"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section id="about" className="py-24 md:py-32 bg-brand-warm-white relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-brand-emerald/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text Left Column (5 columns on desktop) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-brand-bronze" />
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-brand-bronze font-semibold">
                Who We Are
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-3xl md:text-5xl text-brand-forest font-medium leading-[1.15]"
            >
              Science-Led. <br />
              <span className="italic text-brand-emerald font-normal">Performance-Driven.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[1px] w-20 bg-brand-bronze/40"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-sans text-sm md:text-base text-brand-gray leading-relaxed font-light"
            >
              Building Zero Consultants is a specialized sustainability advisory firm operating at the intersection of climate science, real estate development, and corporate operations. 
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="font-sans text-sm text-brand-gray/80 leading-relaxed font-light"
            >
              From our hubs in Surat, India, and Vancouver, Canada, we partner with architects, builders, and progressive businesses to design, verify, and deliver net-zero real estate and ESG compliance strategies.
            </motion.p>

            {/* Hub markers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-2 gap-4 pt-4 border-t border-brand-light-gray"
            >
              <div>
                <span className="font-serif text-sm font-medium text-brand-forest block">
                  Surat Core Office
                </span>
                <span className="font-sans text-[11px] text-brand-gray/60 uppercase tracking-wider block mt-1">
                  Gujarat, India
                </span>
              </div>
              <div>
                <span className="font-serif text-sm font-medium text-brand-forest block">
                  Vancouver Core Office
                </span>
                <span className="font-sans text-[11px] text-brand-gray/60 uppercase tracking-wider block mt-1">
                  BC, Canada
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="pt-4"
            >
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, "contact")}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold text-brand-forest hover:text-brand-emerald transition-colors group"
              >
                <span>Partner with BZC</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </a>
            </motion.div>
          </div>

          {/* Visual Right Column (6 columns on desktop) */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl border border-brand-light-gray/60 group"
            >
              {/* Image content */}
              <Image
                src="/images/about.jpg"
                alt="Sustainable architectural blueprint showing carbon neutral details"
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Hover screen tint */}
              <div className="absolute inset-0 bg-brand-forest/10 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
