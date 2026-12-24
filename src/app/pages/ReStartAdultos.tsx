import { Link } from "react-router";
import { ArrowRight, BookOpen, BriefcaseBusiness, CheckCircle2, MessageCircle, Monitor, Sparkles } from "lucide-react";
import { SEO } from "../components/SEO";
import { AnimatedSection } from "../components/AnimatedSection";

const WHATSAPP = "https://wa.me/5612668168?text=Hola%2C%20quiero%20orientaci%C3%B3n%20sobre%20ReStart%20Adultos.";

const modules = [
  ["01", "Reencuentro con el aprendizaje", "Historia educativa, objetivos personales, diagnóstico y fortalezas."],
  ["02", "Confianza, hábitos y autonomía", "Organización del tiempo, metas pequeñas y estrategias para estudiar."],
  ["03", "Habilidades fundamentales", "Lectura comprensiva, escritura funcional, razonamiento matemático y pensamiento crítico."],
  ["04", "Competencias digitales e IA", "Dispositivos, archivos, productividad, seguridad digital e IA responsable."],
  ["05", "Aplicación práctica y proyecto", "Resolver una necesidad personal, familiar o laboral con herramientas digitales."],
  ["06", "Continuidad y plan de crecimiento", "Ruta individual y plan de práctica y aprendizaje a 90/180 días."],
];

