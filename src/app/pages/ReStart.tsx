import { Link } from "react-router";
import { ArrowRight, BookOpenCheck, Compass, MessageCircle, RefreshCw, Sparkles } from "lucide-react";
import { SEO } from "../components/SEO";
import { AnimatedSection } from "../components/AnimatedSection";

const WHATSAPP = "https://wa.me/5612668168?text=Hola%2C%20quiero%20recibir%20orientaci%C3%B3n%20sobre%20G%C5%8DkuLab%20ReStart.";

export function ReStart() {
  return (
    <>
      <SEO
        title="ReStart | Retoma tus estudios y construye tu siguiente etapa | GōkuLab"
        description="¿Interrumpiste tus estudios? GōkuLab ReStart es una ruta de orientación y acompañamiento para adolescentes y adultos que quieren volver a avanzar en su trayectoria educativa."
        url="https://gokulab.mx/restart"
        schema={{
          "@context": "https://schema.org",
          "@type": "EducationalOccupationalProgram",
          "name": "GōkuLab ReStart",
          "description": "Programa de orientación y acompañamiento para personas que desean retomar su trayectoria educativa.",
          "provider": { "@type": "Organization", "name": "GōkuLab", "url": "https://gokulab.mx" }
        }}
      />
      <div className="min-h-screen bg-[#050A14] text-white">
        <section className="relative overflow-hidden px-4 pb-20 pt-36 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute -right-24 -top-20 h-96 w-96 rounded-full bg-[#7C3AED]/20 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
            <AnimatedSection>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00C9FF]/30 bg-[#00C9FF]/10 px-4 py-2 text-sm font-bold tracking-wide text-[#7DE4FF]">
                <RefreshCw size={16} /> UNA NUEVA OPORTUNIDAD
              </span>
              <h1 className="mb-6 text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
                No es tarde.
                <span className="block bg-gradient-to-r from-[#00C9FF] via-[#7C3AED] to-[#FFE134] bg-clip-text text-transparent">Es momento de volver a empezar.</span>
              </h1>
              <p className="mb-5 max-w-2xl text-xl leading-relaxed text-white/85">
                ¿Interrumpiste tus estudios? Tu historia no termina ahí. ReStart abre una conversación para ayudarte a recuperar el rumbo y construir tu siguiente etapa educativa.
              </p>
              <p className="mb-9 max-w-2xl text-base leading-relaxed text-white/60">
                Una propuesta de GōkuLab para adolescentes y adultos que desean retomar su trayectoria de aprendizaje, identificar alternativas y dar pasos concretos hacia sus metas.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-7 py-4 font-extrabold text-[#050A14] transition-transform hover:-translate-y-0.5">
                  <MessageCircle size={20} /> Solicitar orientación ReStart
                </a>
                <Link to="/apoyo-academico" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 px-7 py-4 font-bold text-white hover:bg-white/5">
                  Conocer apoyo académico <ArrowRight size={18} />
                </Link>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={120}>
              <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#101D34] to-[#111827] p-7 shadow-2xl sm:p-10">
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#7C3AED]/20 text-[#B69AFF]"><BookOpenCheck size={34} /></div>
                <p className="mb-3 text-sm font-bold uppercase tracking-[.2em] text-[#FFE134]">Tu siguiente capítulo</p>
                <h2 className="mb-5 text-3xl font-black">Volver a aprender también es avanzar.</h2>
                <div className="space-y-4 text-white/70">
                  <div className="flex gap-3"><Compass className="mt-1 shrink-0 text-[#00C9FF]" /><p>Conoce alternativas y define un siguiente paso realista.</p></div>
                  <div className="flex gap-3"><Sparkles className="mt-1 shrink-0 text-[#FFE134]" /><p>Reconecta tus metas con tus capacidades e intereses.</p></div>
                  <div className="flex gap-3"><BookOpenCheck className="mt-1 shrink-0 text-[#10B981]" /><p>Solicita orientación para conocer el acompañamiento disponible.</p></div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[#0A1222] px-4 py-20">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="mb-5 text-3xl font-black sm:text-4xl">No rescatamos alumnos. <span className="text-[#FFE134]">Rescatamos futuros.</span></h2>
            <p className="mx-auto mb-9 max-w-3xl text-lg leading-relaxed text-white/65">Cada historia es distinta. El primer paso es conversar, conocer tu situación y revisar qué ruta puede tener sentido para ti.</p>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00C9FF] to-[#7C3AED] px-7 py-4 font-extrabold text-white">Quiero volver a empezar <ArrowRight size={18} /></a>
            <p className="mt-6 text-xs leading-relaxed text-white/40">La orientación de GōkuLab no sustituye los procesos de inscripción, evaluación o certificación de las instituciones educativas correspondientes. Las alternativas y requisitos se revisan en cada caso.</p>
          </div>
        </section>
      </div>
    </>
  );
}
