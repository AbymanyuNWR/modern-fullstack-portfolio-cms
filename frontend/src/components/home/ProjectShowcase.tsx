"use client";

import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "Meta Ads Campaign: WiFi Leads",
    category: "Digital Marketing",
    results: "10 ID Pemasangan WiFi",
    problem: "Perusahaan membutuhkan calon pelanggan baru untuk pemasangan WiFi dengan budget minimal.",
    action: "Membuat konten promosi dan menjalankan Meta Ads dengan budget Rp100.000 selama 4 hari.",
    tools: ["Meta Ads", "Copywriting", "Lead Generation"],
  },
  {
    title: "Social Media Growth 0 to 1K+",
    category: "Social Media",
    results: "1.000+ Followers",
    problem: "Akun media sosial baru perlu dibangun brand awareness-nya dari nol.",
    action: "Konsistensi konten, aktivitas promosi harian, dan optimasi profil akun.",
    tools: ["Content Planning", "Analytics", "Instagram"],
  },
  {
    title: "High-Scale Logistics Validation",
    category: "Logistics Operations",
    results: "1.500+ Paket/Hari",
    problem: "Volume paket yang tinggi membutuhkan validasi cepat dan akurat untuk mencegah delay.",
    action: "Operasional quality control, scanning barcode, dan sortir barang skala besar.",
    tools: ["Quality Control", "Barcode Scanner", "Data Validation"],
  },
  {
    title: "Marketplace Operations Admin",
    category: "E-Commerce",
    results: "Responsive & Organized Shop",
    problem: "Toko membutuhkan pengelolaan pesanan, stok, dan customer service yang terintegrasi.",
    action: "Manajemen pesanan, stok, harga, dan monitoring pengiriman harian.",
    tools: ["Shopee Admin", "Inventory Management", "Customer Service"],
  },
];

export function ProjectShowcase() {
  return (
    <section className="py-24 md:py-40 px-6 bg-[#020617]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="space-y-4">
            <div className="w-16 h-1.5 bg-blue-600 rounded-full" />
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter">Case <span className="text-blue-500">Studies</span></h2>
            <p className="text-xl text-slate-400 max-w-xl font-medium">Bukan sekadar pengalaman, ini adalah bukti nyata dari hasil pekerjaan yang terukur.</p>
          </div>
          <Link href="/projects">
            <Button variant="outline" className="h-16 px-8 border-white/10 text-white font-black rounded-2xl hover:bg-white/5 transition-all">
              Lihat Semua Project
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="glass-card h-full flex flex-col group card-hover-premium overflow-hidden p-0 rounded-[3.5rem] border-white/5 bg-[#0f172a]/40">
                <div className="p-8 md:p-12 flex-grow space-y-10">
                  <div className="flex items-center justify-between">
                    <span className="bg-blue-600/10 border border-blue-500/20 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-blue-400">
                      {project.category}
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-white text-[10px] font-black uppercase tracking-widest">
                        {project.results}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-black text-white group-hover:text-blue-500 transition-colors tracking-tighter leading-tight">
                    {project.title}
                  </h3>
                  
                  <div className="space-y-8">
                    <div className="flex space-x-6">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-blue-600 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                        <div className="flex-grow w-px bg-gradient-to-b from-blue-600/50 to-transparent mt-2" />
                      </div>
                      <div className="pb-2">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-2">The Problem</h4>
                        <p className="text-lg text-slate-200 font-bold leading-relaxed">{project.problem}</p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-6">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                        <div className="flex-grow w-px bg-gradient-to-b from-emerald-500/50 to-transparent mt-2" />
                      </div>
                      <div className="pb-2">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mb-2">The Action</h4>
                        <p className="text-lg text-slate-200 font-bold leading-relaxed">{project.action}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-8 md:px-12 py-8 bg-white/5 border-t border-white/5 flex flex-wrap items-center justify-between gap-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool, i) => (
                      <span key={i} className="text-[9px] font-black text-slate-400 uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <Link href="/projects" className="w-full sm:w-auto">
                    <Button variant="ghost" className="p-0 h-auto text-blue-500 font-black hover:text-white transition-colors flex items-center group/btn">
                      View Case Study
                      <ArrowUpRight size={18} className="ml-2 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
