import { Link } from "react-router";
import { Instagram, Linkedin, Mail, Phone, MapPin, Facebook, MessageCircle, CalendarDays, Music2, Youtube } from "lucide-react";
import { useTheme } from "next-themes";
import logoGoku from "../../assets/logo.png";

export function Footer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer
      className="transition-colors duration-300"
      style={{
        background: isDark ? "#040810" : "#f9fafb",
        borderTop: isDark ? "1px solid rgba(0,201,255,0.1)" : "1px solid rgba(0,0,0,0.1)",
      }}
    >
      {/* CTA Banner */}
      <div
        className="py-16 px-4 transition-colors duration-300"
        style={{
          background: isDark
            ? "linear-gradient(135deg, rgba(0,201,255,0.08), rgba(124,58,237,0.08))"
            : "linear-gradient(135deg, rgba(0,201,255,0.05), rgba(124,58,237,0.05))",
          borderBottom: isDark
            ? "1px solid rgba(0,201,255,0.1)"
            : "1px solid rgba(0,0,0,0.1)",
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-white dark:text-white light:text-gray-900 mb-4 transition-colors duration-300"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)", fontWeight: 800 }}
          >
            ¿Listo para transformar tus ideas en posibilidades?
          </h2>
          <p
            className="text-white/60 dark:text-white/60 light:text-gray-600 mb-8 transition-colors duration-300"
            style={{ fontSize: "1.1rem" }}
          >
            Agenda una clase muestra, visita o conversación de orientación para conocer la ruta adecuada.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://tinyurl.com/AgendarCitaGokulab"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-white font-bold"
              style={{
                background: "linear-gradient(135deg, #00C9FF, #7C3AED)",
                transition: "all 0.2s ease",
                boxShadow: "0 4px 20px rgba(0,201,255,0.25)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              <CalendarDays size={20} />
              Agendar clase muestra o visita
            </a>
            <Link
              to="/cursos"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold border transition-all duration-300
                text-white dark:text-white light:text-gray-900
                border-white/30 dark:border-white/30 light:border-gray-300
                hover:border-white/60 dark:hover:border-white/60 light:hover:border-gray-500"
              style={{ transition: "all 0.2s ease" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = isDark
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(0,0,0,0.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "";
              }}
            >
              Ver todos los cursos
            </Link>
          </div>
        </div>
      </div>

      {/* Links Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center mb-6">
              <Link to="/">
                <img
                  src={logoGoku}
                  alt="GŌKU LAB"
                  className="h-14 sm:h-16 object-contain"
                  style={{
                    filter: isDark ? "drop-shadow(0 0 10px rgba(0,201,255,0.15))" : "none",
                    transition: "all 0.3s ease"
                  }}
                />
              </Link>
            </div>
            <p className="text-white/50 dark:text-white/50 light:text-gray-600 text-sm leading-relaxed mb-5 transition-colors duration-300">
              Transformamos personas y organizaciones para desarrollar mentes creativas. Educación, innovación y tecnología al servicio de las personas.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, label: "Instagram", href: "https://www.instagram.com/goku_lab/" },
                { Icon: Facebook, label: "Facebook", href: "https://www.facebook.com/GokuLabMx" },
                { Icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/gokulab/" },
                { Icon: Music2, label: "TikTok", href: "https://www.tiktok.com/@gku.lab" },
                { Icon: Youtube, label: "YouTube — Claudia", href: "https://www.youtube.com/@Flechadoradelaluna" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-gray-700 dark:text-white/80 hover:text-gray-950 dark:hover:text-white transition-colors"
                  style={{
                    background: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = isDark ? "rgba(0,201,255,0.18)" : "rgba(0,120,160,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)";
                  }}
                >
                  <Icon size={16} />
                  <span className="text-xs font-semibold">{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Cursos */}
          <div>
            <h4
              className="text-white dark:text-white light:text-gray-900 mb-4 transition-colors duration-300"
              style={{ fontWeight: 600 }}
            >
              Cursos
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Niñas, niños y adolescentes", href: "/cursos/ninos" },
                { label: "Para adultos", href: "/cursos/adultos" },
                { label: "Para empresas y gobierno", href: "/cursos/empresas" },
              ].map((item) => (
                <Link
                  key={item.href + item.label}
                  to={item.href}
                  className="text-sm text-white/50 dark:text-white/50 light:text-gray-600 hover:text-white/90 dark:hover:text-white/90 light:hover:text-gray-900 transition-colors duration-300"
                  style={{ transition: "color 0.2s ease" }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Sitio */}
          <div>
            <h4
              className="text-white dark:text-white light:text-gray-900 mb-4 transition-colors duration-300"
              style={{ fontWeight: 600 }}
            >
              Sitio
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Nosotros", href: "/nosotros" },
                { label: "Metodología", href: "/metodologia" },
                { label: "Diagnóstico", href: "/test" },
                { label: "Eventos", href: "/eventos" },
                { label: "Aprende, crea, innova", href: "/membresias" }, 
                { label: "Retoma tus estudios · ReStart", href: "/restart" }, 
                { label: "Apoyo académico", href: "/apoyo-academico" }, 
                { label: "Apoyos y becas", href: "/becas" },
                { label: "Contacto", href: "/contacto" },
                { label: "Sistema de gestión académica", href: "https://Horarios.gokulab.mx" },
                { label: "Test de inteligencias múltiples y emprendimiento", href: "https://test.gokulab.mx" },
              ].map((item) => 
                item.href.startsWith("http") ? (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/50 dark:text-white/50 light:text-gray-600 hover:text-white/90 dark:hover:text-white/90 light:hover:text-gray-900 transition-colors duration-300"
                    style={{ transition: "color 0.2s ease" }}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="text-sm text-white/50 dark:text-white/50 light:text-gray-600 hover:text-white/90 dark:hover:text-white/90 light:hover:text-gray-900 transition-colors duration-300"
                    style={{ transition: "color 0.2s ease" }}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Contacto */}
          <div>
            <h4
              className="text-white dark:text-white light:text-gray-900 mb-4 transition-colors duration-300"
              style={{ fontWeight: 600 }}
            >
              Contacto
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { icon: Phone, text: "5612668168" },
                { icon: Mail, text: "contacto@gokulab.mx" },
                { icon: MapPin, text: "GŌKU LAB – Sede Principal", isBold: true },
                { icon: MapPin, text: "Av. Vía Adolfo López Mateos 201-local 418, Sta Cruz Acatlan, 53150 Naucalpan de Juárez, Méx.", noIcon: true },
              ].map(({ icon: Icon, text, isBold, noIcon }) => (
                <div key={text} className="flex items-start gap-3">
                  {!noIcon && <Icon size={16} className="text-[#00C9FF] mt-0.5 shrink-0" />}
                  {noIcon && <div className="w-4" />}
                  <span
                    className={`text-sm text-white/50 dark:text-white/50 light:text-gray-600 transition-colors duration-300 ${
                      isBold ? "font-semibold" : ""
                    }`}
                  >
                    {text}
                  </span>
                </div>
              ))}
              <div className="flex items-start gap-3">
                <MessageCircle size={16} className="text-[#00C9FF] mt-0.5 shrink-0" />
                <a
                  href="https://wa.me/5612668168"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/50 dark:text-white/50 light:text-gray-600 hover:text-white/90 transition-colors duration-300"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors duration-300"
          style={{
            borderTop: isDark
              ? "1px solid rgba(255,255,255,0.06)"
              : "1px solid rgba(0,0,0,0.1)",
          }}
        >
          <p className="text-white/30 dark:text-white/30 light:text-gray-500 text-sm transition-colors duration-300">
            © 2026 GŌKU LAB. Todos los derechos reservados.
          </p>
          <div className="flex gap-5">
            {["Privacidad", "Términos", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm text-white/30 dark:text-white/30 light:text-gray-500 hover:text-white/60 dark:hover:text-white/60 light:hover:text-gray-700 transition-colors duration-300"
                style={{ transition: "color 0.2s ease" }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}