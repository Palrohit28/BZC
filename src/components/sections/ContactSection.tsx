"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Send, CheckCircle2, Linkedin, Instagram, Facebook } from "lucide-react";

export default function ContactSection() {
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
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-charcoal text-bone relative overflow-hidden grain-overlay">
      {/* Background gradients for premium contrast */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid line overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(247,245,240,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(247,245,240,0.015)_1px,transparent_1px)] bg-[size:80px_80px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start">
          
          {/* Info Side (5 columns on desktop) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                <span className="font-sans text-xs uppercase tracking-[0.3em] text-gold font-bold">
                  Inquiries
                </span>
              </div>
              <h2 className="font-serif text-3xl md:text-5xl text-bone font-medium leading-tight">
                Contact Us
              </h2>
              <p className="font-sans text-sm md:text-base text-bone/60 leading-relaxed font-light">
                Organizations across global markets trust BZC for technical excellence and measurable sustainability performance. Contact our advisors to begin.
              </p>
            </div>

            {/* Direct contact info */}
            <div className="flex flex-col gap-6 border-t border-bone/10 pt-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 text-gold flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-serif text-xs uppercase tracking-widest text-gold font-bold block mb-1">Email Inquiry</span>
                  <a href="mailto:office@buildingzero.net" className="font-sans text-sm text-bone hover:text-gold transition-colors font-light">
                    office@buildingzero.net
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 text-gold flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col gap-3">
                  <div>
                    <span className="font-serif text-xs uppercase tracking-widest text-gold font-bold block mb-1">India Office</span>
                    <a href="tel:+919913404043" className="font-sans text-sm text-bone hover:text-gold transition-colors font-light">
                      +91 99134 04043
                    </a>
                  </div>
                  <div>
                    <span className="font-serif text-xs uppercase tracking-widest text-gold font-bold block mb-1">Canada Office</span>
                    <a href="tel:+17788470237" className="font-sans text-sm text-bone hover:text-gold transition-colors font-light">
                      +1 778 847 0237
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social handles */}
            <div className="flex items-center gap-4 mt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-bone/5 border border-bone/10 flex items-center justify-center text-bone/60 hover:text-gold hover:border-gold transition-all duration-300"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-bone/5 border border-bone/10 flex items-center justify-center text-bone/60 hover:text-gold hover:border-gold transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-bone/5 border border-bone/10 flex items-center justify-center text-bone/60 hover:text-gold hover:border-gold transition-all duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Form Side (7 columns on desktop) */}
          <div className="lg:col-span-7 w-full">
            <div className="p-8 md:p-10 rounded-2xl glassmorphism-dark border border-bone/10 relative">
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
                        <label htmlFor="firstName" className="font-sans text-[10px] uppercase tracking-widest text-gold font-bold">
                          First Name *
                        </label>
                        <input
                          id="firstName"
                          type="text"
                          required
                          value={formState.firstName}
                          onChange={(e) => setFormState({ ...formState, firstName: e.target.value })}
                          className="w-full bg-bone/5 border border-bone/10 rounded-lg px-4 py-3 text-bone text-sm focus:outline-none focus:border-gold transition-all duration-300"
                          placeholder="e.g. Sarah"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="lastName" className="font-sans text-[10px] uppercase tracking-widest text-gold font-bold">
                          Last Name *
                        </label>
                        <input
                          id="lastName"
                          type="text"
                          required
                          value={formState.lastName}
                          onChange={(e) => setFormState({ ...formState, lastName: e.target.value })}
                          className="w-full bg-bone/5 border border-bone/10 rounded-lg px-4 py-3 text-bone text-sm focus:outline-none focus:border-gold transition-all duration-300"
                          placeholder="e.g. Connor"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="font-sans text-[10px] uppercase tracking-widest text-gold font-bold">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-bone/5 border border-bone/10 rounded-lg px-4 py-3 text-bone text-sm focus:outline-none focus:border-gold transition-all duration-300"
                        placeholder="e.g. s.connor@enterprise.com"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="font-sans text-[10px] uppercase tracking-widest text-gold font-bold">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full bg-bone/5 border border-bone/10 rounded-lg px-4 py-3 text-bone text-sm focus:outline-none focus:border-gold transition-all duration-300 resize-none"
                        placeholder="Describe your inquiry, assets, and project goals..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full justify-center inline-flex items-center gap-2 px-6 py-4 rounded-lg bg-primary text-bone hover:bg-primary-hover transition-all duration-300 font-sans text-xs uppercase tracking-widest font-bold disabled:opacity-50 border border-primary/20"
                    >
                      <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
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
                    <h3 className="font-serif text-2xl font-medium text-bone mb-2">
                      Message Sent Successfully
                    </h3>
                    <p className="font-sans text-sm text-bone/60 max-w-sm leading-relaxed mb-6 font-light">
                      Thank you for contacting Building Zero Consultants. An advisory team member will respond to your inquiry shortly.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2 border border-bone/20 rounded-lg text-xs uppercase tracking-wider hover:bg-bone/10 transition-colors"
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
