"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight, Mail, Phone, MapPin, GraduationCap } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-48 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-7xl font-black mb-8 tracking-tighter glow-text">
              Who is <span className="text-vibrant">Abymanyu?</span>
            </h1>
            <div className="space-y-6 text-xl text-slate-300 leading-relaxed font-medium">
              <p>
                Halo! Saya adalah mahasiswa <span className="text-white font-black">Teknik Informatika (Semester 4)</span> yang memiliki gairah besar dalam dunia <span className="text-blue-400 font-black">Digital Business</span>, <span className="text-blue-400 font-black">Sales</span>, dan <span className="text-blue-400 font-black">Digital Marketing</span>.
              </p>
              <p>
                Saya percaya bahwa teknologi terbaik adalah teknologi yang bisa membantu bisnis berkembang. Dengan latar belakang pendidikan IT dan pengalaman kerja di lapangan sebagai Account Executive serta Operasional Logistik, saya memiliki perspektif unik dalam menjembatani antara kebutuhan bisnis dan solusi teknis.
              </p>
              <p>
                Berpengalaman dalam mengelola campaign <span className="text-emerald-400 font-black">Meta Ads</span>, optimasi marketplace, hingga validasi data skala besar yang menuntut akurasi tinggi.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap gap-6">
              <Link href="/contact">
                <Button size="lg" className="h-16 px-10 bg-blue-600 font-black text-xl">Let's Connect</Button>
              </Link>
              <Link href="/resume">
                <Button size="lg" variant="outline" className="h-16 px-10 border-white/20 font-black text-xl hover:bg-white/5">View Resume</Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="glass-card p-12 rounded-[4rem] border-white/5 bg-[#0f172a]/50 relative z-10">
              <h3 className="text-3xl font-black text-white mb-10">Education & Info</h3>
              <div className="space-y-10">
                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-blue-600/20 text-blue-400 rounded-2xl">
                    <GraduationCap size={32} />
                  </div>
                  <div>
                    <h4 className="text-white font-black text-xl">Universitas Harkat Negeri Tegal</h4>
                    <p className="text-slate-400 font-bold">Teknik Informatika (S1) — 2024 - Sekarang</p>
                    <p className="text-blue-400 text-sm font-black mt-2">Kelas Karyawan</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-emerald-600/20 text-emerald-400 rounded-2xl">
                    <MapPin size={32} />
                  </div>
                  <div>
                    <h4 className="text-white font-black text-xl">Location</h4>
                    <p className="text-slate-400 font-bold">Tegal, Jawa Tengah, Indonesia</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-purple-600/20 text-purple-400 rounded-2xl">
                    <Mail size={32} />
                  </div>
                  <div>
                    <h4 className="text-white font-black text-xl">Email</h4>
                    <p className="text-slate-400 font-bold">abymanyunwr03@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background Glow */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-600/20 blur-[120px] rounded-full" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-purple-600/10 blur-[120px] rounded-full" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
