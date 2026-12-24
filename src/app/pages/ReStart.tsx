import { Link } from "react-router";
import { ArrowRight, BookOpenCheck, GraduationCap, Users, MessageCircle } from "lucide-react";
import { SEO } from "../components/SEO";
import { AnimatedSection } from "../components/AnimatedSection";

const WHATSAPP = "https://wa.me/5612668168?text=Hola%2C%20quiero%20orientaci%C3%B3n%20sobre%20G%C5%8DkuLab%20ReStart.";

export function ReStart() {
  return (
    <>
      <SEO
        title="GōkuLab ReStart | Reincorporación y acompañamiento educativo"
        description="ReStart acompaña a adolescentes y adultos que desean retomar sus estudios, reconstruir hábitos de aprendizaje o actualizar sus habilidades digitales."
        url="https://gokulab.mx/restart"
        schema={{ "@context": "https://schema.org", "@type": "WebPage", "name": "GōkuLab ReStart", "description": "Programa de reincorporación y acompañamiento educativo para adolescentes y adultos.", "publisher": { "@type": "Organization", "name": "GōkuLab", "url": "https://gokulab.mx" } }}
      />
      <div className="min-h-screen bg-[#050A14] text-white">
        <section className="relative overflow-hidden px-4 pb-20 pt-36 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute -right-24 -top-20 h-96 w-96 rounded-full bg-[#7C3AED]/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl">
            <AnimatedSection className="max-w-4xl">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00C9FF]/30 bg-[#00C9FF]/10 px-4 py-2 text-sm font-bold tracking-wide text-[#7DE4FF]"><BookOpenCheck size={16}/> PROGRAMA DE REINCORPORACIÓN Y ACOMPAÑAMIENTO EDUCATIVO</span>
              <h1 className="mb-6 text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">No es tarde.<span className="block bg-gradient-to-r from-[#00C9FF] via-[#7C3AED] to-[#FFE134] bg-clip-text text-transparent">Es momento de volver a empezar.</span></h1>
              <p className="mb-6 max-w-3xl text-xl leading-relaxed text-white/80">Hay personas que no dejaron de tener talento: dejaron de encontrar una ruta que les funcionara. ReStart acompaña sin juzgar, escucha cada historia y ayuda a construir un camino viable para continuar o concluir los estudios, o recuperar el gusto por aprender.</p>
              <p className="mb-8 max-w-3xl text-white/55">Una propuesta de GōkuLab para adolescentes que interrumpieron secundaria o preparatoria y para personas adultas que quieren retomar su trayectoria educativa o actualizar sus habilidades.</p>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-2xl bg-white px-7 py-4 font-extrabold text-[#050A14]"><MessageCircle size={20}/> Solicitar orientación inicial</a>
            </AnimatedSection>
            <div className="mt-14 grid gap-5 lg:grid-cols-2">
              <AnimatedSection delay={100} className="rounded-[2rem] border border-[#7C3AED]/30 bg-gradient-to-br from-[#24134B] to-[#101827] p-8 md:p-10">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#7C3AED]/20 text-[#C4B5FD]"><GraduationCap size={30}/></div>
                <span className="text-xs font-extrabold tracking-[.18em] text-[#C4B5FD]">ADOLESCENTES</span>
                <h2 className="my-3 text-3xl font-black">Recupera tu camino educativo.</h2>
                <p className="mb-7 leading-relaxed text-white/65">Para jóvenes que dejaron secundaria o preparatoria, están en riesgo de abandonar sus estudios o necesitan fortalecer hábitos, autonomía y confianza.</p>
                <Link to="/restart/adolescentes" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#17112B]">Conocer ReStart adolescentes <ArrowRight size={18}/></Link>
              </AnimatedSection>
              <AnimatedSection delay={180} className="rounded-[2rem] border border-[#00C9FF]/30 bg-gradient-to-br from-[#0D3448] to-[#101827] p-8 md:p-10">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00C9FF]/15 text-[#7DE4FF]"><Users size={30}/></div>
                <span className="text-xs font-extrabold tracking-[.18em] text-[#7DE4FF]">ADULTOS</span>
                <h2 className="my-3 text-3xl font-black">Nunca es tarde para aprender.</h2>
                <p className="mb-7 leading-relaxed text-white/65">Para quienes quieren concluir secundaria o preparatoria, recuperar bases académicas o actualizarse para la vida digital y laboral.</p>
                <Link to="/restart/adultos" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#082536]">Conocer ReStart Adultos <ArrowRight size={18}/></Link>
              </AnimatedSection>
            </div>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[#0A1222] px-4 py-16">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="mb-5 text-3xl font-black sm:text-4xl">No rescatamos alumnos. <span className="text-[#FFE134]">Rescatamos futuros.</span></h2>
            <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-white/60">El primer paso es conversar, conocer la situación educativa y revisar qué ruta puede tener sentido para cada persona.</p>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00C9FF] to-[#7C3AED] px-7 py-4 font-extrabold text-white">Quiero volver a empezar <ArrowRight size={18}/></a>
            <p className="mt-7 text-xs leading-relaxed text-white/40">GōkuLab ofrece acompañamiento, formación y orientación. No sustituye a SEP o INEA ni expide certificados oficiales. La inscripción, evaluación y certificación corresponden a las instituciones educativas competentes.</p>
          </div>
        </section>
      </div>
    </>
  );
}
