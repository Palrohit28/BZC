"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Briefcase, BarChart3, LineChart, Globe } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function BusinessesServicePage() {
  const offerings = [
    {
      title: "Scope 1, 2 & 3 Carbon Accounting",
      desc: "Detailed inventory modeling of direct, indirect, and value chain greenhouse gas emissions aligned with the GHG Protocol corporate standard, providing audited ledgers ready for compliance disclosure.",
      icon: BarChart3,
    },
    {
      title: "Corporate ESG Disclosures & Roadmaps",
      desc: "Structuring sustainability reports aligned with global reporting initiatives like GRI, SASB, and TCFD, outlining actionable ESG performance improvements that generate long-term investor value.",
      icon: LineChart,
    },
    {
      title: "Science-Based Targets Formulation (SBTi)",
      desc: "Defining, modeling, and gaining validation for corporate emission reduction targets aligned with the latest climate science to limit global warming to 1.5°C.",
      icon: Globe,
    },
  ];

  return (
    <div className="pt-24 min-h-screen bg-bone">
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-16">
        
        {/* Back Link */}
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-primary hover:text-primary-hover mb-12 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>All Services</span>
        </Link>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-16 border-b border-primary/10">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded bg-primary/10 text-primary flex items-center justify-center">
                <Briefcase className="w-5 h-5" />
              </div>
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold">
                Pillar 02
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl text-charcoal font-medium leading-tight">
              Corporate ESG & <span className="text-primary italic font-normal">Carbon Strategy.</span>
            </h1>
            <p className="font-sans text-sm md:text-base text-charcoal/70 leading-relaxed font-light">
              We help businesses transform ESG compliance from a regulatory burden into a strategic asset. From establishing verified carbon ledgers across complex supply chains (Scope 1, 2, and 3) to aligning operations with Science-Based Targets (SBTi), BZC delivers data-driven sustainability strategies.
            </p>
          </div>
          <div className="lg:col-span-5 aspect-[4/3] relative rounded-xl overflow-hidden duotone-green shadow-lg border border-primary/10">
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
              alt="Cohesive corporate board room with green details"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Offerings Grid */}
        <div className="py-20 flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-xl">
            <span className="font-sans text-[10px] uppercase tracking-widest text-gold font-bold">
              Capabilities
            </span>
            <h2 className="font-serif text-2xl md:text-3xl text-charcoal font-medium">
              Technical Advisory Offerings
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offerings.map((off, index) => {
              const Icon = off.icon;
              return (
                <motion.div
                  key={off.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex flex-col gap-4 p-8 rounded-xl bg-sage/20 border border-primary/5 hover:border-primary/20 transition-all duration-300 h-full"
                >
                  <div className="w-10 h-10 rounded bg-bone flex items-center justify-center text-primary border border-primary/5 shadow-sm shrink-0">
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-charcoal leading-snug">
                    {off.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-charcoal/70 leading-relaxed font-light mt-1">
                    {off.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
