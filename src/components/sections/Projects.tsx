"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const CATEGORIES = ["All", "Buildings", "Corporates", "Products", "Events"];

const PROJECTS = [
  {
    id: 1,
    title: "EcoCore Corporate Park",
    category: "Buildings",
    tag: "EDGE & IGBC Platinum",
    image: "/images/project_1.jpg",
    metric: "45% Energy Offset",
    details: "Lead simulation for high-performance facades and HVAC systems, yielding EDGE certification.",
  },
  {
    id: 2,
    title: "Global Textiles Decarbonization Plan",
    category: "Corporates",
    tag: "ESG & Carbon Strategy",
    image: "/images/hero_bg.jpg",
    metric: "Scope 1-3 GHG Tracked",
    details: "Comprehensive Scope 1, 2, and 3 footprinting and reduction roadmap for a leading exporter.",
  },
  {
    id: 3,
    title: "Low-Carbon Cement EPD",
    category: "Products",
    tag: "LCA & Disclosures",
    image: "/images/about.jpg",
    metric: "ISO 14025 EPD Issued",
    details: "Life Cycle Assessment modeling for a national building materials producer to disclose carbon intensity.",
  },
  {
    id: 4,
    title: "Sustainable Smart City Transit Terminal",
    category: "Buildings",
    tag: "LEED Platinum Advisory",
    image: "/images/project_1.jpg",
    metric: "Net Zero Ready",
    details: "Energy modeling, daylight optimization, and material audits for a major green mobility terminal.",
  },
  {
    id: 5,
    title: "Asia Climate Summit 2025",
    category: "Events",
    tag: "Carbon Neutral Event",
    image: "/images/hero_bg.jpg",
    metric: "100% Offset Audited",
    details: "Establishing circular waste strategies and offset validation for a 10,000+ attendee event.",
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = activeFilter === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 md:py-32 bg-brand-warm-white border-t border-brand-light-gray relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-bronze" />
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-brand-bronze font-semibold">
                Case Showcases
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl text-brand-forest font-medium leading-tight">
              Science-backed success, <br />
              <span className="italic text-brand-emerald font-normal">measured in carbon metrics.</span>
            </h2>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2.5">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-5 py-2 rounded-full font-sans text-xs uppercase tracking-widest font-semibold transition-all duration-300 ${
                  activeFilter === category
                    ? "bg-brand-forest text-brand-warm-white shadow-md shadow-brand-forest/20"
                    : "bg-brand-warm-cream text-brand-gray hover:bg-brand-light-gray/60"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-brand-warm-cream border border-brand-light-gray hover:border-brand-forest/20 shadow-sm hover:shadow-xl transition-all duration-500 h-[450px]"
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Overlay Dark Tint */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-forest-dark via-brand-forest-dark/75 to-transparent z-10" />
                </div>

                {/* Top Row: Metric Tag (Z-Index is key) */}
                <div className="relative z-20 p-6 flex justify-between items-start">
                  <span className="px-3 py-1.5 rounded-md glassmorphism-dark font-sans text-[10px] uppercase tracking-widest font-bold text-brand-emerald-light">
                    {project.metric}
                  </span>
                  <span className="px-3 py-1.5 rounded-md bg-brand-warm-white text-brand-forest font-sans text-[10px] uppercase tracking-widest font-bold">
                    {project.category}
                  </span>
                </div>

                {/* Bottom Row: Detailed Context (Z-Index is key) */}
                <div className="relative z-20 p-6 flex flex-col gap-3 text-brand-warm-white">
                  <span className="font-sans text-[10px] uppercase tracking-widest font-semibold text-brand-bronze-light">
                    {project.tag}
                  </span>
                  <h3 className="font-serif text-2xl font-medium tracking-tight">
                    {project.title}
                  </h3>
                  
                  {/* Slide-up details on hover */}
                  <p className="font-sans text-xs text-brand-warm-white/70 leading-relaxed font-light line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                    {project.details}
                  </p>

                  <div className="pt-2 border-t border-brand-warm-white/10 mt-1 flex items-center justify-between">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold text-brand-emerald-light group-hover:text-brand-warm-white transition-colors duration-300"
                    >
                      <span>Inquire Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
