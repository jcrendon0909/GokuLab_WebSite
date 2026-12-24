import { Link } from "react-router";
import { ArrowRight, CalendarDays, Compass, MessageCircle, Sparkles, Users } from "lucide-react";
import { SEO } from "../components/SEO";
import { AnimatedSection } from "../components/AnimatedSection";

const WHATSAPP = "https://wa.me/5612668168?text=Hola%2C%20quiero%20conocer%20las%20membres%C3%ADas%20y%20suscripciones%20de%20G%C5%8DkuLab.";

export function Membresias() {
  return (
    <>
      <SEO
        title="Membresías y suscripciones de aprendizaje continuo | GōkuLab"
        description="Conoce las opciones de membresía GōkuLab para desarrollar creatividad, pensamiento y capacidades tecnológicas a través de rutas de aprendizaje."
        url="https://gokulab.mx/membresias"
        schema={{ "@context": "https://schema.org", "@type": "WebPage", "name": "Membresías GōkuLab", "description": "Información sobre opciones de membresía y aprendizaje continuo en GōkuLab." }}
      />
      <div className="min-h-screen bg-[#050A14] text-white">
        <section className="relative overflow-hidden px-4 pb-20 pt-36 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#00C9FF]/15 blur-3xl" />
          <div className="relative mx-auto max-w-6xl">
            <AnimatedSection className="max-w-4xl">
              <span className="mb-5 inline-flex rounded-full border border-[#FFE134]/30 bg-[#FFE134]/10 px-4 py-2 text-sm font-bold text-[#FFE987]">APRENDIZAJE QUE CONTINÚA</span>
              <h1 className="mb-6 text-5xl font-black leading-tight sm:text-6xl">No se trata de tomar un curso. <span className="bg-gradient-to-r from-[#00C9FF] via-[#7C3AED] to-[#FFE134] bg-clip-text text-transparent">Se trata de seguir creciendo.</span></h1>
              <p className="mb-9 max-w-3xl text-xl leading-relaxed text-white/65">Las membresías GōkuLab están pensadas para convertir la curiosidad en una práctica constante: explorar, desarrollar capacidades, crear proyectos y encontrar nuevos retos.</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-7 py-4 font-extrabold text-[#050A14]"><MessageCircle size={20} /> Conocer las modalidades</a>
                <Link to="/cursos" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 px-7 py-4 font-bold hover:bg-white/5">Explorar rutas de aprendizaje <ArrowRight size={18} /></Link>
              </div>
            </AnimatedSection>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[#0A1222] px-4 py-16">
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
            {[
              { icon: Compass, title: "Una ruta, no cursos aislados", text: "Explora contenidos y retos relacionados con tus intereses y etapa de aprendizaje." },
              { icon: Sparkles, title: "Capacidades para crear", text: "Pensamiento, creatividad, experimentación y tecnología al servicio de tus ideas." },
              { icon: Users, title: "Aprendizaje en comunidad", text: "Conoce las alternativas disponibles para estudiantes y familias." },
            ].map((item, i) => { const Icon = item.icon; return <AnimatedSection key={item.title} delay={i * 80} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7"><Icon className="mb-5 text-[#00C9FF]" size={30} /><h2 className="mb-3 text-xl font-black">{item.title}</h2><p className="text-white/60 leading-relaxed">{item.text}</p></AnimatedSection>; })}
          </div>
        </section>
        <section className="px-4 py-16">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#111D32] to-[#0A0F1E] p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="max-w-2xl"><CalendarDays className="mb-4 text-[#FFE134]" size={30} /><h2 className="mb-3 text-3xl font-black">Encuentra la modalidad adecuada.</h2><p className="text-white/60">Cuéntanos quién aprenderá y qué quiere desarrollar. El equipo de GōkuLab te compartirá la información vigente de las opciones disponibles.</p></div>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00C9FF] to-[#7C3AED] px-6 py-4 font-extrabold">Solicitar información <ArrowRight size={18} /></a>
          </div>
        </section>
      </div>
    </>
  );
}
