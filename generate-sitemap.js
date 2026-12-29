import fs from 'fs';
import path from 'path';

const API_URL = 'https://agentevirtual-gokulab.onrender.com/api/cursos';
const BASE_URL = 'https://gokulab.mx';
const LEGACY_RESTART_IDS = new Set(["gokulab-restart", "gokulab-restart-adultos"]);

const AUDIENCIA_POR_ID = {
  "programacion-visual": "ninos", "robotica-principiantes": "ninos", "taller-creatividad": "ninos", "regularizacion-matematicas": "ninos",
  "caballero-del-codigo": "ninos", "diseno-grafico-ninos": "ninos", "programacion-visual-avanzada": "ninos", "diseno-videojuegos-minecraft": "ninos",
  "diseno-videojuegos-roblox": "adolescentes", "diseno-videojuejos-lua-roblox": "adolescentes", "diseno-videojuegos-unity": "adolescentes",
  "python-pro": "adolescentes", "python-start-avanzado": "adolescentes", "diseno-2d-y-3d": "adolescentes", "taller_impresion-3d": "adolescentes", "video-blogging": "adolescentes",
  "taller-prompt-engeneering": "adultos", "inteligencia-artificial-adultos": "adultos", "alfabetizacion-digital": "adultos", "adminitracion-de-proyectos": "adultos",
  "taller-gobernanza-ia-ciberseguridad-60-min": "empresas", "programa-gobernanza-ia-ciberseguridad-12-semanas": "empresas",
  "taller-resolucion-de-conflictos": "empresas", "taller-design-thinking": "empresas"
};

