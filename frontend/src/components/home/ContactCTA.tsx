"use client";

import { Button } from "@/components/ui/Button";
import { Mail, Phone, ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export function ContactCTA() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert("Gagal mengirim pesan. Silakan coba lagi.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Terjadi kesalahan koneksi ke server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 md:py-48 px-6 relative bg-[#020617]" id="contact">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-900/10 blur-[150px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Information */}
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-3 px-4 py-2 bg-blue-600/10 border border-blue-500/20 rounded-full">
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400">Ready to Work</span>
              </div>
              
              <h2 className="text-6xl md:text-8xl font-black leading-[0.85] tracking-tighter text-white">
                Get in <br />
                <span className="text-blue-500">Touch.</span>
              </h2>
              
              <p className="text-lg text-slate-400 font-medium leading-relaxed max-w-sm">
                Hubungi saya untuk kolaborasi project atau konsultasi strategi <span className="text-white font-bold">Digital Business</span>.
              </p>
            </div>
            
            <div className="grid gap-3 sm:max-w-xs">
              {[
                { icon: <Mail size={16} />, label: "Email", value: "abymanyunwr03@gmail.com" },
                { icon: <Phone size={16} />, label: "WhatsApp", value: "085171690141" },
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-4 p-4 rounded-3xl bg-slate-900/50 border border-white/5 group hover:border-blue-500/20 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[8px] font-black uppercase tracking-widest text-slate-500">{item.label}</p>
                    <p className="text-sm font-black text-white truncate">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Integrated Form Card (FIXED CLIPPING) */}
          <div className="flex justify-center lg:justify-end w-full overflow-visible">
            <div className="w-full max-w-lg bg-white rounded-[3rem] p-8 md:p-10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)] relative">
              <div className="space-y-8">
                
                <div className="space-y-3">
                  <div className="w-12 h-1.5 bg-blue-600 rounded-full" />
                  <h3 className="text-3xl font-black tracking-tighter text-[#020617]">Kirim Pesan</h3>
                </div>

                {success ? (
                  <div className="bg-emerald-50 border border-emerald-100 p-10 rounded-[2rem] text-center space-y-4">
                    <CheckCircle2 className="mx-auto text-emerald-500" size={56} />
                    <h4 className="text-2xl font-black text-emerald-900">Terkirim!</h4>
                    <p className="text-emerald-700 text-sm font-bold">Terima kasih, pesan Anda sudah saya terima.</p>
                    <button onClick={() => setSuccess(false)} className="text-emerald-600 text-[10px] font-black uppercase tracking-widest mt-4">Kirim Lagi</button>
                  </div>
                ) : (
                  <form className="space-y-4" onSubmit={handleSubmit}>
                    
                    {/* Integrated Input Group 1 */}
                    <div className="group space-y-1 p-4 bg-slate-50 rounded-2xl border border-slate-100 focus-within:border-blue-600/30 focus-within:ring-4 focus-within:ring-blue-600/5 transition-all">
                      <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 block">Nama Lengkap</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-transparent outline-none font-bold text-base text-[#020617] placeholder:text-slate-300" 
                        placeholder="Siapa nama Anda?" 
                      />
                    </div>

                    {/* Integrated Input Group 2 */}
                    <div className="group space-y-1 p-4 bg-slate-50 rounded-2xl border border-slate-100 focus-within:border-blue-600/30 focus-within:ring-4 focus-within:ring-blue-600/5 transition-all">
                      <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 block">Email / Kontak</label>
                      <input 
                        type="text" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-transparent outline-none font-bold text-base text-[#020617] placeholder:text-slate-300" 
                        placeholder="Email atau WhatsApp" 
                      />
                    </div>
                    
                    {/* Integrated Input Group 3 */}
                    <div className="group space-y-1 p-4 bg-slate-50 rounded-2xl border border-slate-100 focus-within:border-blue-600/30 focus-within:ring-4 focus-within:ring-blue-600/5 transition-all">
                      <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 block">Pesan Anda</label>
                      <textarea 
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-transparent outline-none h-32 font-bold text-base text-[#020617] resize-none placeholder:text-slate-300" 
                        placeholder="Tuliskan pesan Anda di sini..." 
                      />
                    </div>
                    
                    <Button 
                      disabled={loading}
                      className="w-full h-16 text-lg font-black bg-blue-600 hover:bg-blue-700 rounded-2xl shadow-xl shadow-blue-600/20 flex items-center justify-center transition-all group disabled:opacity-70" 
                      variant="primary"
                    >
                      {loading ? (
                        <Loader2 className="animate-spin" size={24} />
                      ) : (
                        <>
                          Kirim Sekarang
                          <ArrowRight className="ml-4 group-hover:translate-x-1 transition-transform" size={20} />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
