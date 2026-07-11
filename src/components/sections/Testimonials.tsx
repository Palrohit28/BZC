"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "Building Zero Consultants transformed our real estate portfolio strategy. Their energy modeling diagnostics were incredibly detailed, showing us clear paths to EDGE certification that actually reduced construction costs.",
    author: "Rohan Shah",
    position: "VP of Development, Integra Group",
    context: "EDGE & Green Building Advisory",
  },
  {
    quote: "BZC's Scope 1-3 audit was a game-changer for our ESG board reporting. Their science-led analysis gave us the concrete data compliance validation required to satisfy international institutional investors.",
    author: "Amanda Chen",
    position: "Chief Sustainability Officer, Nexa Ltd",
    context: "Corporate ESG Formulation",
  },
  {
    quote: "We partnered with BZC to conduct a Life Cycle Assessment for our new bio-polymer materials. Their rigorous methodology helped us secure building sector acceptance and generate verified EPD certificates.",
    author: "Dr. Kabir Mehta",
    position: "Head of R&D, EcoCore Materials",
    context: "LCA & EPD Issuance",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="py-24 md:py-32 bg-brand-warm-cream border-t border-brand-light-gray relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-bronze/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-emerald" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-brand-forest font-semibold">
              Client Appreciations
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-brand-forest font-medium leading-tight">
            Trusted by operators and innovators <br />
            <span className="italic text-brand-emerald font-normal">delivering verified success.</span>
          </h2>
        </div>

        {/* Carousel Card */}
        <div className="max-w-4xl mx-auto relative bg-brand-warm-white border border-brand-light-gray/80 rounded-3xl p-8 md:p-14 shadow-xl">
          <Quote className="w-14 h-14 text-brand-bronze/10 absolute top-8 left-8" />
          
          <div className="min-h-[220px] md:min-h-[180px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="flex flex-col gap-6 md:gap-8"
              >
                <p className="font-serif text-lg md:text-2xl text-brand-forest leading-relaxed font-light italic">
                  &ldquo;{TESTIMONIALS[currentIndex].quote}&rdquo;
                </p>

                <div>
                  <h4 className="font-serif text-lg font-semibold text-brand-forest">
                    {TESTIMONIALS[currentIndex].author}
                  </h4>
                  <p className="font-sans text-xs text-brand-gray/60 uppercase tracking-wider mt-1">
                    {TESTIMONIALS[currentIndex].position}
                  </p>
                  <span className="inline-block mt-3 px-3 py-1 bg-brand-warm-cream border border-brand-light-gray/60 rounded text-[10px] uppercase tracking-widest font-bold text-brand-forest">
                    {TESTIMONIALS[currentIndex].context}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation Row */}
            <div className="flex items-center justify-between mt-10 pt-8 border-t border-brand-light-gray">
              {/* Index indicators */}
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      currentIndex === idx ? "w-6 bg-brand-forest" : "bg-brand-light-gray"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Arrow controls */}
              <div className="flex gap-3">
                <button
                  onClick={handlePrev}
                  className="w-11 h-11 rounded-full border border-brand-light-gray flex items-center justify-center text-brand-forest hover:bg-brand-forest hover:text-brand-warm-white transition-all duration-300"
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft className="w-4.5 h-4.5" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-11 h-11 rounded-full border border-brand-light-gray flex items-center justify-center text-brand-forest hover:bg-brand-forest hover:text-brand-warm-white transition-all duration-300"
                  aria-label="Next testimonial"
                >
                  <ArrowRight className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
