"use client";

import { motion } from "framer-motion";
import { ExperienceTimeline } from "@/components/home/ExperienceTimeline";

export default function ExperiencePage() {
  return (
    <div className="pt-48 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <h1 className="text-7xl font-black mb-8 tracking-tighter glow-text">
            Work <span className="text-vibrant">Experience</span>
          </h1>
          <p className="text-2xl text-slate-400 max-w-3xl font-medium leading-relaxed">
            Perjalanan karier saya dalam membangun pertumbuhan bisnis melalui eksekusi sales dan operasional yang presisi.
          </p>
        </motion.div>

        <ExperienceTimeline />
      </div>
    </div>
  );
}
