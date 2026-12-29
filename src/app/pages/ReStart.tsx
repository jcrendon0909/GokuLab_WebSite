import { Link } from "react-router";
import { ArrowRight, BookOpenCheck, MessageCircle } from "lucide-react";
import { SEO } from "../components/SEO";
import { AnimatedSection } from "../components/AnimatedSection";

const WHATSAPP = "https://wa.me/5612668168?text=Hola%2C%20quiero%20orientaci%C3%B3n%20sobre%20G%C5%8DkuLab%20ReStart.";

const rutas = [
  { title: "Secundaria para adolescentes", detail: "Para adolescentes de 15 años en adelante que desean retomar o concluir secundaria.", href: "/restart/secundaria/adolescentes", audience: "ADOLESCENTES" },
  { title: "Preparatoria para adolescentes", detail: "Para adolescentes que concluyeron secundaria y desean retomar o concluir preparatoria.", href: "/restart/preparatoria/adolescentes", audience: "ADOLESCENTES" },
  { title: "Secundaria para adultos", detail: "Para personas adultas que quieren retomar o concluir secundaria.", href: "/restart/secundaria/adultos", audience: "ADULTOS" },
  { title: "Preparatoria para adultos", detail: "Para personas adultas que concluyeron secundaria y quieren retomar o concluir preparatoria.", href: "/restart/preparatoria/adultos", audience: "ADULTOS" },
];

export function ReStart() {
  return (
    <>
      <SEO
        title="Retoma tus estudios | ReStart: secundaria y preparatoria | GōkuLab"
        description="Retoma tus estudios de secundaria o preparatoria con ReStart de GōkuLab. Orientación y acompañamiento para adolescentes y adultos, con una ruta de acuerdo con tus antecedentes y objetivos."
        url="https://gokulab.mx/restart"
        schema={{ "@context": "https://schema.org", "@type": "WebPage", "name": "Retoma tus estudios: ReStart secundaria y preparatoria", "description": "Orientación y acompañamiento educativo para adolescentes y adultos que desean retomar secundaria o preparatoria.", "publisher": { "@type": "Organization", "name": "GōkuLab", "url": "https://gokulab.mx" } }}
      />
      <main className="min-h-screen bg-[#050A14] text-white">
        <section className="relative overflow-hidden px-4 pb-20 pt-36 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute -right-24 -top-20 h-96 w-96 rounded-full bg-[#7C3AED]/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl">
            <AnimatedSection className="max-w-4xl">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00C9FF]/30 bg-[#00C9FF]/10 px-4 py-2 text-sm font-bold tracking-wide text-[#7DE4FF]"><BookOpenCheck size={16}/> RETOMA TUS ESTUDIOS · RESTART: SECUNDARIA Y PREPARATORIA</span>
              <h1 className="mb-6 text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">No es tarde.<span className="block bg-gradient-to-r from-[#00C9FF] via-[#7C3AED] to-[#FFE134] bg-clip-text text-transparent">Es momento de volver a empezar.</span></h1>
              <p className="mb-6 max-w-3xl text-xl leading-relaxed text-white/80">ReStart acompaña a personas que interrumpieron su trayectoria educativa. No ofrecemos una fórmula idéntica para todos: escuchamos, diagnosticamos y construimos una ruta de acuerdo con el nivel, los antecedentes y el objetivo de cada persona.</p>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-2xl bg-white px-7 py-4 font-extrabold text-[#050A14]"><MessageCircle size={20}/> Solicitar orientación inicial</a>
            </AnimatedSection>
            <div className="mt-14 grid gap-5 md:grid-cols-2">
              {rutas.map((ruta, index) => (
                <AnimatedSection key={ruta.href} delay={index * 70} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 md:p-9">
                  <span className="text-xs font-extrabold tracking-[.18em] text-[#7DE4FF]">{ruta.audience}</span>
                  <h2 className="my-3 text-2xl font-black">{ruta.title}</h2>
                  <p className="mb-6 leading-relaxed text-white/65">{ruta.detail}</p>
                  <Link to={ruta.href} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#071525]">Conocer esta ruta <ArrowRight size={18}/></Link>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[#0A1222] px-4 py-16">
          <div className="mx-auto max-w-6xl text-center">
            <h2 className="mb-5 text-3xl font-black sm:text-4xl">Una ruta educativa también puede transformar el futuro.</h2>
            <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-white/60">Cada proceso contempla diagnóstico, plan individual, acompañamiento académico, desarrollo personal y seguimiento. El ritmo se define con base en las necesidades y la alternativa educativa aplicable.</p>
            <p className="text-xs leading-relaxed text-white/40">GōkuLab acompaña y orienta; no expide certificados oficiales. La inscripción, evaluación y acreditación corresponden a SEP, INEA o a la institución autorizada que corresponda.</p>
          </div>
        </section>
      </main>
    </>
  );
}
