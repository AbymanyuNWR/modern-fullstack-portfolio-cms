"use client";

import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Briefcase } from "lucide-react";
import Link from "next/link";

const experiences = [
  {
    title: "Account Executive",
    company: "Mora Republic",
    period: "Desember 2024 - Mei 2025",
    description: "Melakukan follow-up calon pelanggan, menjelaskan layanan, mengelola media sosial, dan menjalankan promosi digital.",
    achievements: [
      "Mengelola akun media sosial dari 0 hingga 1.000+ followers.",
      "Menjalankan Meta Ads Rp100rb/4 hari yang menghasilkan 10 ID pemasangan WiFi.",
    ],
    skills: ["Meta Ads", "Social Media Management", "Customer Follow-up", "Closing"],
  },
  {
    title: "Operator",
    company: "SPX Shopee Express",
    period: "September 2025 - Mei 2026",
    description: "Bertanggung jawab dalam validasi data paket, scanning barcode, inbound, outbound, sortir, dan pelabelan barang.",
    achievements: [
      "Menyelesaikan validasi lebih dari 1.500 paket per hari dengan tingkat ketelitian tinggi.",
    ],
    skills: ["Logistics", "Inventory Management", "Quality Control", "Data Validation"],
  },
  {
    title: "Sales Counter",
    company: "PT Dew Weter Filter",
    period: "Juni 2024 - November 2024",
    description: "Melayani pelanggan, memberikan informasi produk, membantu proses pembelian, dan menjaga display produk.",
    achievements: [
      "Meningkatkan penjualan melalui strategi upselling serta cross-selling.",
    ],
    skills: ["Upselling", "Customer Service", "Sales Strategy", "Product Display"],
  },
  {
    title: "Admin Marketplace",
    company: "Ivory Clothing Shop",
    period: "Mei 2024 - Juni 2024",
    description: "Mengelola pesanan, stok produk, harga, deskripsi, listing marketplace, dan menangani pertanyaan pelanggan.",
    achievements: [
      "Menjaga operasional marketplace tetap rapi dan responsif.",
    ],
    skills: ["Marketplace Admin", "Order Management", "Stock Control", "Customer Handling"],
  },
];

export function ExperienceTimeline() {
  return (
    <section className="py-24 md:py-40 px-6 bg-[#020617] relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-24 space-y-4">
          <div className="w-20 h-1.5 bg-blue-600 rounded-full mx-auto" />
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter">Pengalaman <span className="text-blue-500">Kerja</span></h2>
          <p className="text-xl text-slate-400 font-medium">Perjalanan profesional saya di bidang sales, marketing, dan operasional.</p>
        </div>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600 via-white/10 to-transparent -translate-x-1/2 hidden md:block" />
          
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`mb-24 md:mb-32 flex flex-col md:flex-row items-start md:items-center w-full ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Point on the line */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-blue-600 border-4 border-[#020617] -translate-x-1/2 z-10 shadow-[0_0_20px_rgba(59,130,246,0.8)] hidden md:block" />
              
              <div className="w-full md:w-[45%]">
                <Card className="glass-card p-8 md:p-12 border-white/5 bg-[#0f172a]/40 card-hover-premium rounded-[3.5rem] relative group overflow-hidden">
                  <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-20 transition-opacity">
                    <Briefcase size={80} />
                  </div>
                  
                  <div className="space-y-8 relative z-10">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-4 block">
                        {exp.period}
                      </span>
                      <h3 className="text-3xl md:text-4xl font-black text-white tracking-tighter mb-2 leading-tight">{exp.title}</h3>
                      <div className="flex items-center text-slate-400 font-black text-sm uppercase tracking-widest">
                        {exp.company}
                      </div>
                    </div>
                    
                    <p className="text-lg text-slate-300 leading-relaxed font-medium italic">
                      "{exp.description}"
                    </p>
                    
                    <ul className="space-y-4">
                      {exp.achievements.map((ach, i) => (
                        <li key={i} className="flex items-start text-sm text-white font-bold bg-white/5 p-4 rounded-2xl border border-white/5">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 mr-3 shrink-0" />
                          {ach}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
                      {exp.skills.map((skill, i) => (
                        <span key={i} className="text-[9px] font-black text-slate-400 uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/experience">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-blue-600 text-white font-black rounded-2xl shadow-2xl shadow-blue-500/30 hover:bg-blue-500 transition-colors"
            >
              Lihat Pengalaman Lengkap
            </motion.button>
          </Link>
        </div>
      </div>
    </section>
  );
}
