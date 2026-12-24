import { Link } from "react-router";
import { ArrowRight, BookOpenCheck, Compass, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { SEO } from "../components/SEO";
import { AnimatedSection } from "../components/AnimatedSection";

const WHATSAPP = "https://wa.me/5612668168?text=Hola%2C%20quiero%20orientaci%C3%B3n%20sobre%20ReStart%20para%20adolescentes.";

const modules = [
  ["01", "Reconexión y diagnóstico", "Historia educativa, contexto, fortalezas y metas personales."],
  ["02", "Hábitos y autonomía", "Organización del tiempo, metas semanales y estrategias de estudio."],
  ["03", "Aprender a aprender", "Comprensión lectora, razonamiento matemático y preparación para evaluaciones."],
  ["04", "Tecnología, IA y creación", "Herramientas digitales, búsqueda crítica e IA como apoyo responsable al aprendizaje."],
  ["05", "Proyecto de futuro y emprendimiento", "Convertir intereses y capacidades en un proyecto personal."],
  ["06", "Ruta educativa y continuidad", "Definir siguientes pasos y un plan de continuidad a 90/180 días."],
];

export function ReStartAdolescentes() {
  return (
    <>
      <SEO
        title="ReStart para adolescentes | Retoma secundaria o preparatoria | GōkuLab"
        description="Programa de reincorporación y acompañamiento educativo para adolescentes que interrumpieron secundaria o preparatoria o necesitan reconectar con el aprendizaje."
        url="https://gokulab.mx/restart/adolescentes"
        schema={{ "@context": "https://schema.org", "@type": "EducationalOccupationalProgram", "name": "GōkuLab ReStart para adolescentes", "timeToComplete": "P12W", "provider": { "@type": "Organization", "name": "GōkuLab", "url": "https://gokulab.mx" } }}
      />
      <div className="min-h-screen bg-[#050A14] text-white">
        <section className="relative overflow-hidden px-4 pb-16 pt-36 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute -right-20 top-10 h-96 w-96 rounded-full bg-[#7C3AED]/20 blur-3xl" />
          <div className="relative mx-auto max-w-6xl">
            <AnimatedSection className="max-w-4xl">
              <span className="mb-5 inline-flex rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-4 py-2 text-sm font-bold text-[#C4B5FD]">GŌKULAB RESTART · ADOLESCENTES</span>
              <h1 className="mb-6 text-5xl font-black leading-tight sm:text-6xl">No es tarde. <span className="bg-gradient-to-r from-[#00C9FF] to-[#FFE134] bg-clip-text text-transparent">Es momento de volver a empezar.</span></h1>
              <p className="mb-5 max-w-3xl text-xl leading-relaxed text-white/75">Para adolescentes que interrumpieron secundaria o preparatoria, están en riesgo de abandonar sus estudios o necesitan reconstruir su relación con el aprendizaje.</p>
              <p className="mb-8 max-w-3xl text-white/55">ReStart comienza escuchando. Conocemos la historia, el contexto, las fortalezas y las necesidades de cada joven antes de proponer una ruta.</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-extrabold text-[#050A14]"><MessageCircle size={19} /> Solicitar orientación</a>
                <Link to="/restart" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 px-7 py-4 font-bold">Ver todas las rutas ReStart <ArrowRight size={18} /></Link>
              </div>
            </AnimatedSection>
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {[["12 semanas","Ciclo inicial de acompañamiento"],["6 módulos · 24 sesiones","Estructura formativa"],["1 proyecto de futuro","Aplicación práctica personal"]].map(([value,label]) => <div key={value} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><p className="text-2xl font-black text-[#FFE134]">{value}</p><p className="mt-1 text-sm text-white/55">{label}</p></div>)}
            </div>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[#0A1222] px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-3 text-3xl font-black sm:text-4xl">Una ruta que reconstruye confianza y futuro.</h2>
            <p className="mb-9 max-w-3xl text-white/60">Cada módulo combina conversación guiada, práctica, metas observables y un entregable. El plan se ajusta a las necesidades identificadas en el diagnóstico.</p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {modules.map(([n,title,desc]) => <div key={n} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"><span className="text-sm font-black text-[#00C9FF]">{n}</span><h3 className="my-2 text-lg font-black">{title}</h3><p className="text-sm leading-relaxed text-white/55">{desc}</p></div>)}
            </div>
          </div>
        </section>
        <section className="px-4 py-16">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7"><Compass className="mb-4 text-[#00C9FF]" size={30}/><h2 className="mb-3 text-2xl font-black">¿Qué buscamos fortalecer?</h2><ul className="space-y-3 text-white/65"><li>• Organización, comprensión lectora y razonamiento.</li><li>• Autoconocimiento, perseverancia y autonomía.</li><li>• Comunicación, liderazgo y toma de decisiones.</li><li>• Competencias digitales e IA responsable.</li><li>• Identificación de alternativas educativas y próximos pasos.</li></ul></div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7"><BookOpenCheck className="mb-4 text-[#FFE134]" size={30}/><h2 className="mb-3 text-2xl font-black">La familia también importa.</h2><p className="mb-5 leading-relaxed text-white/60">La familia puede participar en la orientación y el acompañamiento, respetando la voz, el contexto y la privacidad del adolescente.</p><div className="flex items-start gap-3 text-sm text-white/50"><ShieldCheck className="mt-0.5 shrink-0 text-[#10B981]"/>GōkuLab acompaña y orienta; no sustituye a SEP o INEA ni expide certificados oficiales. La inscripción, evaluación y acreditación corresponden a las instituciones competentes.</div></div>
          </div>
        </section>
        <section className="px-4 pb-20"><div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-[#4C1D95] to-[#0E7490] p-8 md:p-12"><Sparkles className="mb-4 text-[#FFE134]" size={30}/><h2 className="mb-4 text-3xl font-black">No rescatamos alumnos. Rescatamos futuros.</h2><p className="mb-7 max-w-2xl text-white/75">Conversemos para conocer la situación educativa y revisar cuál puede ser el siguiente paso.</p><a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 font-extrabold text-[#111827]">Hablar con GōkuLab <ArrowRight size={18}/></a></div></section>
      </div>
    </>
  );
}
