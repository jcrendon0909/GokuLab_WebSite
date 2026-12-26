import { Link } from "react-router";
import { ArrowRight, Compass, MessageCircle, Sparkles, Users } from "lucide-react";
import { SEO } from "../components/SEO";
import { AnimatedSection } from "../components/AnimatedSection";

const WHATSAPP = "https://wa.me/5612668168?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20los%20programas%20de%20aprendizaje%20continuo%20de%20G%C5%8DkuLab.";

export function Membresias() {
  return (
    <>
      <SEO
        title="Aprendizaje continuo y membresías | GōkuLab"
        description="Explora los programas y rutas de aprendizaje continuo de GōkuLab. Conoce los cursos disponibles y consulta con nuestro equipo las opciones vigentes."
        url="https://gokulab.mx/membresias"
        schema={{ "@context": "https://schema.org", "@type": "WebPage", "name": "Aprendizaje continuo GōkuLab" }}
      />
      <main className="min-h-screen bg-[#050A14] text-white">
        <section className="relative overflow-hidden px-4 pb-20 pt-36 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#00C9FF]/15 blur-3xl" />
          <div className="relative mx-auto max-w-6xl">
            <AnimatedSection className="max-w-4xl">
              <span className="mb-5 inline-flex rounded-full border border-[#FFE134]/30 bg-[#FFE134]/10 px-4 py-2 text-sm font-bold text-[#FFE987]">APRENDIZAJE QUE CONTINÚA</span>
              <h1 className="mb-6 text-5xl font-black leading-tight sm:text-6xl">Crecer no termina al concluir un curso.</h1>
              <p className="mb-7 max-w-3xl text-xl leading-relaxed text-white/65">En GōkuLab creemos en el aprendizaje como un proceso continuo: explorar, desarrollar capacidades, crear proyectos y encontrar nuevos retos. La tecnología es una herramienta; la transformación de las personas es el propósito.</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link to="/cursos" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-extrabold text-[#050A14]">Explorar cursos y programas <ArrowRight size={18}/></Link>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 px-7 py-4 font-bold"><MessageCircle size={19}/> Consultar opciones vigentes</a>
              </div>
            </AnimatedSection>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[#0A1222] px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <div className="mb-9 max-w-3xl">
              <h2 className="mb-3 text-3xl font-black sm:text-4xl">Rutas de aprendizaje para distintas etapas.</h2>
              <p className="text-white/60">Conoce la oferta actual y conversa con nuestro equipo para identificar el programa que corresponda a tus objetivos.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {[
                { icon: Compass, title: "Explorar y crear", text: "Cursos y experiencias para desarrollar pensamiento, creatividad y capacidades tecnológicas." },
                { icon: Sparkles, title: "Aprender haciendo", text: "Proyectos y retos que conectan ideas con situaciones y necesidades reales." },
                { icon: Users, title: "Aprender en comunidad", text: "Alternativas para estudiantes, familias y organizaciones, según disponibilidad." }
              ].map((item, index) => { const Icon = item.icon; return <AnimatedSection key={item.title} delay={index * 80} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7"><Icon className="mb-5 text-[#00C9FF]" size={30}/><h3 className="mb-3 text-xl font-black">{item.title}</h3><p className="leading-relaxed text-white/60">{item.text}</p></AnimatedSection>; })}
            </div>
          </div>
        </section>
        <section className="px-4 py-16">
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#00C9FF]/20 bg-gradient-to-br from-[#111D32] to-[#0A0F1E] p-8 md:p-12">
            <h2 className="mb-4 text-3xl font-black">Sobre las membresías</h2>
            <p className="mb-4 max-w-3xl leading-relaxed text-white/65">Estamos definiendo las modalidades, beneficios, condiciones y precios de membresía. Para evitar confusiones, no publicamos todavía una tarifa ni características que no estén confirmadas.</p>
            <p className="mb-7 max-w-3xl text-sm leading-relaxed text-white/45">Los cursos recurrentes y talleres tienen sus propias condiciones comerciales; no deben confundirse con una membresía. Consulta la ficha de cada curso para conocer su información vigente.</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/cursos" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 font-extrabold text-[#050A14]">Ver cursos disponibles <ArrowRight size={18}/></Link>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-4 font-bold"><MessageCircle size={18}/> Hablar con el equipo</a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
