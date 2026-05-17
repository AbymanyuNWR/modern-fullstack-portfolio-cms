"use client";

import { motion } from "framer-motion";
import { ProjectShowcase } from "@/components/home/ProjectShowcase";

export default function ProjectsPage() {
  return (
    <div className="pt-48 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <h1 className="text-7xl font-black mb-8 tracking-tighter glow-text">
            Case <span className="text-vibrant">Studies</span>
          </h1>
          <p className="text-2xl text-slate-400 max-w-3xl font-medium leading-relaxed">
            Kumpulan project dan studi kasus yang menunjukkan kemampuan saya dalam sales, digital marketing, dan operasional bisnis.
          </p>
        </motion.div>

        {/* Reuse the ProjectShowcase but we could expand it later */}
        <ProjectShowcase />
      </div>
    </div>
  );
}
