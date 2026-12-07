import { useState } from "react";
import { Brain, Sparkles, FlaskConical, Puzzle, Rocket } from "lucide-react";

// 1. TUS TECNOLOGÍAS ORIGINALES (INTACTAS)
const technologies = [
  { name: "Scratch", image: "https://cdn.simpleicons.org/scratch/4D97FF", color: "#FF8C00" },
  { name: "Python", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", color: "#3776AB" },
  { name: "Roblox", image: "https://cdn.jsdelivr.net/npm/simple-icons@16.40.0/icons/robloxstudio.svg", color: "#000000" },
  { name: "Unity", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unity/unity-original.svg", color: "#424242" },
  { name: "HTML / CSS", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg", color: "#E34F26" },
  { name: "JavaScript", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", color: "#F7DF1E" },
  { name: "Canva", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg", color: "#00C4CC" },
  { name: "Tinkercad", image: "https://cdn.iconscout.com/icon/free/png-256/free-tinkercad-logo-icon-download-in-svg-png-gif-file-formats--technology-social-media-vol-6-pack-logos-icons-2945199.png?f=webp&w=256", color: "#0055A4" },
  { name: "Micro:bit", image: "https://cdn.simpleicons.org/microbit/00D800", color: "#00D800" },
  { name: "Google Suite", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/google/google-original.svg", color: "#4285F4" },
  { name: "ChatGPT / OpenAI", image: "https://img.icons8.com/ios-filled/512/10A37F/chatgpt.png", color: "#10A37F" },
];

const allTechs = [...technologies, ...technologies];

// 2. LAS NUEVAS CAPACIDADES HUMANAS
const capabilities = [
  { title: "Pensar", desc: "Lógica y análisis", icon: Brain, color: "#00C9FF" },
  { title: "Imaginar", desc: "Creatividad y curiosidad", icon: Sparkles, color: "#7C3AED" },
  { title: "Experimentar", desc: "Aprender haciendo", icon: FlaskConical, color: "#FFE134" },
  { title: "Resolver", desc: "Enfrentar problemas", icon: Puzzle, color: "#10B981" },
  { title: "Crear", desc: "Ideas en proyectos", icon: Rocket, color: "#FF6B35" },
];

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result, 16)}, ${parseInt(result, 16)}, ${parseInt(result, 16)}`
    : "0,0,0";
}

export function TechScroll() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="w-full relative flex flex-col items-center">
      
      {/* SECCIÓN 1: CAPACIDADES HUMANAS (Protagonistas) */}
      <div className="w-full max-w-6xl mx-auto px-4 mb-16 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {capabilities.map((cap) => (
            <div 
              key={cap.title}
              className="group bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center text-center hover:bg-white/10 transition-colors duration-300 hover:-translate-y-1"
            >
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: `${cap.color}15`, color: cap.color }}
              >
                <cap.icon size={24} />
              </div>
              <h3 className="font-black text-white text-sm md:text-base mb-1">{cap.title}</h3>
              <p className="text-[10px] md:text-xs text-gray-400">{cap.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SECCIÓN 2: MARQUESINA DE TECNOLOGÍAS (Tu código original adaptado) */}
      <div 
        className="relative overflow-hidden w-full" 
        style={{ 
          padding: "8px 0",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
          maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)"
        }}
      >
        <div
          className="flex gap-4 items-center motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center"
          style={{
            animation: "scrollTech 35s linear infinite",
            width: "max-content",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.animationPlayState = "paused")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.animationPlayState = "running")
          }
        >
          {allTechs.map((tech, i) => {
            const isHovered = hoveredIndex === i;
            
            return (
              <div
                key={`${tech.name}-${i}`}
                className={`flex flex-col items-center justify-center gap-2 px-5 py-4 w-28 h-28 rounded-2xl cursor-pointer shrink-0 transition-all duration-300 
                  ${!isHovered && "bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 border"}`}
                style={{
                  background: isHovered
                    ? `rgba(${hexToRgb(tech.color)}, 0.15)`
                    : "var(--tw-bg-opacity, transparent)",
                  border: `1px solid ${
                    isHovered ? tech.color + "55" : "transparent"
                  }`,
                  transform: isHovered ? "translateY(-4px)" : "none",
                }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <img 
                  src={tech.image} 
                  alt={`${tech.name} logo`} 
                  className="w-10 h-10 object-contain drop-shadow-sm transition-transform duration-300"
                  style={{
                    transform: isHovered ? "scale(1.1)" : "scale(1)"
                  }}
                />
                <span
                  className="text-xs whitespace-nowrap transition-colors duration-300"
                  style={{
                    color: isHovered ? tech.color : "currentColor",
                    fontWeight: isHovered ? 600 : 400,
                    opacity: isHovered ? 1 : 0.6,
                  }}
                >
                  {tech.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Estilos para la animación y accesibilidad */}
      <style>{`
        @keyframes scrollTech {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .motion-reduce\\:animate-none {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}