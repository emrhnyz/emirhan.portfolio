"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Mail, Cpu, CircuitBoard, FileText, Linkedin, Code, Globe, Zap, Check, X, ArrowRight } from "lucide-react";
import Link from "next/link";

const skillModules = [
  { id: "embedded", icon: <Cpu className="w-8 h-8" />, title: "GÖMÜLÜ SİSTEMLER", color: "text-emerald-400", items: ["ESP32 & Arduino", "STM32 Control", "IoT Architecture"], detail: "Elektronik devre tasarımı ve düşük seviyeli yazılım geliştirme süreçlerinde uzmanlaşıyorum. Donanım ve yazılımın kesiştiği noktada optimize edilmiş çözümler üretiyorum." },
  { id: "software", icon: <Code className="w-8 h-8" />, title: "YAZILIM GELİŞTİRME", color: "text-blue-400", items: ["Python Automation", "C# Application", "Unity 2D Games"], detail: "Python ile iş akışlarını otomatikleştirme üzerine projeler geliştiriyorum. C# ve Unity ile interaktif uygulama prototipleri oluşturuyorum." },
  { id: "web3", icon: <Globe className="w-8 h-8" />, title: "WEB3 & BLOCKCHAIN", color: "text-purple-400", items: ["Smart Contracts", "New-gen Networks", "Community Tech"], detail: "Blockchain dünyasındaki yeni nesil ağları takip ediyorum. Topluluk odaklı Web3 projelerinde teknik katkı sağlıyorum." },
  { id: "automation", icon: <Zap className="w-8 h-8" />, title: "OTOMASYON", color: "text-yellow-400", items: ["Python Bots", "Sensor Integration", "Prototype Design"], detail: "Tekrar eden görevleri dijital botlar ve donanım bazlı otomasyon sistemleriyle çözüyorum." }
];

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const myMail = "yildiz.emrhn@gmail.com";

  const activeModule = skillModules.find(m => m.id === selectedId);
  const otherModules = skillModules.filter(m => m.id !== selectedId);

  return (
    // SEÇİM SORUNU BURADA ÇÖZÜLDÜ: selection:bg-emerald-500 selection:text-black (veya white yapabilirsin)
    <main className="min-h-screen bg-[#050505] text-white selection:bg-emerald-600/90 selection:text-white font-sans overflow-x-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-24">
        
        {/* PROFİL BÖLÜMÜ */}
        <section className="flex flex-col md:flex-row gap-12 items-center md:items-start mb-20">
          <motion.div layout className="relative shrink-0">
            <img src="/profil.jpg" alt="Emirhan Yıldız" className="w-48 h-48 md:w-64 md:h-64 rounded-3xl object-cover border border-white/10 shadow-2xl transition-transform hover:scale-105" />
          </motion.div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 uppercase italic">Emirhan <span className="text-emerald-500">Yıldız</span></h1>
            <p className="text-emerald-500/80 font-mono text-sm mb-6 uppercase tracking-[0.2em] font-bold">Elektrik-Elektronik Mühendisliği Öğrencisi</p>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl leading-relaxed font-medium">Donanım ve yazılım yeteneklerimi birleştirerek gerçek dünyada çalışan ürünler geliştiriyorum.</p>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start items-center">
              <a href="/cv.pdf" target="_blank" className="bg-white text-black px-8 py-4 rounded-2xl font-black hover:bg-emerald-500 hover:text-white transition-all shadow-lg text-sm md:text-base uppercase tracking-wider">CV Görüntüle</a>
              <SocialIcon href="https://github.com/emrhnyz" icon={<Github className="w-6 h-6" />} />
              <SocialIcon href="https://linkedin.com/in/emirhan-yildiz25" icon={<Linkedin className="w-6 h-6" />} />
              <motion.div layout onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} className="relative flex items-center bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden cursor-pointer shadow-xl" animate={{ width: isHovered ? 280 : 60 }} transition={{ type: "spring", stiffness: 100, damping: 20 }}>
                <div className="p-4 text-gray-400 shrink-0"><Mail className="w-6 h-6" /></div>
                {isHovered && (
                  <div onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText(myMail); setCopied(true); setTimeout(() => setCopied(false), 2000); }} className="flex items-center gap-3 px-3 whitespace-nowrap">
                    <span className="text-[14px] font-mono text-gray-300 font-bold tracking-tight">{myMail}</span>
                    {copied ? <Check className="w-5 h-5 text-emerald-500" /> : <span className="text-[10px] text-gray-500 font-black border border-white/20 px-2 py-0.5 rounded-lg uppercase bg-white/5">Copy</span>}
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* MODÜL BÖLÜMÜ */}
        <section className="mb-20">
          <AnimatePresence mode="wait">
            {!selectedId ? (
              <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                {skillModules.map((module) => (
                  <motion.div
                    key={module.id}
                    onClick={() => setSelectedId(module.id)}
                    whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}
                    className="p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/5 cursor-pointer hover:border-emerald-500/20 transition-all flex flex-col items-center justify-center text-center min-h-[220px]"
                  >
                    <div className={`mb-6 p-5 rounded-2xl bg-white/5 ${module.color}`}>{module.icon}</div>
                    <h3 className="font-bold text-sm tracking-widest uppercase">{module.title}</h3>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div key="detail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col lg:flex-row gap-6 w-full">
                <div className="flex-[3] p-10 md:p-14 rounded-[3rem] bg-white/[0.03] border border-emerald-500/30 relative">
                  <button onClick={() => setSelectedId(null)} className="absolute top-8 right-8 p-3 rounded-full bg-white/5 hover:bg-white/10 z-20">
                    <X className="w-6 h-6 text-gray-400" />
                  </button>
                  <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} key={activeModule?.id}>
                    <div className={`mb-8 p-5 w-fit rounded-2xl bg-white/5 text-4xl ${activeModule?.color}`}>{activeModule?.icon}</div>
                    <h2 className="text-4xl md:text-5xl font-black mb-6 italic uppercase text-emerald-500">{activeModule?.title}</h2>
                    <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10 max-w-3xl font-medium">{activeModule?.detail}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activeModule?.items.map(item => (
                        <div key={item} className="flex items-center gap-4 text-gray-200 font-bold text-sm bg-white/5 p-4 rounded-2xl border border-white/5">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,1)]" /> {item}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                <div className="flex-1 flex flex-col gap-3">
                  {otherModules.map((module) => (
                    <div key={module.id} onClick={() => setSelectedId(module.id)} className="p-6 rounded-[2rem] bg-white/[0.02] border border-white/5 cursor-pointer hover:bg-white/[0.05] hover:border-emerald-500/20 transition-all flex items-center gap-4 group shrink-0">
                      <div className={`p-4 rounded-xl bg-white/5 ${module.color} group-hover:scale-110 transition-transform`}>{module.icon}</div>
                      <h3 className="font-bold text-[11px] uppercase tracking-tighter text-gray-500 group-hover:text-white transition-colors">{module.title}</h3>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* PROJELER BÖLÜMÜ */}
        <section>
          <div className="flex items-center justify-between mb-12 px-2">
            <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter text-white">PROJELER</h2>
            <Link href="/projeler" className="group flex items-center gap-3 bg-emerald-500/10 hover:bg-emerald-500 px-6 py-3 rounded-2xl border border-emerald-500/20 transition-all">
              <span className="text-emerald-500 group-hover:text-black font-black text-sm uppercase tracking-widest transition-colors">Tüm Projeler</span>
              <ArrowRight className="w-5 h-5 text-emerald-500 group-hover:text-black transition-colors" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-white">
            <ProjectCard id="embedded-proto" title="Gömülü Sistem Prototipleri" desc="Donanım ve yazılım entegrasyonlu projeler." img="/projeler/work1pic1.jpg" category="Hardware" />
            <ProjectCard id="python-automation" title="Python Otomasyon Botları" desc="İş akışlarını hızlandıran scriptler." img="/projeler/fotodeneme.jpg" category="Software" />
          </div>
        </section>
      </div>
    </main>
  );
}

// YARDIMCI BİLEŞENLER
function SocialIcon({ href, icon }: any) {
  return <a href={href} target="_blank" className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:text-emerald-400 transition-all shrink-0">{icon}</a>;
}

function ProjectCard({ id, title, desc, img, category }: any) {
  return (
    <Link href={`/proje/${id}`}>
      <motion.div whileHover={{ y: -5 }} className="group cursor-pointer rounded-[3rem] overflow-hidden bg-zinc-900 border border-white/5 hover:border-emerald-500/30 transition-all shadow-2xl">
        <div className="aspect-video relative overflow-hidden">
          <img src={img} alt={title} className="w-full h-full object-cover grayscale opacity-70 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
          <div className="absolute top-6 left-6 px-4 py-1.5 bg-black/80 backdrop-blur-md rounded-2xl text-[10px] font-black text-emerald-400 border border-emerald-500/30 uppercase tracking-widest">{category}</div>
        </div>
        <div className="p-10 text-white border-t border-white/5">
          <h3 className="text-2xl font-black group-hover:text-emerald-400 transition-colors uppercase italic">{title}</h3>
          <p className="text-gray-400 mt-4 text-sm font-medium leading-relaxed">{desc}</p>
        </div>
      </motion.div>
    </Link>
  );
}