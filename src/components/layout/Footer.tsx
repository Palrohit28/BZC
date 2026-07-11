"use client";

import { usePathname, useRouter } from "next/navigation";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <footer className="bg-charcoal text-bone/80 pt-20 pb-10 border-t border-primary/10 relative grain-overlay">
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16 border-b border-bone/10">
          
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <Link
              href="/"
              onClick={(e) => {
                e.preventDefault();
                if (pathname === "/") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else {
                  router.push("/");
                }
              }}
              className="flex items-center gap-3 group"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-bone font-serif text-xl font-bold">
                <span>B</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-semibold tracking-wider text-bone leading-none">
                  BUILDING ZERO
                </span>
                <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-gold font-bold leading-none mt-1">
                  Consultants
                </span>
              </div>
            </Link>
            <p className="text-sm text-bone/60 leading-relaxed font-sans max-w-xs font-light">
              Science-led sustainability consulting delivering comprehensive solution integration across buildings, businesses, products, events, and people.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-4 mt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-bone/5 border border-bone/10 flex items-center justify-center text-bone/80 hover:text-gold hover:border-gold hover:bg-bone/10 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-bone/5 border border-bone/10 flex items-center justify-center text-bone/80 hover:text-gold hover:border-gold hover:bg-bone/10 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-bone/5 border border-bone/10 flex items-center justify-center text-bone/80 hover:text-gold hover:border-gold hover:bg-bone/10 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-xs uppercase tracking-widest text-gold font-bold">
              Site Structure
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services Overview", href: "/services" },
                { label: "Projects Portfolio", href: "/projects" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-bone/60 hover:text-gold transition-colors duration-200 flex items-center gap-1 group font-sans font-light"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* India Office Info */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-xs uppercase tracking-widest text-gold font-bold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              India Office
            </h4>
            <div className="flex flex-col gap-4 text-sm text-bone/60 font-sans font-light">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>Surat, Gujarat, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a href="tel:+919913404043" className="hover:text-gold transition-colors">
                  +91 99134 04043
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a href="mailto:office@buildingzero.net" className="hover:text-gold transition-colors">
                  office@buildingzero.net
                </a>
              </div>
            </div>
          </div>

          {/* Canada Office Info */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-xs uppercase tracking-widest text-gold font-bold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Canada Office
            </h4>
            <div className="flex flex-col gap-4 text-sm text-bone/60 font-sans font-light">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span>Vancouver, BC, Canada</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a href="tel:+17788470237" className="hover:text-gold transition-colors">
                  +1 778 847 0237
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a href="mailto:office@buildingzero.net" className="hover:text-gold transition-colors">
                  office@buildingzero.net
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 text-xs text-bone/40 font-sans font-light">
          <p>© {currentYear} Building Zero Consultants. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-gold transition-colors">Our Approach</Link>
            <Link href="/services" className="hover:text-gold transition-colors">Services</Link>
            <Link href="/projects" className="hover:text-gold transition-colors">Projects</Link>
            <Link href="/contact" className="hover:text-gold transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
