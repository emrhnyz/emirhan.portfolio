"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Code2, CircuitBoard, Github, ChevronDown, ChevronUp, ArrowLeft, ArrowRight, Cpu, Terminal, Copy, Check } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData } from "../data"; //

export default function ProjectDetail() {
  const { id } = useParams();
  const [isCodeOpen, setIsCodeOpen] = useState(false);
  const [currentImg, setCurrentImg] = useState(0);
  const [projectCode, setProjectCode] = useState("Kod yükleniyor...");
  const [copied, setCopied] = useState(false);

  // Veriyi ID'ye göre buluyoruz
  const project = projectsData[id as keyof typeof projectsData];

  // KOD ÇEKME MANTIĞI
  useEffect(() => {
    if (project?.codePath) {
      fetch(project.codePath)
        .then((res) => {
          if (!res.ok) throw new Error("Dosya bulunamadı");
          return res.text();
        })
        .then((data) => setProjectCode(data))
        .catch(() => setProjectCode("// Kod dosyası bulunamadı.\n// Lütfen public" + project.codePath + " yolunu kontrol edin."));
    }
  }, [project]);

  // Kopyalama Fonksiyonu
  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation(); // Akordiyonun kapanmasını engeller
    navigator.clipboard.writeText(projectCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Proje bulunamazsa hata mesajı
  if (!project) return <div className="p-20 text-center font-mono text-white bg-[#050505] min-h-screen uppercase tracking-widest text-sm">Project not found. [404]</div>;

  return (
    <main className="min-h-screen bg-[#050505] text-white p-6 md:p-20 font-sans selection:bg-emerald-600/90 selection:text-white overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Navigasyon: Geri Dönüş */}
        <Link href="/projeler" className="inline-flex items-center gap-2 text-gray-500 hover:text-white mb-12 transition-colors group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Projelere Geri Dön
        </Link>

        {/* Başlık Alanı */}
        <header className="mb-16">
          <h1 className="text-5xl md:text-7xl font-black mb-6 uppercase tracking-tighter italic leading-none text-white">
            {project.title}
          </h1>
          <div className="flex gap-4">
            <span className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-500 text-xs font-bold uppercase tracking-widest">
              {project.status}
            </span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* SOL TARAF: ANA İÇERİK */}
          <div className="lg:col-span-3 space-y-16">
            
            {/* GÖRSEL SLIDER */}
            <section className="relative group overflow-hidden rounded-[2.5rem] border border-white/5 bg-zinc-900 shadow-2xl">
              <img 
                src={project.images[currentImg]} 
                className="w-full aspect-video object-cover" 
                alt={`${project.title} - Visual ${currentImg + 1}`} 
              />
              {project.images.length > 1 && (
                <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => setCurrentImg(prev => (prev === 0 ? project.images.length - 1 : prev - 1))} 
                    className="p-3 bg-black/60 backdrop-blur-md rounded-full border border-white/10 hover:bg-emerald-500 transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5 text-white" />
                  </button>
                  <button 
                    onClick={() => setCurrentImg(prev => (prev === project.images.length - 1 ? 0 : prev + 1))} 
                    className="p-3 bg-black/60 backdrop-blur-md rounded-full border border-white/10 hover:bg-emerald-500 transition-colors"
                  >
                    <ArrowRight className="w-5 h-5 text-white" />
                  </button>
                </div>
              )}
            </section>

            {/* PROJE AÇIKLAMASI */}
            <section className="px-4">
              <h2 className="text-sm font-black uppercase tracking-[0.2em] text-emerald-500 mb-6 italic">/ Açıklama</h2>
              <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-medium">
                {project.description}
              </p>
            </section>

            {/* DEVRE ŞEMASI BÖLÜMÜ */}
            <section>
              <h2 className="text-xl font-bold mb-6 flex items-center gap-3 uppercase tracking-widest text-gray-400">
                <CircuitBoard className="text-blue-500" /> Devre Şeması
              </h2>
              
              <div className="p-4 bg-zinc-950 rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
                {project.schematicImg ? (
                  <div className="space-y-4 text-center">
                    <img 
                      src={project.schematicImg} 
                      alt="Circuit Schematic" 
                      className="w-full rounded-2xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-700"
                    />
                    <p className="italic text-zinc-600 font-mono text-[10px] tracking-widest uppercase py-2">
                      {project.schematicDesc}
                    </p>
                  </div>
                ) : (
                  <div className="p-12 flex items-center justify-center italic text-zinc-700 font-mono text-xs tracking-widest bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:20px_20px]">
                    {project.schematicDesc}
                  </div>
                )}
              </div>
            </section>

            {/* KOD BLOĞU (KOPYALAMA TUŞLU) */}
            <section className="pb-20">
              <div 
                onClick={() => setIsCodeOpen(!isCodeOpen)} 
                className="flex items-center justify-between p-6 bg-white/[0.02] border border-white/10 rounded-3xl cursor-pointer hover:bg-white/[0.05] transition-all group"
              >
                <div className="flex items-center gap-4">
                  <Code2 className="text-emerald-500 w-5 h-5" />
                  <span className="font-bold uppercase tracking-widest text-sm text-white">Source Code</span>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={handleCopy}
                    className="p-2 px-4 rounded-xl bg-white/5 border border-white/10 hover:bg-emerald-500 hover:text-black transition-all flex items-center gap-2 z-30"
                  >
                    {copied ? (
                      <><Check className="w-4 h-4" /><span className="text-[10px] font-bold uppercase">Kopyalandı</span></>
                    ) : (
                      <><Copy className="w-4 h-4" /><span className="text-[10px] font-bold uppercase">Kopyala</span></>
                    )}
                  </button>
                  {isCodeOpen ? <ChevronUp className="text-emerald-500" /> : <ChevronDown className="text-emerald-500" />}
                </div>
              </div>

              <AnimatePresence>
                {isCodeOpen && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: "auto", opacity: 1 }} 
                    exit={{ height: 0, opacity: 0 }} 
                    className="overflow-hidden mt-4 bg-zinc-950 p-8 rounded-[2rem] border border-white/5 font-mono text-sm text-emerald-300/90 shadow-2xl"
                  >
                    <pre className="whitespace-pre-wrap">{projectCode}</pre>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          </div>

          {/* SAĞ TARAF: TEKNİK ÖZELLİKLER */}
          <aside className="space-y-6">
            <div className="p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/5 sticky top-20 backdrop-blur-sm shadow-xl">
              <div className="mb-10">
                <h3 className="flex items-center gap-2 text-xs font-black text-gray-500 uppercase tracking-[0.2em] mb-6">
                  <Cpu className="w-4 h-4 text-emerald-500" /> Donanım
                </h3>
                <div className="space-y-2">
                  {project.hardware.map(h => (
                    <div key={h} className="text-sm font-bold text-gray-400 py-3 border-b border-white/5 last:border-0">{h}</div>
                  ))}
                </div>
              </div>

              <div className="mb-10">
                <h3 className="flex items-center gap-2 text-xs font-black text-gray-500 uppercase tracking-[0.2em] mb-6">
                  <Terminal className="w-4 h-4 text-blue-500" /> Yazılım
                </h3>
                <div className="space-y-2">
                  {project.software.map(s => (
                    <div key={s} className="text-sm font-bold text-gray-400 py-3 border-b border-white/5 last:border-0">{s}</div>
                  ))}
                </div>
              </div>

              {/* DİNAMİK GITHUB BUTONU */}
              {project.githubUrl && (
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-center gap-3 w-full py-4 bg-white text-black rounded-2xl font-black hover:bg-emerald-500 hover:text-white transition-all uppercase text-[10px] tracking-widest shadow-xl"
                >
                  <Github className="w-5 h-5" /> REPOSITORY
                </a>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}