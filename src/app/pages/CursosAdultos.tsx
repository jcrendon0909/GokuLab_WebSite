import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router";
import { AnimatedSection } from "../components/AnimatedSection";
import { AudienceTabs } from "../components/AudienceTabs";
import { useTheme } from "next-themes";
import { Clock, Users, BarChart2, Monitor, MessageCircle, Filter, Briefcase, TrendingUp } from "lucide-react";
import { CourseData } from "../../Data/courses";
import { fetchAllCourses } from "../../Data/courseService";
import { SEO } from "../components/SEO";

type Category = "todos" | "ia" | "programacion" | "negocios" | "digital";

const categories: { id: Category | "todos"; label: string; emoji: string }[] = [
  { id: "todos", label: "Todos", emoji: "📚" }, { id: "ia", label: "Inteligencia Artificial", emoji: "🧠" },
  { id: "programacion", label: "Programación", emoji: "💻" }, { id: "digital", label: "Habilidades Digitales", emoji: "📱" },
  { id: "negocios", label: "Negocios y Liderazgo", emoji: "💼" },
];

export function CursosAdultos() {
  const [activeCategory, setActiveCategory] = useState<Category | "todos">("todos");
  const [cursos, setCursos] = useState<CourseData[]>([]);
  const { theme } = useTheme();

  useEffect(() => {
    fetchAllCourses().then(data => setCursos(data));
  }, []);

  const dynamicCourses = useMemo(() => {
    return cursos
      .filter(c => c.targetAudience.includes("adults"))
      .map(c => {
        let cat: Category = "digital";
        if (c.title.toLowerCase().includes("ia") || c.title.toLowerCase().includes("inteligencia")) cat = "ia";
        else if (c.title.toLowerCase().includes("python") || c.title.toLowerCase().includes("programación")) cat = "programacion";
        else if (c.title.toLowerCase().includes("proyectos") || c.title.toLowerCase().includes("conflictos") || c.title.toLowerCase().includes("gobernanza")) cat = "negocios";

        return {
          ...c,
          desc: c.subtitle,
          category: cat,
          img: c.imgKey ? `https://media.gokulab.mx/Galery/${c.imgKey}` : "https://media.gokulab.mx/Galery/pagina-principal1.jpg",
        };
      })
      .sort((a, b) => (a.orden_adults || 99) - (b.orden_adults || 99));
  }, [cursos]);

  const filtered = dynamicCourses.filter((c) => activeCategory === "todos" || c.category === activeCategory);

  return (
    <>
      <SEO title="Cursos de Tecnología e IA para Adultos y Profesionales | GōkuLab" description="Cursos de tecnología para adultos y profesionales: inteligencia artificial, programación, habilidades digitales y herramientas para impulsar proyectos y actualizar tu perfil." url="https://gokulab.mx/cursos/adultos" schema={{ "@context": "https://schema.org", "@type": "ItemList", "name": "Cursos para adultos en GōkuLab", "description": "Programas de reconversión profesional y habilidades digitales para adultos." }} />
      <div className="min-h-screen transition-colors duration-500" style={{ background: theme === "dark" ? "linear-gradient(180deg, #050A14 0%, #0A1E2E 50%, #050A14 100%)" : "linear-gradient(180deg, #f0fdf4 0%, #e0f2fe 50%, #f0fdf4 100%)" }}>
        <div className="pt-20"><AudienceTabs active="adultos" /></div>
        <section className="pt-16 pb-16 px-4 relative overflow-hidden">
          <div className="max-w-5xl mx-auto text-center relative z-10">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm mb-6 backdrop-blur-sm" style={{ background: "rgba(0,201,255,0.1)", border: "1px solid rgba(0,201,255,0.3)" }}>
                <Briefcase size={18} className="text-[#00C9FF]" /><span className="text-gray-900 dark:text-white font-bold">Profesionales y Adultos</span><TrendingUp size={18} className="text-[#10B981]" />
              </div>
              <h1 className="text-gray-900 dark:text-white mb-6" style={{ fontSize: "clamp(2.2rem, 6vw, 4.5rem)", fontWeight: 900, lineHeight: 1.15 }}>
                <span style={{ background: "linear-gradient(90deg, #00C9FF, #10B981)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Evoluciona tu Carrera</span>
                <div className="text-gray-900 dark:text-white mt-2" style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)" }}>Cursos Tech para Adultos</div>
              </h1>
              <p className="text-gray-700 dark:text-white/80 max-w-2xl mx-auto mb-8 text-lg">La tecnología avanza rápido. No te quedes atrás. Aprende Inteligencia Artificial, domina el entorno digital o prepara a tu equipo para el futuro.</p>
            </AnimatedSection>
          </div>
        </section>
        <section className="py-4 px-4 sticky top-20 z-40" style={{ background: theme === "dark" ? "rgba(5,10,20,0.95)" : "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)", borderBottom: theme === "dark" ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.1)" }}>
          <div className="max-w-7xl mx-auto flex items-center gap-3 overflow-x-auto pb-1 scrollbar-hide">
            <Filter size={18} className="text-gray-400 shrink-0" />
            {categories.map((cat) => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold shrink-0 transition-all duration-300" style={{ background: activeCategory === cat.id ? "linear-gradient(135deg, #00C9FF, #10B981)" : (theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)"), color: activeCategory === cat.id ? "#fff" : (theme === "dark" ? "#fff" : "#111827"), border: activeCategory === cat.id ? "none" : (theme === "dark" ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.08)") }}>
                <span>{cat.emoji}</span><span>{cat.label}</span>
              </button>
            ))}
          </div>
        </section>
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((course, i) => (
                <AnimatedSection key={course.id} delay={i * 60}>
                  <div className="rounded-3xl overflow-hidden flex flex-col h-full group relative transition-all duration-300 hover:-translate-y-2" style={{ background: theme === "dark" ? `linear-gradient(135deg, ${course.color}10, rgba(5,10,20,0.95))` : `linear-gradient(135deg, ${course.color}05, rgba(255,255,255,0.95))`, border: theme === "dark" ? `1px solid ${course.color}30` : `1px solid ${course.color}20` }}>
                    <div className="relative h-56 overflow-hidden">
                      <img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => { (e.target as HTMLImageElement).src = "https://media.gokulab.mx/Galery/pagina-principal1.jpg"; }} />
                      <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${course.color}cc, transparent)` }} />
                      <div className="absolute top-3 left-3 flex flex-col gap-2">
                        <span className="text-xs px-3 py-1.5 rounded-full font-bold bg-black/60 text-white backdrop-blur-sm">{course.price}</span>
                        <span className="text-xs px-3 py-1.5 rounded-full font-bold w-fit" style={{ background: course.color, color: "#fff" }}>{course.level}</span>
                      </div>
                      <div className="absolute bottom-3 right-3 text-4xl drop-shadow-lg">{course.emoji}</div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-gray-900 dark:text-white mb-2 font-black text-base">{course.title}</h3>
                      <p className="text-gray-600 dark:text-white/60 text-sm mb-4 flex-1 line-clamp-2">{course.desc}</p>
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        {[{ icon: Users, text: course.age }, { icon: Clock, text: course.duration }, { icon: BarChart2, text: course.level }, { icon: Monitor, text: course.modality.split(",")[0] }].map(({ icon: Icon, text }) => (
                          <div key={text} className="flex items-center gap-2"><Icon size={14} className="text-gray-400" /><span className="text-gray-600 dark:text-white/60 text-xs font-medium">{text}</span></div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">{(course.techs || []).slice(0, 3).map((tech) => (<span key={tech} className="text-xs px-3 py-1 rounded-full font-bold" style={{ background: `${course.color}20`, color: course.color, border: `1px solid ${course.color}40` }}>{tech}</span>))}</div>
                      <div className="flex gap-2 mt-auto">
                        <Link to={`/cursos/adultos/${course.id}`} className="flex-1 py-3 rounded-2xl text-center text-sm font-black text-white transition-opacity hover:opacity-90" style={{ background: `linear-gradient(135deg, ${course.color}, ${course.color}dd)` }}>Ver programa</Link>
                        <a href={`https://wa.me/5612668168?text=Hola,%20me%20interesa%20el%20curso%20${encodeURIComponent(course.title)}`} target="_blank" rel="noopener noreferrer" className="p-3 rounded-2xl flex items-center justify-center text-[#25D366]" style={{ background: theme === "dark" ? "#25D36620" : "#25D36615" }}><MessageCircle size={18} /></a>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
        <section className="px-4 pb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-gray-900 dark:text-white text-2xl md:text-3xl font-black mb-4 text-center">Cursos de tecnología para adultos y profesionales</h2>
            <p className="text-gray-700 dark:text-white/80 text-base md:text-lg leading-relaxed mb-4">
              Aprender tecnología no tiene una edad ni un único punto de partida. En GōkuLab, las personas adultas pueden actualizar sus habilidades, explorar nuevas herramientas y convertir sus ideas en proyectos, con experiencias de aprendizaje enfocadas en la práctica.
            </p>
            <p className="text-gray-600 dark:text-white/70 leading-relaxed mb-4">
              Explora programas de inteligencia artificial, programación, habilidades digitales, negocios y liderazgo. Elige el área que responde a tus objetivos: mejorar tu desempeño profesional, incorporar herramientas digitales a tu actividad o desarrollar una iniciativa propia.
            </p>
            <p className="text-gray-600 dark:text-white/70 leading-relaxed">
              No necesitas asumir que todos parten del mismo nivel. Conoce los programas disponibles y conversa con nuestro equipo para identificar una ruta de aprendizaje acorde con tu experiencia y tus metas.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}