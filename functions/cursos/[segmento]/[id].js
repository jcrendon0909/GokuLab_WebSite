export async function onRequest(context) {
  const { request, params, next } = context;
  const userAgent = request.headers.get("User-Agent") || "";

  const isBot = /facebookexternalhit|twitterbot|whatsapp|linkedinbot|slackbot|telegrambot|discordbot/i.test(userAgent);

  if (!isBot) return next(); 

  const courseId = params.id;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const apiRes = await fetch("https://agentevirtual-gokulab.onrender.com/api/cursos", { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!apiRes.ok) throw new Error("Render no responde");
    
    const courses = await apiRes.json();
    const course = courses.find(c =>
      String(c.id || c.slug || "").trim().toLowerCase() === String(courseId).trim().toLowerCase()
    );

    if (course) {
      const response = await next();
      let html = await response.text();

      const courseTitle = course.title || course.nombreCurso || "Curso en GōkuLab";
      const courseDescription = course.subtitle || course.descripcionCorta || "Aprende creando desde el primer día.";
      const title = `${courseTitle} | GōkuLab`;
      const description = `${courseDescription} Descubre nuestro programa en GōkuLab.`;
      
      // LA MAGIA: Usamos course.imgKey TAL CUAL, porque ya incluye el .jpg
      const imageKey = course.imgKey || course.imagen_key;
      const imageUrl = imageKey
            ? `https://media.gokulab.mx/Galery/${imageKey}`
            : "https://media.gokulab.mx/Galery/pagina-principal1.jpg";

      const audiences = course.targetAudience || course.audiencia || [];
      const primaryAudience = String(course.audiencia_principal || "").toLowerCase();
      const canonicalSegment = primaryAudience === "kids" || audiences.includes("kids") ? "ninos"
        : primaryAudience === "teens" || audiences.includes("teens") ? "adolescentes"
        : primaryAudience === "adults" || audiences.includes("adults") ? "adultos"
        : primaryAudience === "company" || audiences.includes("company") ? "empresas"
        : String(params.segmento).toLowerCase() === "kids" ? "ninos" : String(params.segmento).toLowerCase();
      const canonicalCourseId = String(course.id || course.slug || courseId).trim().toLowerCase();
      const currentUrl = `https://gokulab.mx/cursos/${canonicalSegment}/${canonicalCourseId}/`;

      html = html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`);
      html = html.replace(/<meta property="og:title" content=".*?" \/>/g, `<meta property="og:title" content="${title}" />`);
      html = html.replace(/<meta property="og:description" content=".*?" \/>/g, `<meta property="og:description" content="${description}" />`);
      html = html.replace(/<meta property="og:image" content=".*?" \/>/g, `<meta property="og:image" content="${imageUrl}" />`);
      html = html.replace(/<meta property="og:url" content=".*?" \/>/g, `<meta property="og:url" content="${currentUrl}" />`);
      html = html.replace(/<meta name="description" content=".*?" \/>/g, `<meta name="description" content="${description}" />`);
      html = html.replace(/<link rel="canonical" href=".*?" \/>/g, `<link rel="canonical" href="${currentUrl}" />`);

      return new Response(html, {
        headers: { ...response.headers, "content-type": "text/html;charset=UTF-8" },
        status: 200,
      });
    }
  } catch (e) {
    console.error("Error en Cloudflare Function:", e);
  }

  return next();
}