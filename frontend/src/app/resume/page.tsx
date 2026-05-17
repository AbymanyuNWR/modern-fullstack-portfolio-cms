"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Download, FileText, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ResumePage() {
  return (
    <div className="pt-48 pb-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-7xl font-black mb-8 tracking-tighter glow-text">
            My <span className="text-vibrant">Resume</span>
          </h1>
          <p className="text-2xl text-slate-400 font-medium leading-relaxed">
            Lihat CV online atau unduh versi PDF untuk detail lebih lengkap.
          </p>
        </motion.div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <motion.a
            href="/CV_Abymanyu_NWR.pdf"
            download
            whileHover={{ y: -10 }}
            className="glass-card p-12 rounded-[3rem] border-blue-500/20 bg-blue-500/5 text-center group"
          >
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-blue-600/20 group-hover:scale-110 transition-transform">
              <Download size={40} className="text-white" />
            </div>
            <h3 className="text-3xl font-black text-white mb-4">Unduh PDF</h3>
            <p className="text-slate-400 font-bold mb-8 text-lg italic">Versi terbaru Mei 2026</p>
            <Button variant="primary" className="w-full h-16 text-lg font-black bg-blue-600">Download Sekarang</Button>
          </motion.a>

          <Link href="/contact">
            <motion.div
              whileHover={{ y: -10 }}
              className="glass-card p-12 rounded-[3rem] border-white/5 bg-white/5 text-center group cursor-pointer"
            >
              <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-vibrant/20 transition-colors">
                <FileText size={40} className="text-white" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4">Hubungi Saya</h3>
              <p className="text-slate-400 font-bold mb-8 text-lg">Diskusikan peluang kerja sama</p>
              <Button variant="outline" className="w-full h-16 text-lg font-black border-white/20 hover:bg-white/10 text-white">Contact Me</Button>
            </motion.div>
          </Link>
        </div>

        {/* Experience Summary */}
        <div className="glass-card p-16 rounded-[4rem]">
          <h2 className="text-4xl font-black text-white mb-12 flex items-center">
            <span className="w-12 h-2 bg-blue-600 rounded-full mr-6" />
            Ringkasan Profil
          </h2>
          <div className="space-y-10 text-xl text-slate-300 leading-relaxed font-medium">
            <p>
              Mahasiswa <span className="text-white font-black">Teknik Informatika (Semester 4)</span> dengan pengalaman solid di bidang <span className="text-blue-400 font-black">Account Executive</span> dan <span className="text-blue-400 font-black">Digital Marketing</span>.
            </p>
            <p>
              Berhasil mengelola operasional logistik harian dengan validasi hingga <span className="text-white font-black italic">1.500+ paket</span> dan mengoptimalkan media sosial hingga mencapai <span className="text-white font-black italic">1.000+ followers</span>.
            </p>
            <p>
              Memiliki keahlian dalam <span className="text-cyan-400 font-black">Meta Ads</span>, pengelolaan marketplace, dan strategi follow-up pelanggan untuk mencapai target penjualan.
            </p>
          </div>
          <div className="mt-16 pt-16 border-t border-white/5 flex justify-between items-center">
             <Link href="/experience" className="group text-white font-black text-xl flex items-center hover:text-blue-400 transition-colors">
               Lihat Pengalaman Lengkap <ArrowRight className="ml-4 group-hover:translate-x-2 transition-transform" />
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
