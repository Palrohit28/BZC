"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Briefcase, Package, Calendar, Award, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const SERVICES = [
  {
    id: "buildings",
    title: "Buildings",
    href: "/services/buildings",
    icon: Building2,
    short: "High-performance building performance and green certifications.",
    desc: "Energy modelling, thermodynamic building simulation, LEED/EDGE/IGBC certifications, and climate-responsive architecture retrofitting for real estate portfolios.",
  },
  {
    id: "businesses",
    title: "Businesses",
    href: "/services/businesses",
    icon: Briefcase,
    short: "Enterprise ESG formulations and carbon emissions inventorying.",
    desc: "Formulating Scope 1, 2, and 3 greenhouse gas carbon accounts, corporate ESG roadmaps, and Science-Based Target initiative (SBTi) regulatory alignments.",
  },
  {
    id: "products",
    title: "Products",
    href: "/services/products",
    icon: Package,
    short: "Certified product lifecycles and circular supply chain design.",
    desc: "Conducting verified Life Cycle Assessments (LCA), formulating Environmental Product Declarations (EPD), and consulting on low-carbon supply chains.",
  },
  {
    id: "events",
    title: "Events",
    href: "/services/events",
    icon: Calendar,
    short: "Carbon-neutral certification for high-visibility assemblies.",
    desc: "Comprehensive green event frameworks covering footprint measurement, zero-waste operations, offset vetting, and sustainability impact compliance.",
  },
  {
    id: "training",
    title: "Training & Development",
    href: "/services/training",
    icon: Award,
    short: "Corporate and technical capacity building workshops.",
    desc: "Upskilling enterprise directors, operational managers, and builders with tailored sustainability workshops and technical credential courses.",
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-24 min-h-screen bg-bone">
      {/* Services Header */}
      <section className="py-20 border-b border-primary/10 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10 flex flex-col gap-6 max-w-3xl">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold">
              What We Do
            </span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl text-charcoal font-medium leading-[1.1] tracking-tight">
            Comprehensive sustainability advisory built on <span className="text-primary italic font-normal">engineering precision.</span>
          </h1>
          <p className="font-sans text-sm md:text-base text-charcoal/70 leading-relaxed font-light mt-4">
            BZC integrates sustainability solutions across buildings, businesses, products, events, and training. Discover how our five core pillars help leading organizations deliver measurable ESG progress and climate compliance.
          </p>
        </div>
      </section>

      {/* Services List Section */}
      <section className="py-24 md:py-32 bg-sage/20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-col gap-12 md:gap-16">
            {SERVICES.map((serv, index) => {
              const Icon = serv.icon;
              const isEven = index % 2 === 1;
              return (
                <motion.div
                  key={serv.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className={`flex flex-col lg:flex-row items-stretch border border-primary/10 rounded-2xl overflow-hidden bg-bone shadow-sm hover:border-primary/30 transition-all duration-500 ${
                    isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Left Column: Brief details */}
                  <div className="p-8 md:p-12 lg:w-1/2 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r border-primary/10">
                    <div className="flex flex-col gap-6">
                      <div className="w-12 h-12 rounded-lg bg-sage flex items-center justify-center text-primary">
                        <Icon className="w-6 h-6 stroke-[1.5]" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <span className="font-sans text-[10px] uppercase tracking-widest text-gold font-bold">
                          Pillar 0{index + 1}
                        </span>
                        <h2 className="font-serif text-2xl md:text-3xl text-charcoal font-medium">
                          {serv.title}
                        </h2>
                      </div>
                      <p className="font-sans text-sm text-charcoal/80 font-medium leading-relaxed">
                        {serv.short}
                      </p>
                      <p className="font-sans text-xs md:text-sm text-charcoal/60 leading-relaxed font-light">
                        {serv.desc}
                      </p>
                    </div>

                    <Link
                      href={serv.href}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-primary hover:text-primary-hover group w-fit mt-4 pt-4 border-t border-primary/5"
                    >
                      <span>Detailed Advisory Profile</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                    </Link>
                  </div>

                  {/* Right Column: Visual illustration/photo */}
                  <div className="lg:w-1/2 min-h-[300px] relative bg-sage/30 overflow-hidden duotone-green">
                    <Image
                      src={
                        serv.id === "buildings"
                          ? "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
                          : serv.id === "businesses"
                          ? "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
                          : serv.id === "products"
                          ? "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
                          : serv.id === "events"
                          ? "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80"
                          : "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80"
                      }
                      alt={serv.title}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                    />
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
