"use client";

import { motion } from "framer-motion";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function ContactPage() {
  return (
    <div className="pt-48 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center"
        >
          <h1 className="text-7xl font-black mb-8 tracking-tighter glow-text">
            Let's Work <span className="text-vibrant">Together</span>
          </h1>
          <p className="text-2xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
            Terbuka untuk peluang kerja sama, freelance, atau diskusi seputar digital marketing dan sales.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <ContactCTA />
        </div>
      </div>
    </div>
  );
}
