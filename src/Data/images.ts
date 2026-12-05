// ============================================================
// CONFIGURACIÓN CENTRAL DE IMÁGENES — GOKULAB
// ============================================================

// 🔥 FIX: Ahora apuntamos directo al archivo en R2, sin pasar por el optimizador
const R2 = (folder: string, file: string, width?: number) =>
  `https://media.gokulab.mx/${folder}/${encodeURIComponent(file)}`;

// Función para videos (acceso directo a R2, sin transformación)
const R2Video = (folder: string, file: string) =>
  `https://media.gokulab.mx/${folder}/${encodeURIComponent(file)}`;

// ─── PROFESORES ────────────────────────────────────────────
export const PROFESORES = {
  jcrendon: R2("Profesores", "jcrendon.jpg"),
  csierra:  R2("Profesores", "csierra.jpg"),
};

// ─── HERO / SECCIONES PRINCIPALES ─────────────────────────
export const HERO = {
  portada:     R2("Galery", "pagina-principal1.jpg"),
  ninos:       R2("Galery", "clases-peques1.jpg"),
  adultos:     R2("Galery", "clases-adultos1.jpg"),
  corporativo: R2("Galery", "empresas-gobierno1.jpg"),
};

// ─── GALERÍA HOME ─────────────────────────────────────────
export const GALERIA_HOME = [
  {
    src:  R2("Galery", "programacion-visual-peques1.jpg"),
    span: "md:col-span-2 md:row-span-2",
    alt:  "Clase de Programación Visual",
  },
  {
    src:  R2("Galery", "robotica1.jpeg"),
    span: "",
    alt:  "Taller de Robótica",
  },
  {
    src:  R2("Galery", "clases-generales1.jpeg"),
    span: "",
    alt:  "Clase General GOKU LAB",
  },
  {
    src:  R2("Galery", "clases-adultos1.jpg"),
    span: "",
    alt:  "Clases para Adultos",
  },
  {
    src:  R2("Galery", "python-start1.jpg"),
    span: "md:col-span-2",
    alt:  "Curso de Python",
  },
];

// ─── CURSOS (Mapeo de respaldo para el Home) ─────────────────
export const CURSOS: Record<string, string> = {
  "taller-creatividad": R2("Galery", "taller-creatividad.jpg"),
  "taller-prompt-engeneering": R2("Galery", "taller-prompt-engeneering.jpg"),
  "regularizacion-matematicas": R2("Galery", "regularizacion-matematicas1.jpg"),
  "adminitracion-de-proyectos": R2("Galery", "capacitacion-orporativa.jpeg"),
  "diseno-videojuegos-unity": R2("Galery", "unity1.jpg"),
  "python-pro": R2("Galery", "python-start1.jpg"),
  "diseno-videojuejos-lua-roblox": R2("Galery", "diseno-videojuegos1.jpg"),
  "alfabetizacion-digital": R2("Galery", "alfabetizacion-digital-adultos1.jpg"),
  "caballero-del-codigo": R2("Galery", "programacion-visual-peques1.jpg"),
  "diseno-videojuegos-roblox": R2("Galery", "diseno-videojuegos1.jpg"),
  "diseno-grafico-ninos": R2("Galery", "diseno-grafico1.jpeg"),
  "programacion-visual-avanzada": R2("Galery", "programacion-visual-peques1.jpg"),
  "diseno-2d-y-3d": R2("Galery", "diseno-grafico1.jpeg"),
  "programacion-visual": R2("Galery", "programacion-visual.jpg"),
  "taller-gobernanza-IA-ciberseguridad": R2("Galery", "capacitacion-orporativa.jpeg"),
  "taller-resolucion-de-conflictos": R2("Galery", "capacitacion-orporativa.jpeg"),
  "robotica-principiantes": R2("Galery", "robotica1.jpeg"),
  "diseno-videojuegos-minecraft": R2("Galery", "diseno-videojuegos1.jpg"),
  "taller_impresion-3D": R2("Galery", "taller_impresion-3d.jpg"),
  "video-blogging": R2("Galery", "creacion-contenido-video1.jpg"),
  "python-start-avanzado": R2("Galery", "python-start1.jpg"),
  "inteligencia-artificial-adultos": R2("Galery", "ia-adultos.png"),
};

export const ALUMNOS: { src: string; alt: string }[] = [];
export const ALGORITHMICS_LOGO = R2("Galery", "algorithmics-logo.png");

// ============================================================
// HOME - HERO Y SEGMENTOS (para Home.tsx)
// ============================================================
export const HOME_IMAGES = {
  hero:        R2("Galery", "Hero.jpg"),
  ninos:       R2("Galery", "clases-peques1.jpg"),
  adultos:     R2("Galery", "clases-adultos1.jpg"),
  adolecentes:     R2("Galery", "clases-adolecentes2.jpg"),
  corporativo: R2("Galery", "empresas-gobierno1.jpg"),
};

// ============================================================
// GALERÍA HOME (versión para Home.tsx)
// ============================================================
export const GALERIA_HOME_IMAGES = {
  clasePV:      R2("Galery", "hero2.jpg"),
  robotica:     R2("Galery", "robotica1.jpeg"),
  diseño:       R2("Galery", "Lumy.jpeg"),
  adultosClase: R2Video("Galery", "caballerocodigo.mp4"),
  python:       R2("Galery", "python-start1.jpg"),
};