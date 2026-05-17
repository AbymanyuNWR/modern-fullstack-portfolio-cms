"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { 
  BarChart3, 
  Megaphone, 
  ShoppingBag, 
  Truck, 
  Monitor, 
  Briefcase 
} from "lucide-react";

const skillGroups = [
  {
    name: "Sales & Marketing",
    icon: <BarChart3 className="w-5 h-5" />,
    skills: ["Follow-up Pelanggan", "Prospecting", "Persuasive Communication", "Negotiation", "Closing", "Upselling", "Cross-selling", "Customer Handling"],
  },
  {
    name: "Digital Marketing",
    icon: <Megaphone className="w-5 h-5" />,
    skills: ["Social Media Management", "Content Planning", "Meta Ads", "Digital Promotion", "Account Optimization", "Basic Performance Analysis"],
  },
  {
    name: "Marketplace & Admin",
    icon: <ShoppingBag className="w-5 h-5" />,
    skills: ["Data Entry", "Order Management", "Stock Control", "Product Listing", "Payment Confirmation", "Shipping Monitoring", "Customer Success"],
  },
  {
    name: "Operations & Logistics",
    icon: <Truck className="w-5 h-5" />,
    skills: ["Quality Control", "Barcode Scanning", "Inbound/Outbound", "Sorting", "Data Validation", "Labeling", "Inventory Management"],
  },
  {
    name: "Digital Tools & IT",
    icon: <Monitor className="w-5 h-5" />,
    skills: ["MS Office", "Google Workspace", "Canva", "Figma", "CapCut", "Meta Ads Manager", "Teknik Informatika Student"],
  },
  {
    name: "Soft Skills",
    icon: <Briefcase className="w-5 h-5" />,
    skills: ["Communicative", "Detail-Oriented", "Disciplined", "Fast Learner", "Target Driven", "Teamwork", "Problem Solving"],
  },
];

export function SkillSection() {
  return (
    <section className="py-24 md:py-40 px-6 bg-[#020617] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[800px] w-[800px] bg-blue-600/5 blur-[150px] rounded-full" />
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24 space-y-4">
          <div className="w-20 h-1.5 bg-blue-600 rounded-full mx-auto" />
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white">Keahlian & <span className="text-blue-500">Kompetensi</span></h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium">
            Kombinasi kemampuan bisnis, operasional, dan teknologi untuk memberikan solusi terbaik bagi bisnis.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-[#0f172a]/40 border border-white/5 p-10 rounded-[3.5rem] hover:border-blue-500/30 transition-all duration-300 group"
            >
              <div className="flex items-center space-x-5 mb-10">
                <div className="p-4 bg-blue-600/10 text-blue-500 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {group.icon}
                </div>
                <h3 className="text-2xl font-black text-white tracking-tight">{group.name}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="text-[10px] font-black uppercase tracking-widest bg-white/5 border border-white/5 text-slate-300 px-4 py-2.5 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-20 text-center">
          <Link href="/skills">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 border border-white/20 text-white font-black rounded-2xl hover:bg-white/5 transition-colors"
            >
              Lihat Semua Skill
            </motion.button>
          </Link>
        </div>
      </div>
    </section>
  );
}
