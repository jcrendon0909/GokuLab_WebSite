import { Link } from "react-router";
import { Instagram, Linkedin, Mail, Phone, MapPin, Facebook, MessageCircle, CalendarDays } from "lucide-react";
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
                { Icon: Facebook, label: "Facebook", href: "<!DOCTYPE html>
<html lang="es">
  <head>
    <!-- Google Tag Manager -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-WDP24X3T');</script>
    <!-- End Google Tag Manager -->

    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    
    <!-- Título y descripción por defecto -->
    <title>GōkuLab | Juega, Aprende y Emprende</title>
    <meta name="description" content="Academia de tecnología para niños, jóvenes y adultos. Aprende programación, robótica, IA y diseño con proyectos reales y expertos de la industria." />
    <meta name="author" content="GōkuLab" />
    <meta name="theme-color" content="#050A14" />

    <!-- Open Graph (WhatsApp, Facebook, LinkedIn) -->
    <meta property="og:title" content="GōkuLab | Juega, Aprende y Emprende" />
    <meta property="og:description" content="Academia de tecnología para niños, jóvenes y adultos. Aprende programación, robótica, IA y diseño." />
    <meta property="og:image" content="https://media.gokulab.mx/Galery/pagina-principal1.jpg" />
    <meta property="og:url" content="https://gokulab.mx" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GōkuLab" />
    <!-- ID de la App de Facebook -->
    <meta property="fb:app_id" content="1288292123466170" />

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="GōkuLab | Juega, Aprende y Emprende" />
    <meta name="twitter:description" content="Academia de tecnología para niños, jóvenes y adultos." />
    <meta name="twitter:image" content="https://media.gokulab.mx/Galery/pagina-principal1.jpg" />

    <!-- 🔥 SCHEMA ESTÁTICO: Para que Google, WhatsApp y Redes Sociales lean la info sin ejecutar React -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "GōkuLab",
      "alternateName": "GōkuLab-Algorithmics Satélite - Naucalpan",
      "url": "https://gokulab.mx",
      "logo": "https://media.gokulab.mx/Galery/logo-gokulab.png",
      "image": "https://media.gokulab.mx/Galery/pagina-principal1.jpg",
      "description": "Academia de tecnología para niños, jóvenes y adultos. Programación, robótica, IA y diseño.",
      "telephone": "+52-56-1266-8168",
      "email": "contacto@gokulab.mx",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Av. Adolfo López Mateos 201-418, Sta Cruz Acatlán",
        "addressLocality": "Naucalpan de Juárez",
        "addressRegion": "Méx.",
        "postalCode": "53150",
        "addressCountry": "MX"
      },
      "sameAs": [
        "https://www.facebook.com/GokuLabMx/",
        <!DOCTYPE html>
<html lang="es">
  <head>
    <!-- Google Tag Manager -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-WDP24X3T');</script>
    <!-- End Google Tag Manager -->

    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    
    <!-- Título y descripción por defecto -->
    <title>GōkuLab | Juega, Aprende y Emprende</title>
    <meta name="description" content="Academia de tecnología para niños, jóvenes y adultos. Aprende programación, robótica, IA y diseño con proyectos reales y expertos de la industria." />
    <meta name="author" content="GōkuLab" />
    <meta name="theme-color" content="#050A14" />

    <!-- Open Graph (WhatsApp, Facebook, LinkedIn) -->
    <meta property="og:title" content="GōkuLab | Juega, Aprende y Emprende" />
    <meta property="og:description" content="Academia de tecnología para niños, jóvenes y adultos. Aprende programación, robótica, IA y diseño." />
    <meta property="og:image" content="https://media.gokulab.mx/Galery/pagina-principal1.jpg" />
    <meta property="og:url" content="https://gokulab.mx" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GōkuLab" />
    <!-- ID de la App de Facebook -->
    <meta property="fb:app_id" content="1288292123466170" />

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="GōkuLab | Juega, Aprende y Emprende" />
    <meta name="twitter:description" content="Academia de tecnología para niños, jóvenes y adultos." />
    <meta name="twitter:image" content="https://media.gokulab.mx/Galery/pagina-principal1.jpg" />

    <!-- 🔥 SCHEMA ESTÁTICO: Para que Google, WhatsApp y Redes Sociales lean la info sin ejecutar React -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "GōkuLab",
      "alternateName": "GōkuLab-Algorithmics Satélite - Naucalpan",
      "url": "https://gokulab.mx",
      "logo": "https://media.gokulab.mx/Galery/logo-gokulab.png",
      "image": "https://media.gokulab.mx/Galery/pagina-principal1.jpg",
      "description": "Academia de tecnología para niños, jóvenes y adultos. Programación, robótica, IA y diseño.",
      "telephone": "+52-56-1266-8168",
      "email": "contacto@gokulab.mx",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Av. Adolfo López Mateos 201-418, Sta Cruz Acatlán",
        "addressLocality": "Naucalpan de Juárez",
        "addressRegion": "Méx.",
        "postalCode": "53150",
        "addressCountry": "MX"
      },
      "sameAs": [
        "https://www.facebook.com/GokuLabMx/",
        "https://www.instagram.com/goku_lab/",
        "https://www.linkedin.com/company/gokulab/"
      ]
    }
    </script>

    <!-- Favicons -->
    <link rel="icon" type="image/x-icon" href="/favicon.ico" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />

    <!-- Fuentes -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    
    <style>
      html, body { height: 100%; margin: 0; } 
      #root { height: 100%; font-family: 'Inter', sans-serif; }
    </style>
  </head>

  <body>
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WDP24X3T"
    height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->

    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
,
        "https://www.linkedin.com/company/gokulab/"
      ]
    }
    </script>

    <!-- Favicons -->
    <link rel="icon" type="image/x-icon" href="/favicon.ico" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />

    <!-- Fuentes -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    
    <style>
      html, body { height: 100%; margin: 0; } 
      #root { height: 100%; font-family: 'Inter', sans-serif; }
    </style>
  </head>

  <body>
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WDP24X3T"
    height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->

    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
" },
                { Icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/gokulab/" },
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
                { label: "Membresías", href: "/membresias" },
                { label: "GōkuLab ReStart", href: "/restart" },
                { label: "Ayudantías y regularización", href: "/apoyo-academico" },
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
