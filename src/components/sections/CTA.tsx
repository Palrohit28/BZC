"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Send, CheckCircle2 } from "lucide-react";

export default function CTA() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    org: "",
    pillar: "Buildings",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      alert("Please fill out all required fields.");
      return;
    }
    setIsSubmitting(true);
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-brand-forest text-brand-warm-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-emerald/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-bronze/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid overlay for precision look */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:80px_80px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          
          {/* Info Side (5 columns on desktop) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-bronze" />
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-brand-bronze font-semibold">
                Engagement & Inquiries
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl text-brand-warm-white font-medium leading-tight">
              Begin your path to <span className="italic text-brand-emerald-light font-normal">Zero.</span>
            </h2>
            <p className="font-sans text-sm text-brand-warm-white/70 leading-relaxed font-light mb-4">
              Connect with our advisory leads to discuss green certifications, corporate carbon modeling, or capacity training programs.
            </p>

            {/* Direct contact indicators */}
            <div className="flex flex-col gap-4 border-t border-brand-warm-white/10 pt-6">
              <div className="flex items-start gap-3 text-sm text-brand-warm-white/80">
                <Mail className="w-5 h-5 text-brand-bronze mt-0.5 shrink-0" />
                <div>
                  <span className="font-serif block font-medium">Inquiry Mailbox</span>
                  <a href="mailto:office@buildingzero.net" className="font-sans text-xs text-brand-warm-white/60 hover:text-brand-emerald-light transition-colors mt-1 block">
                    office@buildingzero.net
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3 text-sm text-brand-warm-white/80 mt-2">
                <Phone className="w-5 h-5 text-brand-bronze mt-0.5 shrink-0" />
                <div>
                  <span className="font-serif block font-medium">Direct Advisory Call</span>
                  <div className="font-sans text-xs text-brand-warm-white/60 mt-1 flex flex-col gap-1">
                    <span>India: +91 99134 04043</span>
                    <span>Canada: +1 (778) 847-0237</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side (7 columns on desktop) */}
          <div className="lg:col-span-7">
            <div className="p-8 md:p-10 rounded-3xl glassmorphism-dark border border-brand-warm-white/10 relative">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="inquiry-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="form-name" className="font-sans text-[10px] uppercase tracking-widest text-brand-warm-white/50 font-bold">
                          Your Name *
                        </label>
                        <input
                          id="form-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          className="w-full bg-brand-forest-dark/40 border border-brand-warm-white/10 rounded-lg px-4 py-3 text-brand-warm-white text-sm focus:outline-none focus:border-brand-emerald transition-colors"
                          placeholder="e.g. Ar. Jiyan Pattharwala"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="form-email" className="font-sans text-[10px] uppercase tracking-widest text-brand-warm-white/50 font-bold">
                          Email Address *
                        </label>
                        <input
                          id="form-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="w-full bg-brand-forest-dark/40 border border-brand-warm-white/10 rounded-lg px-4 py-3 text-brand-warm-white text-sm focus:outline-none focus:border-brand-emerald transition-colors"
                          placeholder="e.g. client@integra.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="form-org" className="font-sans text-[10px] uppercase tracking-widest text-brand-warm-white/50 font-bold">
                          Organization
                        </label>
                        <input
                          id="form-org"
                          type="text"
                          value={formState.org}
                          onChange={(e) => setFormState({ ...formState, org: e.target.value })}
                          className="w-full bg-brand-forest-dark/40 border border-brand-warm-white/10 rounded-lg px-4 py-3 text-brand-warm-white text-sm focus:outline-none focus:border-brand-emerald transition-colors"
                          placeholder="e.g. Integra Developers"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="form-pillar" className="font-sans text-[10px] uppercase tracking-widest text-brand-warm-white/50 font-bold">
                          Advisory Service Area
                        </label>
                        <select
                          id="form-pillar"
                          value={formState.pillar}
                          onChange={(e) => setFormState({ ...formState, pillar: e.target.value })}
                          className="w-full bg-brand-forest-dark border border-brand-warm-white/10 rounded-lg px-4 py-3 text-brand-warm-white text-sm focus:outline-none focus:border-brand-emerald transition-colors appearance-none"
                        >
                          <option value="Buildings">Buildings (EDGE, LEED, IGBC)</option>
                          <option value="Businesses">Businesses (ESG, Carbon Accounting)</option>
                          <option value="Products">Products (LCA, EPD)</option>
                          <option value="Events">Events (Carbon-Neutral Event Plan)</option>
                          <option value="Training">Training & Development</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="form-msg" className="font-sans text-[10px] uppercase tracking-widest text-brand-warm-white/50 font-bold">
                        Detailed Project Requirements *
                      </label>
                      <textarea
                        id="form-msg"
                        required
                        rows={4}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full bg-brand-forest-dark/40 border border-brand-warm-white/10 rounded-lg px-4 py-3 text-brand-warm-white text-sm focus:outline-none focus:border-brand-emerald transition-colors resize-none"
                        placeholder="Detail your goals, timelines, and asset locations..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full justify-center inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-brand-bronze text-brand-warm-white hover:bg-brand-bronze-light transition-all duration-300 font-sans text-xs uppercase tracking-widest font-bold disabled:opacity-50"
                    >
                      <span>{isSubmitting ? "Sending Request..." : "Submit Proposal Inquire"}</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-10 text-center"
                  >
                    <CheckCircle2 className="w-16 h-16 text-brand-emerald-light mb-6" />
                    <h3 className="font-serif text-2xl font-medium text-brand-warm-white mb-2">
                      Proposal Submitted Successfully
                    </h3>
                    <p className="font-sans text-sm text-brand-warm-white/60 max-w-sm leading-relaxed mb-6 font-light">
                      Thank you for contacting Building Zero Consultants. Our lead advisory expert will review your materials and contact you within 24 business hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2 border border-brand-warm-white/20 rounded-lg text-xs uppercase tracking-wider hover:bg-brand-warm-white/10"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
