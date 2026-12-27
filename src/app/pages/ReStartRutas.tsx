import { Link } from "react-router";
import { ArrowRight, BookOpenCheck, Compass, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { SEO } from "../components/SEO";
import { AnimatedSection } from "../components/AnimatedSection";

type RutaConfig = {
  title: string;
  description: string;
  level: "Secundaria" | "Preparatoria";
  stage: "Adolescentes" | "Adultos";
  headline: string;
  intro: string;
  whatsapp: string;
};

const rutas: Record<string, RutaConfig> = {
  secundariaAdolescentes: {
    title: "ReStart Secundaria para adolescentes | GōkuLab",
    description: "Acompañamiento individual para adolescentes que desean retomar o concluir secundaria. Diagnóstico, plan de aprendizaje y orientación sobre opciones oficiales.",
    level: "Secundaria",
    stage: "Adolescentes",
    headline: "Recupera tu camino en secundaria.",
    intro: "Una ruta para adolescentes que interrumpieron la secundaria, necesitan retomar el ritmo escolar o fortalecer sus bases para continuar aprendiendo.",
    whatsapp: "Hola, quiero orientación sobre ReStart Secundaria para adolescentes."
  },
  secundariaAdultos: {
    title: "ReStart Secundaria para adultos | GōkuLab",
    description: "Acompañamiento para personas adultas que desean retomar o concluir secundaria. Diagnóstico, plan individual y orientación sobre alternativas oficiales.",
    level: "Secundaria",
    stage: "Adultos",
    headline: "Tu secundaria sigue siendo una meta posible.",
    intro: "Una ruta flexible para personas adultas que desean retomar sus estudios de secundaria, recuperar conocimientos y avanzar de acuerdo con su historia y disponibilidad.",
    whatsapp: "Hola, quiero orientación sobre ReStart Secundaria para adultos."
  },
  preparatoriaAdolescentes: {
    title: "ReStart Preparatoria para adolescentes | GōkuLab",
    description: "Acompañamiento para adolescentes que desean retomar o concluir preparatoria. Diagnóstico académico, plan individual y seguimiento.",
      level: "Preparatoria",
    stage: "Adolescentes",
    headline: "Construye tu siguiente etapa: preparatoria.",
    intro: "Una ruta para adolescentes que pausaron la preparatoria, necesitan recuperar confianza académica o buscan una estrategia para continuar sus estudios.",
    whatsapp: "Hola, quiero orientación sobre ReStart Preparatoria para adolescentes."
  },
  preparatoriaAdultos: {
    title: "ReStart Preparatoria para adultos | GōkuLab",
    description: "Acompañamiento para personas adultas que desean retomar o concluir preparatoria. Diagnóstico, plan individual y orientación sobre opciones oficiales.",
      level: "Preparatoria",
    stage: "Adultos",
    headline: "Retoma la preparatoria. Abre nuevas posibilidades.",
    intro: "Una ruta para personas adultas que desean concluir la preparatoria y compatibilizar el estudio con sus responsabilidades personales y laborales.",
    whatsapp: "Hola, quiero orientación sobre ReStart Preparatoria para adultos."
  }
};

function RutaReStart({ ruta }: { ruta: RutaConfig }) {
  const whatsapp = `https://wa.me/5612668168?text=${encodeURIComponent(ruta.whatsapp)}`;
  const canonical = `https://gokulab.mx/restart/${ruta.level.toLowerCase()}/${ruta.stage.toLowerCase()}`;
  return (
    <>
      <SEO
        title={ruta.title}
        description={ruta.description}
        url={canonical}
        schema={{
          "@context": "https://schema.org",
          "@type": "EducationalOccupationalProgram",
          "name": ruta.title,
          "provider": { "@type": "Organization", "name": "GōkuLab", "url": "https://gokulab.mx" }
        }}
      />
      <main className="min-h-screen bg-[#050A14] text-white">
        <section className="relative overflow-hidden px-4 pb-16 pt-36 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute -right-20 top-10 h-96 w-96 rounded-full bg-[#00C9FF]/15 blur-3xl" />
          <div className="relative mx-auto max-w-6xl">
            <AnimatedSection className="max-w-4xl">
              <span className="mb-5 inline-flex rounded-full border border-[#00C9FF]/30 bg-[#00C9FF]/10 px-4 py-2 text-sm font-bold text-[#7DE4FF]">GŌKULAB RESTART · {ruta.level.toUpperCase()} · {ruta.stage.toUpperCase()}</span>
              <h1 className="mb-6 text-5xl font-black leading-tight sm:text-6xl">{ruta.headline}</h1>
              <p className="mb-5 max-w-3xl text-xl leading-relaxed text-white/75">{ruta.intro}</p>
              <p className="mb-5 max-w-3xl rounded-xl border border-[#00C9FF]/20 bg-[#00C9FF]/5 p-4 text-sm text-[#BDEFFF]">{ruta.level === "Secundaria" && ruta.stage === "Adolescentes" ? "ReStart Secundaria para adolescentes está disponible desde los 15 años. La admisión y la alternativa oficial se revisan mediante diagnóstico." : ruta.level === "Preparatoria" ? "La ruta de preparatoria atiende adolescentes y adultos. Para ingresar a una modalidad oficial se requiere haber concluido secundaria y cumplir los requisitos de la convocatoria o institución correspondiente." : "La ruta para adultos se define según tus antecedentes escolares y los requisitos de la alternativa oficial aplicable."}</p>
              <p className="mb-8 max-w-3xl text-white/55">No partimos de un calendario fijo. Primero conocemos tu trayectoria, lo que ya has cursado, tus objetivos y tu disponibilidad; después construimos un plan individual.</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-extrabold text-[#050A14]"><MessageCircle size={19}/> Solicitar diagnóstico inicial</a>
                <Link to="/restart" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 px-7 py-4 font-bold">Ver las cuatro rutas ReStart <ArrowRight size={18}/></Link>
              </div>
            </AnimatedSection>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[#0A1222] px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-3 text-3xl font-black sm:text-4xl">Un acompañamiento en cinco etapas.</h2>
            <p className="mb-9 max-w-3xl text-white/60">El trabajo se adapta al punto de partida de cada persona. El alcance y el ritmo se acuerdan después del diagnóstico.</p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                ["01", "Diagnóstico", "Revisamos antecedentes escolares, conocimientos, fortalezas, necesidades y objetivos."],
                ["02", "Plan individual", "Definimos prioridades, estrategia de estudio, metas y una ruta compatible con tu situación."],
                ["03", "Acompañamiento académico", "Apoyamos la comprensión y práctica de los contenidos que requiere tu ruta educativa."],
                ["04", "Desarrollo personal", "Fortalecemos hábitos, autonomía, confianza, organización y perseverancia."],
                ["05", "Seguimiento", "Revisamos avances, ajustamos el plan y definimos los siguientes pasos."]
              ].map(([number, title, description]) => (
                <div key={number} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <span className="text-sm font-black text-[#00C9FF]">{number}</span>
                  <h3 className="my-2 text-xl font-black">{title}</h3>
                  <p className="text-sm leading-relaxed text-white/60">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="px-4 py-16">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
              <Compass className="mb-4 text-[#00C9FF]" size={30}/>
              <h2 className="mb-3 text-2xl font-black">¿Qué definimos en el diagnóstico?</h2>
              <ul className="space-y-3 text-white/65">
                <li>• Último grado cursado y documentación disponible.</li>
                <li>• Conocimientos que conviene reforzar.</li>
                <li>• Objetivo educativo y disponibilidad de estudio.</li>
                <li>• Alternativas oficiales y requisitos aplicables.</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
              <ShieldCheck className="mb-4 text-[#10B981]" size={30}/>
              <h2 className="mb-3 text-2xl font-black">Acompañamos; no acreditamos.</h2>
              <p className="mb-4 leading-relaxed text-white/60">GōkuLab ofrece orientación, formación y acompañamiento. No expide certificados oficiales ni sustituye a la SEP, INEA o a las instituciones autorizadas.</p>
              <p className="text-sm leading-relaxed text-white/50">La inscripción, evaluación, duración y acreditación dependen de la opción educativa oficial que corresponda a cada caso.</p>
            </div>
          </div>
        </section>
        <section className="px-4 pb-20">
          <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-[#0E7490] to-[#4C1D95] p-8 md:p-12">
            <Sparkles className="mb-4 text-[#FFE134]" size={30}/>
            <h2 className="mb-4 text-3xl font-black">Cada historia necesita una ruta propia.</h2>
            <p className="mb-7 max-w-2xl text-white/75">Conversemos para revisar tu situación y determinar el siguiente paso, sin prometer plazos ni acreditaciones que dependen de terceros.</p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 font-extrabold text-[#111827]">Hablar con GōkuLab <ArrowRight size={18}/></a>
          </div>
        </section>
      </main>
    </>
  );
}

export function ReStartSecundariaAdolescentes() { return <RutaReStart ruta={rutas.secundariaAdolescentes} />; }
export function ReStartSecundariaAdultos() { return <RutaReStart ruta={rutas.secundariaAdultos} />; }
export function ReStartPreparatoriaAdolescentes() { return <RutaReStart ruta={rutas.preparatoriaAdolescentes} />; }
export function ReStartPreparatoriaAdultos() { return <RutaReStart ruta={rutas.preparatoriaAdultos} />; }
