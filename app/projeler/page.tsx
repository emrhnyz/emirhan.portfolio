"use client";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react"; // Geri butonu için daha modern bir ikon
import Link from "next/link";
import { projectsData } from "../proje/data";

export default function AllProjects() {
  const allProjects = Object.entries(projectsData).map(([id, data]) => ({
    id,
    ...data
  }));

  return (
    <main className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-6xl mx-auto">
        {/* Sade Geri Dönüş Butonu */}
        <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white mb-12 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Ana Sayfaya Dön
        </Link>

        <header className="mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase italic">Tüm Projeler</h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProjects.map((project) => (
            <Link key={project.id} href={`/proje/${project.id}`}>
              <motion.div whileHover={{ y: -5 }} className="group cursor-pointer rounded-3xl overflow-hidden bg-zinc-900 border border-white/5 hover:border-emerald-500/30 transition-all">
                <div className="aspect-video relative overflow-hidden">
                  <img src={project.images[0]} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] font-medium text-emerald-400 border border-emerald-500/20 uppercase tracking-widest">
                    {project.status}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold group-hover:text-emerald-400 transition-colors">{project.title}</h3>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}