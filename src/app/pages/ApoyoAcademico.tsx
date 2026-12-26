import { Link } from "react-router";
import { ArrowRight, BookOpen, Calculator, ClipboardCheck, MessageCircle, Brain, CalendarDays } from "lucide-react";
import { SEO } from "../components/SEO";
import { AnimatedSection } from "../components/AnimatedSection";

const WHATSAPP = "https://wa.me/5612668168?text=Hola%2C%20quiero%20consultar%20grupos%2C%20horarios%20y%20disponibilidad%20de%20apoyo%20acad%C3%A9mico.";
const APPOINTMENT_URL = "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0Broyf7qeeDcsD7VXMCW3GyUFD8xP-BjEG2YvwupZ8Px2OMMYyxlhlgT0fif2Oh0LbvuiB2EXd";

const services = [
  { icon: BookOpen, title: "Ayudantías y apoyo con tareas", text: "Acompañamiento para comprender los temas, organizar el trabajo escolar y avanzar con mayor autonomía." },
  { icon: Calculator, title: "Regularización en matemáticas", text: "Refuerzo paso a paso para primaria, secundaria y preparatoria, con ejercicios y problemas adecuados al grado escolar." },
  { icon: Brain, title: "Hábitos y estrategias de aprendizaje", text: "Herramientas para fortalecer la comprensión, el razonamiento, la organización y la confianza al aprender." },
];

export function ApoyoAcademico() {
  return (
    <>
      <SEO
        title="Ayudantías, apoyo con tareas y regularización académica | GōkuLab"
        description="Apoyo académico para estudiantes: ayudantías, asistencia para tareas y regularización. Consulta grupos y horarios por WhatsApp o agenda una orientación en GōkuLab."
        url="https://gokulab.mx/apoyo-academico"
        schema={{ "@context": "https://schema.org", "@type": "Service", "name": "Apoyo académico GōkuLab", "serviceType": "Ayudantías, apoyo con tareas y regularización académica", "provider": { "@type": "Organization", "name": "GōkuLab", "url": "https://gokulab.mx" } }}
      />
      <div className="min-h-screen bg-[#050A14] text-white">
        <section className="px-4 pb-16 pt-36 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <AnimatedSection className="max-w-4xl">
              <span className="mb-5 inline-flex rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-4 py-2 text-sm font-bold text-[#6EE7B7]">APRENDER CON ACOMPAÑAMIENTO</span>
              <h1 className="mb-6 text-5xl font-black leading-tight sm:text-6xl">No te quedes con la duda. <span className="bg-gradient-to-r from-[#00C9FF] to-[#10B981] bg-clip-text text-transparent">Entiende, practica y avanza.</span></h1>
              <p className="mb-9 max-w-3xl text-xl leading-relaxed text-white/65">En GōkuLab creemos que cada persona puede aprender cuando encuentra la explicación, la práctica y el acompañamiento adecuados. Conoce nuestras opciones de ayudantías, apoyo con tareas y regularización.</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-7 py-4 font-extrabold text-[#050A14]"><MessageCircle size={20} /> Consultar grupos y horarios</a>
                <a href={APPOINTMENT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-2xl border border-white/20 px-7 py-4 font-bold"><CalendarDays size={20} /> Agendar una orientación</a>
              </div>
            </AnimatedSection>
          </div>
        </section>
        <section className="border-y border-white/10 bg-[#0A1222] px-4 py-16">
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
            {services.map((item, i) => {
              const Icon = item.icon;
              return <AnimatedSection key={item.title} delay={i * 80} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00C9FF]/10 text-[#00C9FF]"><Icon size={28} /></div>
                <h2 className="mb-3 text-xl font-black">{item.title}</h2>
                <p className="leading-relaxed text-white/60">{item.text}</p>
              </AnimatedSection>;
            })}
          </div>
        </section>
        <section className="px-4 py-14">
          <div className="mx-auto max-w-6xl rounded-3xl border border-[#00C9FF]/20 bg-[#00C9FF]/[0.04] p-7 md:p-10">
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <span className="text-xs font-extrabold tracking-[.18em] text-[#7DE4FF]">PROGRAMA DISPONIBLE EN EL CATÁLOGO</span>
                <h2 className="mb-3 mt-2 text-3xl font-black">Regularización en matemáticas</h2>
                <p className="mb-4 max-w-3xl leading-relaxed text-white/60">Para estudiantes de 6 años en adelante, con contenidos ajustados a primaria, secundaria o preparatoria. Se trabajan operaciones, fracciones, álgebra, geometría, funciones y otros temas según el nivel.</p>
                <div className="flex flex-wrap gap-3 text-sm text-white/65"><span className="rounded-full border border-white/10 px-3 py-2">Sesión semanal de 90 minutos</span><span className="rounded-full border border-white/10 px-3 py-2">Grupos reducidos</span><span className="rounded-full border border-white/10 px-3 py-2">Guía personalizada</span></div>
              </div>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 font-extrabold text-[#050A14]">Consultar grupo y nivel <ArrowRight size={18}/></a>
            </div>
          </div>
        </section>
        <section className="px-4 py-16">
          <div className="mx-auto grid max-w-6xl items-center gap-8 rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#111D32] to-[#0A0F1E] p-8 md:grid-cols-[1fr_auto] md:p-12">
            <div><ClipboardCheck className="mb-4 text-[#FFE134]" size={32} /><h2 className="mb-3 text-3xl font-black">Empecemos por entender qué necesitas.</h2><p className="max-w-2xl text-white/60">Cuéntanos el nivel escolar, la materia y los temas que quieres reforzar. Te orientaremos sobre las opciones disponibles.</p></div>
            <div className="flex flex-col gap-3">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00C9FF] to-[#7C3AED] px-6 py-4 font-extrabold"><MessageCircle size={18}/> Consultar por WhatsApp <ArrowRight size={18} /></a>
              <a href={APPOINTMENT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-4 font-bold"><CalendarDays size={18}/> Agendar orientación</a>
            </div>
          </div>
          <div className="mx-auto mt-8 max-w-6xl text-center"><Link to="/restart" className="font-semibold text-[#7DE4FF] hover:underline">¿Interrumpiste tus estudios? Conoce ReStart →</Link></div>
        </section>
      </div>
    </>
  );
}
