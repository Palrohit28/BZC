"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal grain-overlay"
    >
      {/* Background Image with Scale motion & Green Duotone Overlay */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1.02, opacity: 0.45 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center z-0 duotone-green"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80')",
        }}
      />

      {/* Dark gradient overlay for typography readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/90 to-charcoal z-10" />

      {/* Architectural grid overlay for premium engineering feel */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(247,245,240,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(247,245,240,0.025)_1px,transparent_1px)] bg-[size:80px_80px] z-10 pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-6 md:px-12 pt-36 pb-20 text-center flex flex-col items-center select-none">
        
        {/* Five Pillars Tagline Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-2 mb-6"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-gold" />
          <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.35em] text-gold font-bold">
            Five Pillars. One Partner.
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-gold" />
        </motion.div>

        {/* Large BZC watermark in background */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.1 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[55%] font-serif text-[18vw] font-bold text-bone pointer-events-none z-0 tracking-widest hidden md:block"
        >
          BZC
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-serif text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-bone font-medium max-w-5xl leading-[1.1] tracking-tight mb-8"
        >
          Impact with Purpose and <span className="text-gold italic font-normal">Prosperity.</span>
        </motion.h1>

        {/* Subheading / Positioning statement */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-sans text-sm sm:text-base md:text-lg text-bone/70 max-w-3xl leading-relaxed mb-12 font-light"
        >
          Integrated sustainability consulting delivering comprehensive solutions across buildings, businesses, products, events and people.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center w-full sm:w-auto"
        >
          <a
            href="#services"
            onClick={(e) => handleScrollTo(e, "services")}
            className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-bone hover:bg-primary-hover transition-all duration-300 font-sans text-xs uppercase tracking-widest font-bold shadow-lg shadow-black/30 border border-primary/20 group"
          >
            <span>Explore Our Services</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, "contact")}
            className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-bone/20 text-bone hover:bg-bone/10 hover:border-bone/40 transition-all duration-300 font-sans text-xs uppercase tracking-widest font-semibold"
          >
            <span>Contact Us</span>
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none hidden md:flex"
        >
          <span className="font-sans text-[9px] uppercase tracking-widest text-bone/40 font-medium">
            Scroll to uncover
          </span>
          <motion.div
            animate={{
              y: [0, 6, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-8 h-8 rounded-full border border-bone/10 flex items-center justify-center text-gold"
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
