"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import Logo from "@/components/shared/Logo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Flavours", href: "/flavours" },
  {
    label: "Business",
    href: "#",
    children: [
      { label: "Distributor Program", href: "/distributor" },
      { label: "Retailer Program", href: "/retailer" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  // Only the home page has a full-bleed dark hero behind the navbar.
  // Everywhere else, render the solid (readable) navbar from the top.
  const isHome = pathname === "/";
  const solid = scrolled || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={
        solid
          ? { background: "rgba(255,255,255,0.97)", backdropFilter: "blur(20px)", boxShadow: "0 1px 30px rgba(0,0,0,0.08)", borderBottom: "1px solid rgba(255,107,0,0.12)" }
          : { background: "transparent" }
      }
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="group transition-transform duration-200 hover:scale-[1.03]">
          <Logo variant={solid ?"dark" : "light"} />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) =>
            link.children ? (
              <li key={link.label} className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                  style={{ color: solid ?"#374151" : "rgba(255,255,255,0.9)" }}
                >
                  {link.label}
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-2 w-56 rounded-2xl overflow-hidden"
                      style={{ background: "#fff", boxShadow: "0 8px 40px rgba(0,0,0,0.12)", border: "1px solid rgba(255,107,0,0.1)" }}
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-5 py-3.5 text-sm font-medium transition-colors"
                          style={{ color: "#374151" }}
                          onMouseEnter={e => { (e.target as HTMLElement).style.background = "#FFF7ED"; (e.target as HTMLElement).style.color = "#FF6B00"; }}
                          onMouseLeave={e => { (e.target as HTMLElement).style.background = ""; (e.target as HTMLElement).style.color = "#374151"; }}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 block"
                  style={{ color: solid ?"#374151" : "rgba(255,255,255,0.9)" }}
                >
                  {link.label}
                </Link>
              </li>
            )
          )}
        </ul>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/distributor"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-semibold transition-all duration-200 hover:scale-105"
            style={{ background: "linear-gradient(135deg, #FF6B00, #FFB703)", boxShadow: "0 4px 20px rgba(255,107,0,0.3)" }}
          >
            Become Distributor
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg transition-colors"
            style={{ color: solid ?"#111827" : "#fff" }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            style={{ background: "#fff", borderTop: "1px solid rgba(255,107,0,0.1)", boxShadow: "0 8px 32px rgba(0,0,0,0.1)" }}
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider" style={{ color: "#FF6B00" }}>
                      {link.label}
                    </div>
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-6 py-2.5 text-sm font-medium rounded-lg transition-colors"
                        style={{ color: "#374151" }}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2.5 text-sm font-medium rounded-lg transition-colors"
                    style={{ color: "#374151" }}
                  >
                    {link.label}
                  </Link>
                )
              )}
              <Link
                href="/distributor"
                onClick={() => setMobileOpen(false)}
                className="mt-3 text-center px-5 py-3 rounded-full text-white text-sm font-semibold"
                style={{ background: "linear-gradient(135deg, #FF6B00, #FFB703)" }}
              >
                Become Distributor
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
