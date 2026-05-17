import Link from "next/link";
import { Globe, Briefcase, Camera, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-white/5 py-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 h-[400px] w-full bg-blue-600/5 blur-[120px] rounded-full" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16 items-start">
          <div className="space-y-8">
            <Link href="/" className="text-4xl font-black tracking-tighter text-white block">
              Aby<span className="text-blue-500">NWR</span>
            </Link>
            <p className="text-slate-400 text-lg leading-relaxed font-medium max-w-sm">
              Membangun masa depan bisnis melalui <span className="text-white">teknologi</span> dan <span className="text-white">pemasaran digital</span> yang strategis.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-6">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500">Navigation</h4>
              <nav className="flex flex-col space-y-4">
                {["About", "Projects", "Experience", "Skills"].map((item) => (
                  <Link key={item} href={`/${item.toLowerCase()}`} className="text-sm font-black text-slate-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="space-y-6">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500">Legal</h4>
              <nav className="flex flex-col space-y-4">
                {["Privacy Policy", "Terms of Service"].map((item) => (
                  <Link key={item} href="#" className="text-sm font-black text-slate-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          <div className="space-y-8 lg:text-right">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500">Social Connect</h4>
            <div className="flex space-x-4 lg:justify-end">
              {[
                { icon: <Globe size={20} />, href: "https://abymanyunwr.com" },
                { icon: <Mail size={20} />, href: "mailto:abymanyunwr03@gmail.com" },
              ].map((social, i) => (
                <Link 
                  key={i} 
                  href={social.href} 
                  className="w-12 h-12 flex items-center justify-center bg-white/5 rounded-xl border border-white/5 text-slate-400 hover:text-blue-400 hover:border-blue-400/50 transition-all"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600">
              © {new Date().getFullYear()} Abymanyu Nur Wakhid Rokhiim.<br />All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
