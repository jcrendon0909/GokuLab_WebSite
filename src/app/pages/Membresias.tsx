import { Link } from "react-router";
import { ArrowRight, Compass, MessageCircle, Sparkles, Users, Lightbulb, Rocket } from "lucide-react";
import { SEO } from "../components/SEO";
import { AnimatedSection } from "../components/AnimatedSection";

const WHATSAPP = "https://wa.me/5612668168?text=Hola%2C%20quiero%20conocer%20los%20programas%20y%20la%20comunidad%20G%C5%8DkuLab.";

export function Membresias() {
  return (
    <>
      <SEO
        title="Comunidad GōkuLab | Aprendizaje, creatividad e innovación"
        description="Forma parte de la comunidad GōkuLab. Aprende, crea, innova y desarrolla capacidades para construir un mejor futuro. Cursos regulares desde $1,800 MXN mensuales por curso."
        url="https://gokulab.mx/membresias"
        schema={{ "@context": "https://schema.org", "@type": "WebPage", "name": "Comunidad GōkuLab y aprendizaje continuo" }}
      />
      <main className="min-h-screen bg-[#050A14] text-white">
        <section className="relative overflow-hidden px-4 pb-20 pt-36 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#00C9FF]/15 blur-3xl" />
          <div className="relative mx-auto max-w-6xl">
            <AnimatedSection className="max-w-4xl">
              <span className="mb-5 inline-flex rounded-full border border-[#FFE134]/30 bg-[#FFE134]/10 px-4 py-2 text-sm font-bold text-[#FFE987]">COMUNIDAD GŌKULAB</span>
              <h1 className="mb-6 text-5xl font-black leading-tight sm:text-6xl">No vienes solamente a tomar un curso. <span className="text-[#FFE134]">Vienes a crear tu futuro.</span></h1>
              <p className="mb-7 max-w-3xl text-xl leading-relaxed text-white/65">Formar parte de GōkuLab significa integrarte a una comunidad de personas que aprenden, crean e innovan; que desarrollan sus capacidades, exploran nuevas ideas y se preparan para construir un mejor futuro. Aquí la tecnología es una herramienta para impulsar el potencial humano.</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link to="/cursos" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-extrabold text-[#050A14]">Explorar cursos y programas <ArrowRight size={18}/></Link>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 px-7 py-4 font-bold"><MessageCircle size={19}/> Conocer la comunidad</a>
              </div>
            </AnimatedSection>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[#0A1222] px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <div className="mb-9 max-w-3xl">
              <h2 className="mb-3 text-3xl font-black sm:text-4xl">Aprender es el comienzo. Crear es el camino.</h2>
              <p className="text-white/60">Queremos que cada integrante encuentre oportunidades para desarrollar su talento, transformar sus ideas en proyectos y crecer junto con otras personas.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {[
                { icon: Compass, title: "Descubre tus capacidades", text: "Explora intereses, fortalece tu pensamiento y encuentra nuevos retos de aprendizaje." },
                { icon: Lightbulb, title: "Convierte ideas en proyectos", text: "Aprende haciendo, experimenta, resuelve problemas y desarrolla tu creatividad." },
                { icon: Users, title: "Crece en comunidad", text: "Comparte el camino con personas que también quieren aprender, innovar y construir." }
              ].map((item, index) => { const Icon = item.icon; return <AnimatedSection key={item.title} delay={index * 80} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7"><Icon className="mb-5 text-[#00C9FF]" size={30}/><h3 className="mb-3 text-xl font-black">{item.title}</h3><p className="leading-relaxed text-white/60">{item.text}</p></AnimatedSection>; })}
            </div>
          </div>
        </section>
        <section className="px-4 py-16">
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#00C9FF]/20 bg-gradient-to-br from-[#111D32] to-[#0A0F1E] p-8 md:p-12">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <span className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-[#7DE4FF]"><Rocket size={18}/> INICIA TU CAMINO EN GŌKULAB</span>
                <h2 className="mb-4 text-3xl font-black">Una comunidad. Muchas posibilidades.</h2>
                <p className="mb-5 max-w-3xl leading-relaxed text-white/65">La inscripción para integrarte a nuestros programas es de <strong className="text-white">$500 MXN</strong>. Los cursos regulares comienzan desde <strong className="text-white">$1,800 MXN mensuales por curso</strong>. La disponibilidad, los horarios y las condiciones específicas se confirman para cada programa.</p>
                <p className="max-w-3xl text-sm leading-relaxed text-white/45">Los talleres y experiencias especiales pueden tener condiciones y precios propios. Consulta la ficha del programa que te interesa.</p>
              </div>
              <div className="flex flex-col gap-3">
                <Link to="/cursos" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 font-extrabold text-[#050A14]">Ver cursos disponibles <ArrowRight size={18}/></Link>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-4 font-bold"><MessageCircle size={18}/> Resolver mis dudas</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
