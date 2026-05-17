"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Experience", href: "/experience" },
  { name: "Skills", href: "/skills" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-6",
        scrolled ? "py-4" : "py-8"
      )}
    >
      <div className={cn(
        "max-w-6xl mx-auto flex items-center justify-between px-10 py-5 rounded-[2.5rem] border transition-all duration-500",
        scrolled 
          ? "bg-slate-900/80 backdrop-blur-2xl border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]" 
          : "bg-transparent border-transparent"
      )}>
        <Link href="/" className="text-2xl font-black tracking-tighter text-white group">
          Aby<span className="text-blue-500 group-hover:text-cyan-400 transition-colors">NWR</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-xs font-black uppercase tracking-[0.2em] transition-all hover:text-white",
                pathname === link.href ? "text-blue-400 glow-text" : "text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/resume">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 hover:bg-blue-500 text-white font-black px-6 py-2 rounded-xl text-sm transition-colors shadow-lg shadow-blue-500/25 flex items-center justify-center"
            >
              Resume
            </motion.button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-slate-900/95 backdrop-blur-2xl border border-white/10 mt-4 py-10 px-8 rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col space-y-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-2xl font-black tracking-tighter transition-colors",
                    pathname === link.href ? "text-blue-400" : "text-white"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link href="/resume" className="w-full">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="w-full h-16 text-lg font-black bg-blue-600 flex items-center justify-center rounded-2xl text-white shadow-xl"
                >
                  Download CV
                </motion.button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
