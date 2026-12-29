import { Link } from "react-router";
import { ArrowRight, Compass, MessageCircle, Users, Lightbulb, Rocket } from "lucide-react";
import { SEO } from "../components/SEO";
import { AnimatedSection } from "../components/AnimatedSection";

const WHATSAPP = "https://wa.me/5612668168?text=Hola%2C%20quiero%20conocer%20los%20programas%20y%20la%20comunidad%20G%C5%8DkuLab.";

export function Membresias() {
  return (
    <>
      <SEO
        title="Cursos y experiencias de aprendizaje | Aprende, crea, innova | GōkuLab"
        description="Explora cursos y experiencias de aprendizaje de GōkuLab para desarrollar habilidades, creatividad e innovación. Conoce programas para niños, adolescentes, adultos y organizaciones."
        url="https://gokulab.mx/membresias"
        schema={{ "@context": "https://schema.org", "@type": "WebPage", "name": "Aprende, crea, innova: cursos y experiencias de aprendizaje de GōkuLab" }}
      />
      <main className="min-h-screen bg-[#050A14] text-white">
        <section className="relative overflow-hidden px-4 pb-20 pt-36 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#00C9FF]/15 blur-3xl" />
          <div className="relative mx-auto max-w-6xl">
            <AnimatedSection className="max-w-4xl">
              <span className="mb-5 inline-flex rounded-full border border-[#FFE134]/30 bg-[#FFE134]/10 px-4 py-2 text-sm font-bold text-[#FFE987]">CURSOS Y EXPERIENCIAS DE APRENDIZAJE</span>
              <h1 className="mb-6 text-5xl font-black leading-tight sm:text-6xl">Aprende, crea, innova. <span className="text-[#FFE134]">Construye tu futuro.</span></h1>
              <p className="mb-7 max-w-3xl text-xl leading-relaxed text-white/65">Descubre cursos y experiencias de aprendizaje para niños, adolescentes, adultos y organizaciones. Desarrolla habilidades, despierta tu creatividad y convierte tus ideas en proyectos. En GōkuLab, la tecnología es una herramienta para impulsar el potencial humano.</p>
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
              <h2 className="mb-3 text-3xl font-black sm:text-4xl">Aprende, crea e innova en cada etapa.</h2>
              <p className="text-white/60">Encuentra oportunidades para desarrollar tu talento, experimentar, resolver problemas y transformar tus ideas en proyectos.</p>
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
                <span className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-[#7DE4FF]"><Rocket size={18}/> EXPLORA CURSOS Y EXPERIENCIAS</span>
                <h2 className="mb-4 text-3xl font-black">Aprendizaje para convertir ideas en posibilidades.</h2>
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
