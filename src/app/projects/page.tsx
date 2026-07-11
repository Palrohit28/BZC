"use client";

import { motion } from "framer-motion";
import { Building2, Briefcase, Package, Calendar, MapPin } from "lucide-react";
import Image from "next/image";

const PROJECTS = [
  {
    title: "Net-Zero Commercial HQ",
    pillar: "Buildings",
    location: "Surat, India",
    metrics: "45% Energy Reduction | EDGE Advanced Certified",
    desc: "Comprehensive engineering modeling and daylight simulation to optimize envelope structures, followed by official auditing and EDGE Advanced registration.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&h=400&q=80",
    icon: Building2,
  },
  {
    title: "Global Retailer Scope 3 Alignment",
    pillar: "Businesses",
    location: "Vancouver, Canada",
    metrics: "25% Carbon Cut Plan | SBTi Validated",
    desc: "Formulated complete Scope 3 carbon account modeling for a retail brand spanning 120 global supply chains, identifying key vendor carbon hotspots.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&h=400&q=80",
    icon: Briefcase,
  },
  {
    title: "Low-Carbon Cement LCA",
    pillar: "Products",
    location: "Mumbai, India",
    metrics: "ISO 14044 Audited | Type III EPD Verified",
    desc: "Conducted ISO-compliant cradle-to-gate Life Cycle Assessment (LCA) on a new eco-blend cement product, delivering a third-party verified EPD report.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&h=400&q=80",
    icon: Package,
  },
  {
    title: "Tech Innovation Summit",
    pillar: "Events",
    location: "Seattle, USA",
    metrics: "1,400 tCO2e Neutralized | Zero-Waste Certified",
    desc: "Devised zero-waste event directives, measured absolute delegate travel footprints, and coordinated verified Gold Standard offsets validation.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&h=400&q=80",
    icon: Calendar,
  },
  {
    title: "Mixed-Use Residential Retrofit",
    pillar: "Buildings",
    location: "Victoria, Canada",
    metrics: "38% Energy Savings | LEED Gold Retrofit",
    desc: "Thermodynamic energy auditing and mechanical systems upgrade modeling on an aging residential property, leading to LEED Gold compliance.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&h=400&q=80",
    icon: Building2,
  },
  {
    title: "Financial Services ESG Blueprint",
    pillar: "Businesses",
    location: "Surat, India",
    metrics: "100% GRI/TCFD Compliance",
    desc: "Formulated absolute climate-risk corporate metrics and built internal carbon accounting tools for a leading investment manager portfolio.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&h=400&q=80",
    icon: Briefcase,
  },
];

export default function ProjectsPage() {
  return (
    <div className="pt-24 min-h-screen bg-bone">
      {/* Page Header */}
      <section className="py-20 border-b border-primary/10 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10 flex flex-col gap-6 max-w-3xl">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold">
              Portfolio
            </span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl text-charcoal font-medium leading-[1.1] tracking-tight">
            Case studies in absolute, verified <span className="text-primary italic font-normal">performance.</span>
          </h1>
          <p className="font-sans text-sm md:text-base text-charcoal/70 leading-relaxed font-light mt-4">
            Browse BZC&apos;s sustainability and decarbonization project portfolio across global sectors. Every project represents an integration of scientific compliance with commercial efficiency.
          </p>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-24 md:py-32 bg-sage/20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {PROJECTS.map((proj, index) => {
              const Icon = proj.icon;
              return (
                <motion.div
                  key={proj.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group flex flex-col bg-bone rounded-xl overflow-hidden border border-primary/10 hover:border-primary hover:shadow-xl transition-all duration-500 h-full"
                >
                  {/* Photo Container */}
                  <div className="relative aspect-[3/2] w-full overflow-hidden border-b border-primary/10 duotone-green">
                    <Image
                      src={proj.image}
                      alt={proj.title}
                      fill
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded bg-bone/90 glassmorphism text-[10px] uppercase font-bold tracking-widest text-primary border border-primary/10 font-sans shadow-sm">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{proj.pillar}</span>
                    </div>
                  </div>

                  {/* Info block */}
                  <div className="p-8 flex flex-col gap-4">
                    <div className="flex items-center gap-1 text-[11px] uppercase tracking-wider text-charcoal/50 font-sans font-medium">
                      <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>{proj.location}</span>
                    </div>

                    <h3 className="font-serif text-xl md:text-2xl text-charcoal font-medium leading-snug group-hover:text-primary transition-colors">
                      {proj.title}
                    </h3>

                    {/* Metrics Banner */}
                    <div className="py-2 px-3 rounded bg-sage/40 border border-primary/5 text-xs text-primary font-sans font-semibold tracking-wide">
                      {proj.metrics}
                    </div>

                    <p className="font-sans text-xs md:text-sm text-charcoal/70 leading-relaxed font-light mt-1">
                      {proj.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>
    </div>
  );
}
