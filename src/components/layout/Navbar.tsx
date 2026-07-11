"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, ChevronDown, Building2, Briefcase, Package, Calendar, Award } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu and dropdowns when path changes
  useEffect(() => {
    let active = true;
    const handle = requestAnimationFrame(() => {
      if (active) {
        setIsMobileMenuOpen(false);
        setOpenDropdown(null);
      }
    });
    return () => {
      active = false;
      cancelAnimationFrame(handle);
    };
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#") || href.includes("#")) {
      const parts = href.split("#");
      const pagePath = parts[0];
      const anchorId = parts[1];

      if (pagePath === "" || pathname === pagePath || (pagePath === "/" && pathname === "/")) {
        e.preventDefault();
        const element = document.getElementById(anchorId);
        if (element) {
          const yOffset = -90;
          const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }
    }
  };

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? "py-4 px-4 sm:px-6 md:px-12"
            : "py-6 px-4 sm:px-6 md:px-16"
        }`}
      >
        <nav
          className={`mx-auto max-w-7xl w-full rounded-xl transition-all duration-500 ${
            isScrolled
              ? "glassmorphism shadow-md py-3 px-4 sm:px-6"
              : "bg-transparent py-4 px-4 border-b border-transparent"
          } flex items-center justify-between`}
        >
          {/* Logo BZC */}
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
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-bone font-serif text-xl font-bold transition-transform duration-300 group-hover:scale-105">
              <span>B</span>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-gold border-2 border-bone group-hover:bg-primary-light transition-colors duration-300" />
            </div>
            <div className="flex flex-col select-none">
              <span className="font-serif text-lg font-semibold tracking-wider text-charcoal leading-none">
                BUILDING ZERO
              </span>
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-primary font-bold leading-none mt-1">
                Consultants
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {/* Home */}
            <Link
              href="/"
              className={`relative font-sans text-xs uppercase tracking-widest font-semibold transition-colors duration-300 py-2 ${
                isActive("/") && pathname === "/" ? "text-primary" : "text-charcoal/70 hover:text-primary"
              }`}
            >
              Home
              {isActive("/") && pathname === "/" && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>

            {/* About Us (with Dropdown) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("about")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className={`flex items-center gap-1 font-sans text-xs uppercase tracking-widest font-semibold transition-colors duration-300 py-2 cursor-pointer ${
                  isActive("/about") ? "text-primary" : "text-charcoal/70 hover:text-primary"
                }`}
              >
                <span>About Us</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-300" style={{ transform: openDropdown === "about" ? "rotate(180deg)" : "rotate(0deg)" }} />
              </button>
              
              <AnimatePresence>
                {openDropdown === "about" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-1 w-52 rounded-xl bg-bone border border-primary/10 shadow-xl py-3 z-50 glassmorphism"
                  >
                    <Link
                      href="/about#leadership"
                      onClick={(e) => handleNavClick(e, "/about#leadership")}
                      className="block px-5 py-2.5 font-sans text-xs uppercase tracking-widest font-medium text-charcoal/80 hover:text-primary hover:bg-sage/40 transition-colors"
                    >
                      Our Leadership
                    </Link>
                    <Link
                      href="/about#approach"
                      onClick={(e) => handleNavClick(e, "/about#approach")}
                      className="block px-5 py-2.5 font-sans text-xs uppercase tracking-widest font-medium text-charcoal/80 hover:text-primary hover:bg-sage/40 transition-colors"
                    >
                      Our Approach
                    </Link>
                    <div className="border-t border-primary/5 my-1 mx-4" />
                    <Link
                      href="/about"
                      className="block px-5 py-2.5 font-sans text-xs uppercase tracking-widest font-semibold text-primary hover:text-primary-hover transition-colors"
                    >
                      Overview Page
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Services (with Dropdown) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("services")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className={`flex items-center gap-1 font-sans text-xs uppercase tracking-widest font-semibold transition-colors duration-300 py-2 cursor-pointer ${
                  isActive("/services") ? "text-primary" : "text-charcoal/70 hover:text-primary"
                }`}
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-300" style={{ transform: openDropdown === "services" ? "rotate(180deg)" : "rotate(0deg)" }} />
              </button>

              <AnimatePresence>
                {openDropdown === "services" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-72 rounded-xl bg-bone border border-primary/10 shadow-xl py-4 z-50 glassmorphism grid grid-cols-1 gap-1"
                  >
                    <Link
                      href="/services/buildings"
                      className="flex items-center gap-3 px-5 py-2.5 font-sans text-xs uppercase tracking-widest font-medium text-charcoal/80 hover:text-primary hover:bg-sage/40 transition-colors"
                    >
                      <Building2 className="w-4 h-4 text-primary shrink-0" />
                      <span>Buildings</span>
                    </Link>
                    <Link
                      href="/services/businesses"
                      className="flex items-center gap-3 px-5 py-2.5 font-sans text-xs uppercase tracking-widest font-medium text-charcoal/80 hover:text-primary hover:bg-sage/40 transition-colors"
                    >
                      <Briefcase className="w-4 h-4 text-primary shrink-0" />
                      <span>Businesses</span>
                    </Link>
                    <Link
                      href="/services/products"
                      className="flex items-center gap-3 px-5 py-2.5 font-sans text-xs uppercase tracking-widest font-medium text-charcoal/80 hover:text-primary hover:bg-sage/40 transition-colors"
                    >
                      <Package className="w-4 h-4 text-primary shrink-0" />
                      <span>Products</span>
                    </Link>
                    <Link
                      href="/services/events"
                      className="flex items-center gap-3 px-5 py-2.5 font-sans text-xs uppercase tracking-widest font-medium text-charcoal/80 hover:text-primary hover:bg-sage/40 transition-colors"
                    >
                      <Calendar className="w-4 h-4 text-primary shrink-0" />
                      <span>Events</span>
                    </Link>
                    <Link
                      href="/services/training"
                      className="flex items-center gap-3 px-5 py-2.5 font-sans text-xs uppercase tracking-widest font-medium text-charcoal/80 hover:text-primary hover:bg-sage/40 transition-colors"
                    >
                      <Award className="w-4 h-4 text-primary shrink-0" />
                      <span>Training & Dev</span>
                    </Link>
                    <div className="border-t border-primary/5 my-1 mx-4" />
                    <Link
                      href="/services"
                      className="block px-5 py-1.5 font-sans text-xs uppercase tracking-widest font-semibold text-primary hover:text-primary-hover text-center"
                    >
                      All Services
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Projects */}
            <Link
              href="/projects"
              className={`relative font-sans text-xs uppercase tracking-widest font-semibold transition-colors duration-300 py-2 ${
                isActive("/projects") ? "text-primary" : "text-charcoal/70 hover:text-primary"
              }`}
            >
              Projects
              {isActive("/projects") && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>

            {/* Contact Us */}
            <Link
              href="/contact"
              className={`relative font-sans text-xs uppercase tracking-widest font-semibold transition-colors duration-300 py-2 ${
                isActive("/contact") ? "text-primary" : "text-charcoal/70 hover:text-primary"
              }`}
            >
              Contact Us
              {isActive("/contact") && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          </div>

          {/* Action Button (Desktop Only) */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-primary text-bone hover:bg-primary-hover transition-all duration-300 font-sans text-xs uppercase tracking-widest font-bold group shadow-sm border border-primary/10"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-primary focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 stroke-[2]" />
            ) : (
              <Menu className="w-6 h-6 stroke-[2]" />
            )}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-4 top-24 z-40 lg:hidden glassmorphism shadow-xl rounded-2xl p-6 flex flex-col gap-6 max-h-[calc(100vh-120px)] overflow-y-auto"
          >
            <div className="flex flex-col gap-3">
              {/* Home */}
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-sans text-xs uppercase tracking-widest font-semibold py-2 border-b border-primary/5 transition-colors duration-300 ${
                  pathname === "/" ? "text-primary pl-2 border-l-2 border-primary" : "text-charcoal/70"
                }`}
              >
                Home
              </Link>

              {/* About Us Header */}
              <div className="flex flex-col gap-1.5 pl-2 py-1">
                <span className="font-sans text-[10px] uppercase tracking-widest font-bold text-primary/60">
                  About Us
                </span>
                <Link
                  href="/about#leadership"
                  onClick={(e) => {
                    setIsMobileMenuOpen(false);
                    handleNavClick(e, "/about#leadership");
                  }}
                  className="font-sans text-xs uppercase tracking-widest font-semibold pl-2 py-1 text-charcoal/70 hover:text-primary"
                >
                  Our Leadership
                </Link>
                <Link
                  href="/about#approach"
                  onClick={(e) => {
                    setIsMobileMenuOpen(false);
                    handleNavClick(e, "/about#approach");
                  }}
                  className="font-sans text-xs uppercase tracking-widest font-semibold pl-2 py-1 text-charcoal/70 hover:text-primary"
                >
                  Our Approach
                </Link>
              </div>

              {/* Services Header */}
              <div className="flex flex-col gap-1.5 pl-2 py-1 border-t border-primary/5">
                <span className="font-sans text-[10px] uppercase tracking-widest font-bold text-primary/60">
                  Services
                </span>
                <Link
                  href="/services/buildings"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-sans text-xs uppercase tracking-widest font-semibold pl-2 py-1 text-charcoal/70 hover:text-primary"
                >
                  Buildings
                </Link>
                <Link
                  href="/services/businesses"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-sans text-xs uppercase tracking-widest font-semibold pl-2 py-1 text-charcoal/70 hover:text-primary"
                >
                  Businesses
                </Link>
                <Link
                  href="/services/products"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-sans text-xs uppercase tracking-widest font-semibold pl-2 py-1 text-charcoal/70 hover:text-primary"
                >
                  Products
                </Link>
                <Link
                  href="/services/events"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-sans text-xs uppercase tracking-widest font-semibold pl-2 py-1 text-charcoal/70 hover:text-primary"
                >
                  Events
                </Link>
                <Link
                  href="/services/training"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-sans text-xs uppercase tracking-widest font-semibold pl-2 py-1 text-charcoal/70 hover:text-primary"
                >
                  Training & Dev
                </Link>
              </div>

              {/* Projects */}
              <Link
                href="/projects"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-sans text-xs uppercase tracking-widest font-semibold py-2 border-t border-primary/5 border-b border-primary/5 transition-colors duration-300 ${
                  pathname.startsWith("/projects") ? "text-primary pl-2 border-l-2 border-primary" : "text-charcoal/70"
                }`}
              >
                Projects
              </Link>

              {/* Contact Us */}
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-sans text-xs uppercase tracking-widest font-semibold py-2 border-b border-primary/5 transition-colors duration-300 ${
                  pathname.startsWith("/contact") ? "text-primary pl-2 border-l-2 border-primary" : "text-charcoal/70"
                }`}
              >
                Contact Us
              </Link>
            </div>
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full justify-center inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-bone hover:bg-primary-hover transition-all duration-300 font-sans text-xs uppercase tracking-widest font-bold text-center border border-primary/10"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
