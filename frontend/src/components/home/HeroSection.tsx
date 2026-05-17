"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function HeroSection() {

  return (
    <section className="min-h-screen pt-32 pb-20 px-6 flex items-center relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 w-full h-full -z-20 bg-[#020617]" />
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-10"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-3 px-5 py-2 bg-blue-600/10 border border-blue-500/20 rounded-full"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">Digital Business Specialist</span>
              </motion.div>

              <h1 className="text-7xl md:text-9xl font-black leading-[0.85] tracking-tighter text-white">
                Hi, I'm <br />
                <span className="text-blue-500 glow-text">Abymanyu</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-300 max-w-xl font-medium leading-relaxed">
                Helping businesses scale through <span className="text-white font-black underline decoration-blue-500 decoration-4 underline-offset-8">Sales Optimization</span>, Digital Marketing, and Smart Technology.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              <Link href="/projects">
                <Button size="lg" className="h-20 px-12 text-xl font-black bg-blue-600 hover:bg-blue-500 rounded-[2rem] shadow-2xl shadow-blue-500/40">
                  Explore Projects
                  <ArrowRight className="ml-4" size={24} />
                </Button>
              </Link>
              <Link href="/resume">
                <Button size="lg" variant="outline" className="h-20 px-12 text-xl font-black border-white/10 hover:bg-white/5 rounded-[2rem] text-white">
                  Download CV
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:col-span-5 relative flex justify-center items-center h-full min-h-[500px]"
          >
            {/* Main Image Container */}
            <div className="relative w-full max-w-[480px] aspect-[4/5] group">
              {/* Photo */}
              <div className="absolute inset-0 z-10 overflow-hidden rounded-[4rem]">
                <img 
                  src="/pp2.png" 
                  alt="Abymanyu NWR" 
                  className="w-full h-full object-cover object-top scale-110 group-hover:scale-105 transition-transform duration-1000"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target.src.endsWith('.png')) target.src = '/pp2.jpg';
                  }}
                />
                {/* Fade-out Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-80" />
              </div>

              {/* Floating Badges - Super Precise Positioning */}
              <Link href="/experience">
                <motion.div 
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-6 -left-12 z-20 bg-blue-600 p-8 rounded-[3rem] shadow-2xl border border-blue-400/50 cursor-pointer hover:bg-blue-500 transition-all"
                >
                  <div className="text-4xl font-black text-white tracking-tighter">1.500+</div>
                  <div className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-100 mt-1">Paket Validasi</div>
                </motion.div>
              </Link>

              <Link href="/projects">
                <motion.div 
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -right-12 z-20 bg-[#0f172a] p-8 rounded-[3rem] shadow-2xl border border-white/10 cursor-pointer hover:border-blue-500/50 transition-all"
                >
                  <div className="text-4xl font-black text-white tracking-tighter">1.000+</div>
                  <div className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mt-1">Followers</div>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
