"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock } from "lucide-react";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.firstName || !formState.lastName || !formState.email || !formState.message) {
      alert("Please fill out all required fields.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <div className="pt-24 min-h-screen bg-bone">
      {/* Page Header */}
      <section className="py-20 border-b border-primary/10 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10 flex flex-col gap-6 max-w-3xl">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary font-bold">
              Contact BZC
            </span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl text-charcoal font-medium leading-[1.1] tracking-tight">
            Initiate your path to <span className="text-primary italic font-normal">performance.</span>
          </h1>
          <p className="font-sans text-sm md:text-base text-charcoal/70 leading-relaxed font-light mt-4">
            Connect with our advisory coordinators in Surat, India or Vancouver, Canada to discuss green building certifications, enterprise ESG strategy, lifecycle analysis, or technical capacity building.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-24 md:py-32 bg-sage/20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start">
            
            {/* Left: Office Coordinates */}
            <div className="lg:col-span-5 flex flex-col gap-10">
              <div className="flex flex-col gap-3">
                <span className="font-sans text-[10px] uppercase tracking-widest text-gold font-bold">
                  Locations
                </span>
                <h2 className="font-serif text-2xl md:text-3xl text-charcoal font-medium">
                  Global Hubs
                </h2>
              </div>

              {/* India Hub Card */}
              <div className="p-8 rounded-xl bg-bone border border-primary/10 shadow-sm flex flex-col gap-5">
                <h3 className="font-serif text-xl text-charcoal font-semibold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  India Core Office
                </h3>
                <div className="flex flex-col gap-4 text-xs md:text-sm text-charcoal/70 font-sans font-light">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
                    <span>Surat, Gujarat, India</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4.5 h-4.5 text-primary shrink-0" />
                    <a href="tel:+919913404043" className="hover:text-primary transition-colors">
                      +91 99134 04043
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4.5 h-4.5 text-primary shrink-0" />
                    <a href="mailto:office@buildingzero.net" className="hover:text-primary transition-colors">
                      office@buildingzero.net
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5 mt-2 pt-4 border-t border-primary/5">
                    <Clock className="w-4.5 h-4.5 text-gold shrink-0" />
                    <span>09:00 - 18:00 IST | Mon - Fri</span>
                  </div>
                </div>
              </div>

              {/* Canada Hub Card */}
              <div className="p-8 rounded-xl bg-bone border border-primary/10 shadow-sm flex flex-col gap-5">
                <h3 className="font-serif text-xl text-charcoal font-semibold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-gold" />
                  Canada Core Office
                </h3>
                <div className="flex flex-col gap-4 text-xs md:text-sm text-charcoal/70 font-sans font-light">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
                    <span>Vancouver, BC, Canada</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4.5 h-4.5 text-primary shrink-0" />
                    <a href="tel:+17788470237" className="hover:text-primary transition-colors">
                      +1 778 847 0237
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4.5 h-4.5 text-primary shrink-0" />
                    <a href="mailto:office@buildingzero.net" className="hover:text-primary transition-colors">
                      office@buildingzero.net
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5 mt-2 pt-4 border-t border-primary/5">
                    <Clock className="w-4.5 h-4.5 text-gold shrink-0" />
                    <span>09:00 - 17:00 PST | Mon - Fri</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Premium Form Container */}
            <div className="lg:col-span-7 w-full">
              <div className="p-8 md:p-12 rounded-xl bg-bone border border-primary/10 shadow-md">
                <div className="mb-8">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-gold font-bold block mb-1">
                    Engagement form
                  </span>
                  <h3 className="font-serif text-2xl text-charcoal font-medium">
                    Submit Project Inquiry
                  </h3>
                </div>

                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.form
                      key="contact-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-6"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label htmlFor="firstName" className="font-sans text-[10px] uppercase tracking-widest text-primary font-bold">
                            First Name *
                          </label>
                          <input
                            id="firstName"
                            type="text"
                            required
                            value={formState.firstName}
                            onChange={(e) => setFormState({ ...formState, firstName: e.target.value })}
                            className="w-full bg-sage/10 border border-primary/10 rounded-lg px-4 py-3 text-charcoal text-sm focus:outline-none focus:border-primary transition-colors"
                            placeholder="Jiyan"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label htmlFor="lastName" className="font-sans text-[10px] uppercase tracking-widest text-primary font-bold">
                            Last Name *
                          </label>
                          <input
                            id="lastName"
                            type="text"
                            required
                            value={formState.lastName}
                            onChange={(e) => setFormState({ ...formState, lastName: e.target.value })}
                            className="w-full bg-sage/10 border border-primary/10 rounded-lg px-4 py-3 text-charcoal text-sm focus:outline-none focus:border-primary transition-colors"
                            placeholder="Pattharwala"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="font-sans text-[10px] uppercase tracking-widest text-primary font-bold">
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="w-full bg-sage/10 border border-primary/10 rounded-lg px-4 py-3 text-charcoal text-sm focus:outline-none focus:border-primary transition-colors"
                          placeholder="j.pattharwala@buildingzero.net"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="message" className="font-sans text-[10px] uppercase tracking-widest text-primary font-bold">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          required
                          rows={6}
                          value={formState.message}
                          onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                          className="w-full bg-sage/10 border border-primary/10 rounded-lg px-4 py-3 text-charcoal text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                          placeholder="Tell us about your asset scale, carbon strategy objectives, and general schedule timelines..."
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full justify-center inline-flex items-center gap-2 px-6 py-4 rounded-lg bg-primary text-bone hover:bg-primary-hover transition-all duration-300 font-sans text-xs uppercase tracking-widest font-bold disabled:opacity-50"
                      >
                        <span>{isSubmitting ? "Sending..." : "Submit Inquiry"}</span>
                        <Send className="w-4 h-4" />
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-12 text-center"
                    >
                      <CheckCircle2 className="w-16 h-16 text-primary mb-6" />
                      <h3 className="font-serif text-2xl font-medium text-charcoal mb-2">
                        Inquiry Submitted Successfully
                      </h3>
                      <p className="font-sans text-sm text-charcoal/60 max-w-sm leading-relaxed mb-6 font-light">
                        We have logged your sustainable advisory inquiry. An account partner from the respective Surat or Vancouver hub will contact you shortly.
                      </p>
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="px-6 py-2 border border-primary/20 rounded-lg text-xs uppercase tracking-wider hover:bg-primary/10 transition-colors"
                      >
                        Submit Another Inquiry
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
