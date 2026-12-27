export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Los archivos estáticos se sirven sin modificar.
    if (pathname.includes('.')) {
      return env.ASSETS.fetch(request);
    }

    // Consolidar la URL histórica de Impresión 3D en su ruta canónica.
    const legacyCoursePath = "/cursos/kids/taller_impresion-3d";
    if (pathname.toLowerCase().replace(/\/+$/, "") === legacyCoursePath) {
      url.pathname = "/cursos/ninos/taller_impresion-3d/";
      return Response.redirect(url.toString(), 301);
    }

    // Todas las rutas públicas usan barra final; conservar query strings.
    if (pathname !== "/" && !pathname.endsWith("/")) {
      url.pathname = pathname + "/";
      return Response.redirect(url.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);
    if (response.status === 404) {
      const indexRequest = new Request(new URL("/", url).toString(), request);
      return env.ASSETS.fetch(indexRequest);
    }
    return response;
  },
};
