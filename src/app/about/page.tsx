"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Award, Globe } from "lucide-react";
import Image from "next/image";

const LEADERS = [
  {
    name: "Jiyan Pattharwala",
    role: "Managing Partner, South Asia Hub",
    bio: "Certified EDGE Auditor and sustainable design specialist with 15+ years engineering high-performance real estate portfolios in rapidly growing markets.",
    office: "Surat, India",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80",
  },
  {
    name: "Marcus Vance",
    role: "Director of ESG & Decarbonization",
    bio: "Former climate-finance analyst with a decade of expertise formulating Scope 3 corporate carbon disclosures and science-based targets for enterprise brands.",
    office: "Vancouver, Canada",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=400&q=80",
  },
  {
    name: "Dr. Ananya Mehta",
    role: "Chief Scientific Advisor",
    bio: "PhD in Environmental Science, leading lifecycle analysis studies (LCA) and technical auditing workflows for low-carbon material certifications.",
    office: "Surat, India",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&h=400&q=80",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-24 min-h-screen bg-bone">
      {/* Intro Hero Section */}
      <section className="py-20 border-b border-primary/10 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10 flex flex-col gap-6 max-w-3xl">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold">
              About BZC
            </span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl text-charcoal font-medium leading-[1.1] tracking-tight">
            Operating at the intersection of climate science and <span className="text-primary italic font-normal">commercial value.</span>
          </h1>
          <p className="font-sans text-sm md:text-base text-charcoal/70 leading-relaxed font-light mt-4">
            Building Zero Consultants is a global net-zero advisory firm. With core offices in Surat, India and Vancouver, Canada, BZC delivers science-led, verified decarbonization roadmaps for buildings, business operations, events, and manufacturing supply chains.
          </p>
        </div>
      </section>

      {/* Our Approach Section */}
      <section id="approach" className="py-24 md:py-32 bg-sage/30 relative border-b border-primary/10">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Left Header */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <span className="font-sans text-[10px] uppercase tracking-widest text-primary font-bold">
                Our Methodology
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-medium leading-tight">
                Our Approach
              </h2>
              <p className="font-sans text-xs md:text-sm text-charcoal/70 leading-relaxed font-light mt-2">
                We avoid speculative sustainability. Our solutions translate complex emissions frameworks into absolute financial, operational, and ecological outcomes.
              </p>
            </div>

            {/* Right details */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
              <div className="flex flex-col gap-4 p-6 rounded-xl bg-bone border border-primary/5">
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-charcoal">Systems Thinking</h3>
                <p className="font-sans text-xs md:text-sm text-charcoal/70 leading-relaxed font-light">
                  We look beyond individual assets to model organizational carbon ecosystems, revealing hidden risks and high-yield reduction opportunities.
                </p>
              </div>

              <div className="flex flex-col gap-4 p-6 rounded-xl bg-bone border border-primary/5">
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-charcoal">Technical Excellence</h3>
                <p className="font-sans text-xs md:text-sm text-charcoal/70 leading-relaxed font-light">
                  Our audits are conducted by accredited EDGE, LEED, and IGBC professionals utilizing thermodynamic building simulation tools and verified carbon accounting ledgers.
                </p>
              </div>

              <div className="flex flex-col gap-4 p-6 rounded-xl bg-bone border border-primary/5">
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-charcoal">Global-Local Compliance</h3>
                <p className="font-sans text-xs md:text-sm text-charcoal/70 leading-relaxed font-light">
                  We align South Asian rapid urbanization frameworks with North American municipal retrofitting policies and global GHG protocol disclosure mandates.
                </p>
              </div>

              <div className="flex flex-col gap-4 p-6 rounded-xl bg-bone border border-primary/5">
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center text-primary">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-charcoal">Prosperity Integration</h3>
                <p className="font-sans text-xs md:text-sm text-charcoal/70 leading-relaxed font-light">
                  Our strategies optimize capital expenditures. Sustainability at BZC is engineered to reduce energy overheads and maximize brand valuation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section id="leadership" className="py-24 md:py-32 bg-bone">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-col items-center text-center mb-16 md:mb-24">
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold mb-4">
              Governance
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-charcoal font-medium">
              Our Leadership Team
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {LEADERS.map((leader, index) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group flex flex-col gap-6 h-full"
              >
                {/* Photo container */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden border border-primary/10 duotone-green shadow-md">
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded bg-bone/90 glassmorphism text-[10px] uppercase font-bold tracking-widest text-primary font-sans border border-primary/10">
                    {leader.office}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-gold font-bold">
                    {leader.role}
                  </span>
                  <h3 className="font-serif text-xl md:text-2xl text-charcoal font-medium group-hover:text-primary transition-colors">
                    {leader.name}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-charcoal/70 leading-relaxed font-light mt-2">
                    {leader.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
