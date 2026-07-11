"use client";

import { motion } from "framer-motion";
import { Building2, Briefcase, Layers, Calendar, GraduationCap, ArrowUpRight } from "lucide-react";

const SERVICES = [
  {
    title: "Buildings",
    icon: Building2,
    description: "High-performance real estate consulting through climate-responsive design, building energy simulation, daylight modeling, and global certifications.",
    features: ["LEED, EDGE & IGBC Certifications", "Whole-Building Energy Simulations", "Passive Thermal Comfort Designs", "Retrofits & Audits"],
  },
  {
    title: "Businesses",
    icon: Briefcase,
    description: "Comprehensive ESG (Environmental, Social, & Governance) strategy, greenhouse gas inventory tracking, and custom organizational sustainability frameworks.",
    features: ["GHG Scope 1, 2 & 3 Inventories", "Corporate ESG Frameworks", "Decarbonization Roadmaps", "Regulatory Compliance Audits"],
  },
  {
    title: "Products",
    icon: Layers,
    description: "Quantified environmental analysis of products, materials, and processes to build low-carbon product designs and achieve certified disclosures.",
    features: ["Life Cycle Assessments (LCA)", "Environmental Product Declarations (EPD)", "Low-Carbon Material Sourcing", "Circular Economy Audits"],
  },
  {
    title: "Events",
    icon: Calendar,
    description: "End-to-end framework planning, carbon emissions assessment, and strategy implementation to deliver certified green and carbon-neutral events.",
    features: ["Event Footprint Estimations", "Waste Management Frameworks", "Eco-Friendly Logistics Strategies", "Post-Event Offset Planning"],
  },
  {
    title: "Training",
    icon: GraduationCap,
    description: "Empowering organizations and technical teams to execute green building designs, operationalize sustainability, and internalize ESG practices.",
    features: ["Green Building Workshops", "Corporate Carbon Literacy Programs", "LEED / EDGE Training Sessions", "Capability Building Seminars"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
} as const;

export default function Services() {

  return (
    <section id="services" className="py-24 md:py-32 bg-brand-warm-cream border-t border-brand-light-gray relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-bronze/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-emerald" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-brand-forest font-semibold">
              Our Advisory Pillars
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-brand-forest font-medium leading-tight">
            Comprehensive sustainability solutions, <br />
            <span className="italic text-brand-emerald font-normal">tailored for real-world impact.</span>
          </h2>
        </div>

        {/* Services Grid (Centered/flexible layout, 3 columns on desktop, 2 or 1 on smaller screens) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className="group relative flex flex-col justify-between p-8 rounded-2xl bg-brand-warm-white border border-brand-light-gray hover:border-brand-forest/30 transition-all duration-500 shadow-sm hover:shadow-xl hover:-translate-y-1.5 overflow-hidden"
              >
                {/* Background Hover Accent */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-forest/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div>
                  {/* Icon & Title Row */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-xl bg-brand-warm-cream group-hover:bg-brand-forest flex items-center justify-center text-brand-forest group-hover:text-brand-warm-white transition-colors duration-500">
                      <Icon className="w-6 h-6 stroke-[1.5]" />
                    </div>
                    <span className="font-sans text-xs font-bold text-brand-gray/30 group-hover:text-brand-forest/60 transition-colors duration-500">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="font-serif text-2xl font-medium text-brand-forest mb-4 group-hover:text-brand-emerald transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="font-sans text-sm text-brand-gray leading-relaxed mb-6 font-light">
                    {service.description}
                  </p>

                  {/* Bullet points list */}
                  <ul className="flex flex-col gap-2.5 mb-8 border-t border-brand-light-gray pt-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-xs text-brand-gray/80 font-sans">
                        <span className="w-1 h-1 rounded-full bg-brand-emerald mt-1.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Learn more trigger */}
                <div className="pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-xs font-sans uppercase tracking-widest font-bold text-brand-forest group-hover:text-brand-bronze transition-colors duration-300"
                  >
                    <span>Request Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
