"use client";

import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";

const TEAM = [
  {
    name: "Ar. Jiyan Pattharwala",
    role: "Founder & CEO",
    title: "Architect & Systems Thinker",
    bio: "Over 8 years of experience directing climate-aligned projects, including India's first certified Green Special Economic Zone and multiple IGBC Platinum developments.",
    tags: ["Climate Architecture", "Net-Zero Planning", "IGBC AP"],
    initials: "JP",
  },
  {
    name: "Binoy Pattharwala",
    role: "Associate Partner",
    title: "Head of Corporate Sustainability & Communications",
    bio: "Spearheads corporate carbon reporting audits, scope footprints diagnostics, and client-facing sustainability framework delivery across India and Canada.",
    tags: ["ESG Reporting", "Carbon Accounting", "Communications"],
    initials: "BP",
  },
  {
    name: "Mohammed Khumri",
    role: "Associate Partner",
    title: "Head of Green Buildings",
    bio: "Mechanical engineer specializing in whole-building energy performance, low-carbon building audits, thermal comfort simulation, and EDGE certification delivery.",
    tags: ["Energy Simulation", "EDGE Auditor", "HVAC Optimization"],
    initials: "MK",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 md:py-32 bg-brand-warm-cream border-t border-brand-light-gray relative overflow-hidden">
      {/* Visual top highlighting */}
      <div className="absolute top-0 left-1/4 w-[350px] h-[350px] bg-brand-emerald/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-emerald" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-brand-forest font-semibold">
              Leadership Team
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-brand-forest font-medium leading-tight">
            Multi-disciplinary experts <br />
            <span className="italic text-brand-emerald font-normal">leading with technical rigor.</span>
          </h2>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM.map((member, index) => {
            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="group p-8 rounded-2xl bg-brand-warm-white border border-brand-light-gray/80 hover:border-brand-forest/20 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Premium portrait representation using Initials badge with luxury framing */}
                  <div className="relative w-20 h-20 rounded-full bg-brand-forest text-brand-warm-white flex items-center justify-center font-serif text-2xl font-bold mb-8 border-2 border-brand-bronze-light shadow-md shadow-brand-forest/10 group-hover:scale-105 transition-transform duration-300">
                    <span>{member.initials}</span>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-brand-emerald border-2 border-brand-warm-white flex items-center justify-center text-[10px] text-white">
                      ✓
                    </div>
                  </div>

                  {/* Profile info */}
                  <h3 className="font-serif text-2xl font-medium text-brand-forest leading-tight mb-1">
                    {member.name}
                  </h3>
                  <p className="font-sans text-xs uppercase tracking-widest text-brand-bronze font-bold mb-2">
                    {member.role}
                  </p>
                  <p className="font-sans text-xs text-brand-gray/60 italic mb-5 leading-tight">
                    {member.title}
                  </p>
                  <p className="font-sans text-sm text-brand-gray/90 leading-relaxed font-light mb-6">
                    {member.bio}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {member.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded bg-brand-warm-cream text-brand-forest font-sans text-[10px] uppercase tracking-wider font-semibold border border-brand-light-gray/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card footer links */}
                <div className="border-t border-brand-light-gray/60 pt-4 flex items-center gap-4">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-gray/60 hover:text-brand-forest transition-colors duration-200"
                    aria-label={`${member.name} LinkedIn`}
                  >
                    <Linkedin className="w-4.5 h-4.5" />
                  </a>
                  <a
                    href={`mailto:office@buildingzero.net`}
                    className="text-brand-gray/60 hover:text-brand-forest transition-colors duration-200"
                    aria-label={`${member.name} Email`}
                  >
                    <Mail className="w-4.5 h-4.5" />
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