export function ReStartAdultos() {
  return (
    <>
      <SEO
        title="ReStart Adultos | Retoma tus estudios y actualiza tus habilidades | GōkuLab"
        description="ReStart Adultos acompaña a personas que desean concluir secundaria o preparatoria, recuperar conocimientos y actualizar sus habilidades digitales."
        url="https://gokulab.mx/restart/adultos"
        schema={{ "@context": "https://schema.org", "@type": "EducationalOccupationalProgram", "name": "GōkuLab ReStart Adultos", "timeToComplete": "P12W", "provider": { "@type": "Organization", "name": "GōkuLab", "url": "https://gokulab.mx" } }}
      />
      <div className="min-h-screen bg-[#050A14] text-white">
        <section className="relative overflow-hidden px-4 pb-16 pt-36 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-[#00C9FF]/15 blur-3xl" />
          <div className="relative mx-auto max-w-6xl">
            <AnimatedSection className="max-w-4xl">
              <span className="mb-5 inline-flex rounded-full border border-[#00C9FF]/30 bg-[#00C9FF]/10 px-4 py-2 text-sm font-bold text-[#7DE4FF]">GŌKULAB RESTART · ADULTOS</span>
              <h1 className="mb-6 text-5xl font-black leading-tight sm:text-6xl">Nunca es tarde para <span className="bg-gradient-to-r from-[#00C9FF] to-[#10B981] bg-clip-text text-transparent">volver a aprender.</span></h1>
              <p className="mb-5 max-w-3xl text-xl leading-relaxed text-white/75">Para personas adultas que desean retomar sus estudios, concluir secundaria o preparatoria, recuperar conocimientos o actualizarse para la vida digital y laboral.</p>
              <p className="mb-8 max-w-3xl text-white/55">El punto de partida no es la edad ni el tiempo que ha pasado: es tu objetivo, tu experiencia y lo que necesitas aprender ahora.</p>
              <div className="flex flex-col gap-3 sm:flex-row"><a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-extrabold text-[#050A14]"><MessageCircle size={19}/> Solicitar orientación</a><Link to="/restart" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 px-7 py-4 font-bold">Ver todas las rutas ReStart <ArrowRight size={18}/></Link></div>
            </AnimatedSection>
            <div className="mt-12 grid gap-4 sm:grid-cols-3">{[["12 semanas","Ciclo inicial"],["6 módulos · 24 sesiones","Estructura formativa"],["2 rutas","Continuidad o actualización"]].map(([v,l])=><div key={v} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><p className="text-2xl font-black text-[#FFE134]">{v}</p><p className="mt-1 text-sm text-white/55">{l}</p></div>)}</div>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[#0A1222] px-4 py-16">
          <div className="mx-auto max-w-6xl"><h2 className="mb-3 text-3xl font-black sm:text-4xl">Dos rutas. Un mismo propósito.</h2><p className="mb-8 max-w-3xl text-white/60">Todos los participantes comparten un núcleo de aprendizaje y acompañamiento. Después del diagnóstico se define la ruta principal y se integran actividades complementarias cuando aportan valor.</p>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-3xl border border-[#00C9FF]/20 bg-[#00C9FF]/[0.05] p-7"><BookOpen className="mb-5 text-[#00C9FF]" size={30}/><h3 className="mb-3 text-2xl font-black">Ruta A · Continuidad educativa</h3><p className="mb-4 text-white/65">Para personas que no concluyeron secundaria o preparatoria.</p><ul className="space-y-2 text-sm text-white/60"><li>• Revisar el último grado cursado y antecedentes disponibles.</li><li>• Identificar opciones oficiales vigentes y sus requisitos.</li><li>• Reforzar lectura, escritura, matemáticas y hábitos de estudio.</li><li>• Construir un plan compatible con trabajo y familia.</li></ul><p className="mt-5 text-sm font-bold text-[#7DE4FF]">Entregable: plan individual y carpeta de evidencias.</p></div>
              <div className="rounded-3xl border border-[#10B981]/20 bg-[#10B981]/[0.05] p-7"><BriefcaseBusiness className="mb-5 text-[#10B981]" size={30}/><h3 className="mb-3 text-2xl font-black">Ruta B · Actualización y reactivación</h3><p className="mb-4 text-white/65">Para personas que concluyeron sus estudios, pero desean recuperar conocimientos y actualizarse.</p><ul className="space-y-2 text-sm text-white/60"><li>• Recuperar confianza y estrategias para aprender.</li><li>• Reforzar lectura, escritura, matemáticas y pensamiento crítico.</li><li>• Desarrollar autonomía digital y productividad.</li><li>• Incorporar inteligencia artificial con criterio y responsabilidad.</li><li>• Aplicar lo aprendido a un reto real.</li></ul><p className="mt-5 text-sm font-bold text-[#6EE7B7]">Entregable: proyecto práctico y portafolio digital básico.</p></div>
            </div>
          </div>
        </section>
        <section className="px-4 py-16"><div className="mx-auto max-w-6xl"><h2 className="mb-3 text-3xl font-black sm:text-4xl">Un programa práctico y ajustado a tu punto de partida.</h2><p className="mb-8 max-w-3xl text-white/60">6 módulos de 4 sesiones. La profundidad de cada tema se ajusta al diagnóstico y a la ruta del participante.</p><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{modules.map(([n,t,d])=><div key={n} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"><span className="text-sm font-black text-[#00C9FF]">{n}</span><h3 className="my-2 text-lg font-black">{t}</h3><p className="text-sm leading-relaxed text-white/55">{d}</p></div>)}</div></div></section>
        <section className="border-y border-white/10 bg-[#0A1222] px-4 py-14"><div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3"><div><Monitor className="mb-3 text-[#00C9FF]" size={28}/><h3 className="mb-2 font-black">Autonomía digital</h3><p className="text-sm text-white/55">Dispositivos, archivos, correo, documentos, hojas de cálculo y trámites en línea.</p></div><div><Sparkles className="mb-3 text-[#FFE134]" size={28}/><h3 className="mb-2 font-black">IA con criterio</h3><p className="text-sm text-white/55">Usos, límites, seguridad y verificación de resultados de inteligencia artificial.</p></div><div><CheckCircle2 className="mb-3 text-[#10B981]" size={28}/><h3 className="mb-2 font-black">Plan de continuidad</h3><p className="text-sm text-white/55">Metas, evidencias y próximos pasos educativos o de actualización.</p></div></div></section>
        <section className="px-4 py-16"><div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-gradient-to-br from-[#111D32] to-[#0A0F1E] p-8 md:p-12"><h2 className="mb-4 text-3xl font-black">Tu experiencia cuenta. Tu siguiente etapa también.</h2><p className="mb-7 max-w-3xl text-white/60">En la conversación inicial revisamos tu trayectoria, objetivos, disponibilidad y acceso a dispositivos para orientar la ruta adecuada.</p><a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00C9FF] to-[#7C3AED] px-6 py-4 font-extrabold">Solicitar conversación de orientación <ArrowRight size={18}/></a><p className="mt-6 text-xs leading-relaxed text-white/40">GōkuLab ofrece acompañamiento, formación y orientación. No sustituye a SEP, INEA ni a otras instituciones educativas, y no expide certificados oficiales. La inscripción, evaluación y certificación corresponden a las instituciones competentes. La duración del ciclo de acompañamiento no implica que la acreditación oficial pueda concluirse en ese plazo.</p></div></section>
      </div>
    </>
  );
}
