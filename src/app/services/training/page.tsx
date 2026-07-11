"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Award, Users, BookOpen, GraduationCap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function TrainingServicePage() {
  const offerings = [
    {
      title: "Executive & Director Alignment Workshops",
      desc: "Immersive workshops designed to align leadership teams on ESG market developments, climate-governance requirements, and high-level corporate net-zero roadmaps.",
      icon: Users,
    },
    {
      title: "Professional Credentials Preparation",
      desc: "Delivering structural learning pathways for mechanical engineers, project developers, and architects preparing for official EDGE, LEED, and IGBC credential examinations.",
      icon: GraduationCap,
    },
    {
      title: "Customized Corporate Capacity Building",
      desc: "Build internal competencies around carbon ledger operations, Scope 1-3 audit collections, material selection, and sustainable property management techniques.",
      icon: BookOpen,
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
                <Award className="w-5 h-5" />
              </div>
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold">
                Pillar 05
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl text-charcoal font-medium leading-tight">
              Training & <span className="text-primary italic font-normal">Capacity Building.</span>
            </h1>
            <p className="font-sans text-sm md:text-base text-charcoal/70 leading-relaxed font-light">
              We empower organizations to establish baseline sustainable skills. By educating executive decision-makers and upskilling technical managers on energy simulation systems, ESG compliance ledgers, and certification frameworks, BZC ensures long-term capacity.
            </p>
          </div>
          <div className="lg:col-span-5 aspect-[4/3] relative rounded-xl overflow-hidden duotone-green shadow-lg border border-primary/10">
            <Image
              src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80"
              alt="Premium educational workshop for professionals"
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