async function generateSEOAssets() {
  try {
    console.log("Obteniendo cursos...");
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`API falló: ${response.status}`);
    const cursos = await response.json();
    if (!Array.isArray(cursos)) throw new Error("La API no devolvió un arreglo válido.");

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
    
    const staticRoutes = ['/', '/nosotros', '/cursos', '/cursos/ninos', '/cursos/adolescentes', '/cursos/adultos', '/cursos/empresas', '/membresias', '/restart', '/restart/secundaria/adolescentes', '/restart/secundaria/adultos', '/restart/preparatoria/adolescentes', '/restart/preparatoria/adultos', '/apoyo-academico', '/contacto', '/test', '/eventos', '/becas'];
    staticRoutes.forEach(route => {
      const canonicalRoute = route === '/' ? '/' : route.replace(/\/+$/, '') + '/';
      xml += `  <url>\n    <loc>${BASE_URL}${canonicalRoute}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
    });

    const distDir = path.join(process.cwd(), 'dist');
    const baseHtmlPath = path.join(distDir, 'index.html');
    
    if (!fs.existsSync(baseHtmlPath)) throw new Error("No se encontró dist/index.html.");
    const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');

    // HTML estático de las nuevas páginas comerciales: los metadatos deben estar
    // presentes desde la respuesta inicial, no depender exclusivamente de React.
    const landingPages = [
      {
        path: 'cursos',
        title: 'Programas de aprendizaje y cursos para crear | GōkuLab',
        description: 'Explora programas para niñas, niños, adolescentes, adultos y empresas. En GōkuLab desarrollamos creatividad, pensamiento y capacidades para transformar ideas en proyectos.'
      },
      {
        path: 'cursos/ninos',
        title: 'Cursos de Programación y Robótica para Niños en Naucalpan | GōkuLab',
        description: 'Cursos para niñas y niños: programación, robótica, videojuegos y diseño. Aprendizaje creativo y práctico en GōkuLab Naucalpan y Ezequiel Montes, Querétaro.'
      },
      {
        path: 'cursos/adolescentes',
        title: 'Cursos de Programación y Videojuegos para Adolescentes | GōkuLab',
        description: 'Cursos para adolescentes de 12 a 17 años que quieren crear videojuegos, aprender programación y desarrollar proyectos digitales con creatividad y pensamiento lógico.'
      },
      {
        path: 'cursos/adultos',
        title: 'Cursos de Tecnología e IA para Adultos y Profesionales | GōkuLab',
        description: 'Cursos de tecnología para adultos y profesionales: inteligencia artificial, programación, habilidades digitales y herramientas para impulsar proyectos y actualizar tu perfil.'
      },
      {
        path: 'cursos/empresas',
        title: 'Capacitación Empresarial en IA, Gobernanza y Ciberseguridad | GōkuLab',
        description: 'Capacitación para empresas en inteligencia artificial, gobernanza de IA, ciberseguridad y habilidades digitales. Programas ejecutivos para organizaciones en Naucalpan y el Valle de México.'
      },
      {
        path: 'nosotros',
        title: 'Quiénes somos | Transformación humana y creatividad | GōkuLab',
        description: 'Conoce a GōkuLab: una comunidad que integra educación, creatividad, innovación y tecnología para transformar personas y organizaciones.'
      },
      {
        path: 'becas',
        title: 'Becas y apoyos educativos | Abriendo Caminos Digitales | GōkuLab',
        description: 'Conoce los apoyos y beneficios de GōkuLab para acercar oportunidades de aprendizaje, creatividad y desarrollo digital a más personas.'
      },
      {
        path: 'test',
        title: 'Encuentra tu ruta de aprendizaje | Orientación GōkuLab',
        description: 'Responde unas preguntas sobre tus intereses y objetivos para explorar programas de GōkuLab para niños, adolescentes, adultos y empresas.'
      },
      {
        path: 'contacto',
        title: 'Contacto y Ubicaciones | GōkuLab Naucalpan y Ezequiel Montes',
        description: 'Visítanos en Plaza San Mateo, Santa Cruz Acatlán, Naucalpan, o en Ezequiel Montes, Querétaro. Agenda una clase muestra gratuita.'
      },
      {
        path: 'membresias',
        title: 'Cursos y experiencias de aprendizaje | Aprende, crea, innova | GōkuLab',
        description: 'Explora cursos y experiencias de aprendizaje de GōkuLab para niños, adolescentes, adultos y organizaciones. Desarrolla habilidades, creatividad e innovación.'
      },
      {
        path: 'restart',
        title: 'Retoma tus estudios | ReStart: secundaria y preparatoria | GōkuLab',
        description: 'Retoma tus estudios de secundaria o preparatoria con ReStart de GōkuLab. Orientación y acompañamiento para adolescentes y adultos, según sus antecedentes y objetivos.'
      },
      {
        path: 'apoyo-academico',
        title: 'Ayudantías, apoyo con tareas y regularización académica | GōkuLab',
        description: 'Apoyo académico para estudiantes: ayudantías, asistencia para tareas y regularización. Consulta opciones por materia, nivel y disponibilidad en GōkuLab.'
      }
      ,
      {
        path: 'restart/secundaria/adolescentes',
        title: 'ReStart Secundaria para adolescentes | GōkuLab',
        description: 'Acompañamiento individual para adolescentes que desean retomar o concluir secundaria. Diagnóstico, plan de aprendizaje y orientación sobre opciones oficiales.'
      },
      {
        path: 'restart/secundaria/adultos',
        title: 'ReStart Secundaria para adultos | GōkuLab',
        description: 'Acompañamiento para personas adultas que desean retomar o concluir secundaria. Diagnóstico, plan individual y orientación sobre alternativas oficiales.'
      },
      {
        path: 'restart/preparatoria/adolescentes',
        title: 'ReStart Preparatoria para adolescentes | GōkuLab',
        description: 'Acompañamiento para adolescentes que desean retomar o concluir preparatoria. Diagnóstico académico, plan individual y seguimiento.'
      },
      {
        path: 'restart/preparatoria/adultos',
        title: 'ReStart Preparatoria para adultos | GōkuLab',
        description: 'Acompañamiento para personas adultas que desean retomar o concluir preparatoria. Diagnóstico, plan individual y orientación sobre opciones oficiales.'
      }
    ];

    landingPages.forEach(page => {
      let pageHtml = baseHtml;
      const safeTitle = page.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const safeDescription = page.description.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const canonicalUrl = BASE_URL + '/' + page.path.replace(/^\/+|\/+$/g, '') + '/';

      pageHtml = pageHtml.replace(/<title>.*?<\/title>/, `<title>${safeTitle}</title>`);
      pageHtml = pageHtml.replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${safeDescription}" />`);
      pageHtml = pageHtml.replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${safeTitle}" />`);
      pageHtml = pageHtml.replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${safeDescription}" />`);
      pageHtml = pageHtml.replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`);
      pageHtml = pageHtml.replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${safeTitle}" />`);
      pageHtml = pageHtml.replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${safeDescription}" />`);
      if (!pageHtml.includes('rel="canonical"')) {
        pageHtml = pageHtml.replace('</head>', `  <link rel="canonical" href="${canonicalUrl}" />\n</head>`);
      } else {
        pageHtml = pageHtml.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`);
      }

      const pageDir = path.join(distDir, page.path);
      fs.mkdirSync(pageDir, { recursive: true });
      fs.writeFileSync(path.join(pageDir, 'index.html'), pageHtml);
    });

    const emittedCourseUrls = new Set();

    cursos.forEach(curso => {
      const courseId = String(curso.id || curso.slug || "").trim().toLowerCase();
      if (!courseId) {
        console.warn("Curso omitido del sitemap: no tiene id ni slug.", curso);
        return;
      }

      // ReStart now has four canonical audience/level routes under /restart.
      // Retire the two legacy course records from public SEO output without deleting
      // or modifying their source records in the course catalog or MongoDB.
      if (LEGACY_RESTART_IDS.has(String(courseId).toLowerCase())) {
        console.log(`Ficha legacy de ReStart excluida del sitemap: ${courseId}`);
        return;
      }

      const audience = (curso.targetAudience || curso.audiencia || []).map(value => String(value).toLowerCase());
      const primaryAudience = String(curso.audiencia_principal || "").toLowerCase();
      const rawSegment = primaryAudience || AUDIENCIA_POR_ID[courseId] || "";
      const segmentMap = {
        kids: "ninos", ninos: "ninos", niños: "ninos",
        teens: "adolescentes", adolescentes: "adolescentes",
        adults: "adultos", adulto: "adultos", adultos: "adultos",
        company: "empresas", empresas: "empresas"
      };
      let segment = segmentMap[rawSegment];
      if (!segment) {
        if (audience.includes("kids")) segment = "ninos";
        else if (audience.includes("teens")) segment = "adolescentes";
        else if (audience.includes("adults")) segment = "adultos";
        else if (audience.includes("company")) segment = "empresas";
        else segment = "ninos";
      }

      // Encode the course ID as one URL path segment and avoid duplicate sitemap entries.
      const encodedCourseId = encodeURIComponent(courseId);
      const courseUrl = `${BASE_URL}/cursos/${segment}/${encodedCourseId}/`;
      if (emittedCourseUrls.has(courseUrl)) {
        console.warn(`Curso duplicado omitido del sitemap: ${courseUrl}`);
        return;
      }
      emittedCourseUrls.add(courseUrl);
      xml += `  <url>\n    <loc>${courseUrl}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.9</priority>\n  </url>\n`;

      const imgKey = curso.imgKey || curso.imagen_key;
      const imgUrl = imgKey ? `https://media.gokulab.mx/Galery/${imgKey}` : "https://media.gokulab.mx/Galery/pagina-principal1.jpg";
      const governanceSeoOverrides = {
        "robotica-principiantes": {
          title: "Robótica para Niños y Adolescentes (8-16 años)",
          description: "Programa presencial para niñas, niños y adolescentes de 8 a 16 años. Construye robots, explora sensores y actuadores y aprende programación por bloques y Python."
        },
        "programa-gobernanza-ia-ciberseguridad-12-semanas": {
          title: "Gobernanza de IA y Ciberseguridad: Programa 12 semanas",
          description: "Programa de 12 semanas para desarrollar criterios de gobernanza de IA y ciberseguridad en organizaciones. Conoce el alcance y el temario."
        },
        "taller-gobernanza-ia-ciberseguridad-60-min": {
          title: "Taller de Gobernanza de IA y Ciberseguridad",
          description: "Taller ejecutivo de 60 minutos para introducir la gobernanza de IA y ciberseguridad en organizaciones. Conoce el enfoque y sus objetivos."
        }
      };
      const seoOverride = governanceSeoOverrides[courseId];
      const courseTitle = seoOverride?.title || curso.title || curso.nombreCurso || "Curso en GōkuLab";
      const courseDesc = seoOverride?.description || curso.subtitle || curso.descripcionCorta || "Descubre nuestros programas de creatividad y tecnología.";

      let courseHtml = baseHtml;
      courseHtml = courseHtml.replace(/<title>.*?<\/title>/, `<title>${courseTitle} | GōkuLab</title>`);
      courseHtml = courseHtml.replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${courseDesc.replace(/"/g, '&quot;')}" />`);
      courseHtml = courseHtml.replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${courseTitle.replace(/"/g, '&quot;')} | GōkuLab" />`);
      courseHtml = courseHtml.replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${courseDesc.replace(/"/g, '&quot;')}" />`);
      courseHtml = courseHtml.replace(/<meta property="og:image" content=".*?" \/>/, `<meta property="og:image" content="${imgUrl}" />`);
      courseHtml = courseHtml.replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${courseUrl}" />`);
      courseHtml = courseHtml.replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${courseTitle.replace(/"/g, '&quot;')} | GōkuLab" />`);
      courseHtml = courseHtml.replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${courseDesc.replace(/"/g, '&quot;')}" />`);
      courseHtml = courseHtml.replace(/<meta name="twitter:image" content=".*?" \/>/, `<meta name="twitter:image" content="${imgUrl}" />`);

      // Emit the canonical URL in static HTML, not only after React hydrates.
      if (/<link rel="canonical" href=".*?" \/>/.test(courseHtml)) {
        courseHtml = courseHtml.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${courseUrl}" />`);
      } else {
        courseHtml = courseHtml.replace('</head>', `  <link rel="canonical" href="${courseUrl}" />\n</head>`);
      }

      const schemaCourse = `
      <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "${courseTitle.replace(/"/g, '&quot;')}",
        "description": "${courseDesc.replace(/"/g, '&quot;')}",
        "provider": { "@type": "Organization", "name": "GōkuLab", "sameAs": "https://gokulab.mx" }
      }
      </script>
      `;
      courseHtml = courseHtml.replace('</head>', `${schemaCourse}\n</head>`);

      const courseDir = path.join(distDir, 'cursos', segment, courseId);
      if (!fs.existsSync(courseDir)) fs.mkdirSync(courseDir, { recursive: true });
      fs.writeFileSync(path.join(courseDir, 'index.html'), courseHtml);
    });

    // Generar HTML para las categorías
    const categorias = [
      { slug: 'ninos', title: 'Programas de creatividad, programación y robótica para niños', description: 'Experiencias para niñas y niños de 5 a 11 años que desarrollan pensamiento lógico, creatividad y resolución de problemas mediante programación, robótica y proyectos.' },
      { slug: 'adolescentes', title: 'Programación, videojuegos y creación digital para adolescentes', description: 'Programas para adolescentes de 12 a 17 años: crea videojuegos, aprende programación y desarrolla habilidades para convertir tus ideas en proyectos.' },
      { slug: 'adultos', title: 'Tecnología, inteligencia artificial y habilidades digitales para adultos', description: 'Actualiza tus habilidades con programas para adultos en inteligencia artificial, herramientas digitales, programación, liderazgo y desarrollo profesional.' },
      { slug: 'empresas', title: 'Desarrollo de capacidades y transformación para empresas', description: 'Programas para organizaciones en inteligencia artificial, ciberseguridad, liderazgo, innovación y desarrollo de capacidades humanas y digitales.' }
    ];
    categorias.forEach(cat => {
      let catHtml = baseHtml;
      const safeTitle = cat.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const safeDescription = cat.description.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const canonicalUrl = `${BASE_URL}/cursos/${cat.slug}/`;
      catHtml = catHtml.replace(/<title>.*?<\/title>/, `<title>${safeTitle} | GōkuLab</title>`);
      catHtml = catHtml.replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${safeDescription}" />`);
      catHtml = catHtml.replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${safeTitle} | GōkuLab" />`);
      catHtml = catHtml.replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${safeDescription}" />`);
      if (/<link rel="canonical" href=".*?" \/>/.test(catHtml)) {
        catHtml = catHtml.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`);
      } else {
        catHtml = catHtml.replace('</head>', `  <link rel="canonical" href="${canonicalUrl}" />\n</head>`);
      }
      const catDir = path.join(distDir, 'cursos', cat.slug);
      if (!fs.existsSync(catDir)) fs.mkdirSync(catDir, { recursive: true });
      fs.writeFileSync(path.join(catDir, 'index.html'), catHtml);
    });

    // 🔥 CORRECCIÓN: Generar HTML para el panel de administración (debug-cursos)
    let adminHtml = baseHtml;
    adminHtml = adminHtml.replace(/<title>.*?<\/title>/, `<title>Panel de Administración | GōkuLab</title>`);
    const adminDir = path.join(distDir, 'debug-cursos');
    if (!fs.existsSync(adminDir)) fs.mkdirSync(adminDir, { recursive: true });
    fs.writeFileSync(path.join(adminDir, 'index.html'), adminHtml);

    xml += `</urlset>`;
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml);
    console.log(`✅ Sitemap, cursos, categorías y panel de admin generados correctamente.`);
  } catch (error) {
    console.error("❌ ERROR FATAL:", error.message);
    process.exit(1); 
  }
}
generateSEOAssets();