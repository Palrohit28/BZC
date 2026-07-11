"use client";

import { motion } from "framer-motion";
import { Search, Compass, Activity, FileCheck } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Diagnostic & Footprint Assessment",
    icon: Search,
    subtitle: "Understanding your current state.",
    description: "We execute comprehensive data audits, energy simulation diagnostics, and Scope 1, 2, and 3 footprinting to establish a precise scientific baseline.",
  },
  {
    step: "02",
    title: "Net-Zero Strategic Formulation",
    icon: Compass,
    subtitle: "Designing the decarbonization roadmap.",
    description: "We model feasibility scenarios, calculate ROI of mitigation options, and structure organizational goals aligned with SBTi and local compliance rules.",
  },
  {
    step: "03",
    title: "Performance Optimization & Delivery",
    icon: Activity,
    subtitle: "Operationalizing green standards.",
    description: "Our engineers and project managers coordinate green certification compliance (LEED, EDGE, WELL) and help implement energy/process alterations.",
  },
  {
    step: "04",
    title: "Disclosures & ESG Compliance",
    icon: FileCheck,
    subtitle: "Verifiable reports & disclosure.",
    description: "We audit, verify, and document emissions metrics for ESG filings, Life Cycle Assessments, and Environmental Product Declarations (EPDs).",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32 bg-brand-warm-white border-t border-brand-light-gray relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-bronze" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-brand-bronze font-semibold">
              Our Methodology
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-brand-forest font-medium leading-tight">
            An engineered path <br />
            <span className="italic text-brand-emerald font-normal">from diagnostic to certified disclosure.</span>
          </h2>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line */}
          <div className="absolute left-[29px] md:left-1/2 top-4 bottom-4 w-[1px] bg-brand-light-gray -translate-x-1/2 pointer-events-none" />

          {/* Steps List */}
          <div className="flex flex-col gap-12 md:gap-20">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row relative items-start ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Node Point */}
                  <div className="absolute left-[29px] md:left-1/2 w-15 h-15 rounded-full bg-brand-warm-white border border-brand-light-gray flex items-center justify-center -translate-x-1/2 z-20 shadow-md">
                    <div className="w-10 h-10 rounded-full bg-brand-forest text-brand-warm-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Left Empty Side / Spacer for layout alignment (desktop only) */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Content Card Side (1/2 page width) */}
                  <div className="pl-16 md:pl-0 md:w-1/2 md:px-12 flex flex-col justify-center">
                    <div className="p-8 rounded-2xl bg-brand-warm-cream/50 border border-brand-light-gray/60 relative hover:border-brand-emerald/30 hover:shadow-md transition-all duration-300">
                      <span className="font-serif text-5xl font-light text-brand-bronze/20 block mb-2">
                        {step.step}
                      </span>
                      <h3 className="font-serif text-xl font-medium text-brand-forest mb-1">
                        {step.title}
                      </h3>
                      <p className="font-sans text-xs uppercase tracking-widest text-brand-emerald font-semibold mb-4">
                        {step.subtitle}
                      </p>
                      <p className="font-sans text-sm text-brand-gray leading-relaxed font-light">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
