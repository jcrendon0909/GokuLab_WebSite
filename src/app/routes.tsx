import { createBrowserRouter, Navigate } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Nosotros } from "./pages/Nosotros";
import { Cursos } from "./pages/Cursos";
import { CursosNinos } from "./pages/CursosNinos";
import { CursosAdolescentes } from "./pages/CursosAdolescentes";
import { CursosAdultos } from "./pages/CursosAdultos";
import { CursosEmpresas } from "./pages/CursosEmpresas";
import { CursoDetalle } from "./pages/CursoDetalle";
import { Metodologia } from "./pages/Metodologia";
import { TestPage } from "./pages/Test";
import { Eventos } from "./pages/Eventos";
import { Becas } from "./pages/Becas";
import { Contacto } from "./pages/Contacto";
import { Auditoria } from "./pages/Auditoria";
import { DebugCursos } from "./pages/DebugCursos";
import { NotFound } from "./pages/NotFound";
import { ReStart } from "./pages/ReStart";
import {
  ReStartSecundariaAdolescentes,
  ReStartSecundariaAdultos,
  ReStartPreparatoriaAdolescentes,
  ReStartPreparatoriaAdultos
} from "./pages/ReStartRutas";
import { ApoyoAcademico } from "./pages/ApoyoAcademico";
import { Membresias } from "./pages/Membresias";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    errorElement: <NotFound />,
    children: [
      { index: true, Component: Home },
      { path: "nosotros", Component: Nosotros },
      { path: "cursos", Component: Cursos },
      { path: "cursos/ninos", Component: CursosNinos },
      { path: "cursos/adolescentes", Component: CursosAdolescentes },
      { path: "cursos/adultos", Component: CursosAdultos },
      { path: "cursos/empresas", Component: CursosEmpresas },
      { path: "cursos/ninos/:id", Component: CursoDetalle },
      { path: "cursos/adolescentes/:id", Component: CursoDetalle },
      { path: "cursos/adultos/:id", Component: CursoDetalle },
      { path: "cursos/empresas/:id", Component: CursoDetalle },
      { path: "cursos/:segmento/:id", Component: CursoDetalle },
      { path: "curso/:id", Component: CursoDetalle },
      { path: "cursos/:segmento", Component: Cursos },
      { path: "metodologia", Component: Metodologia },
      { path: "test", Component: TestPage },
      { path: "eventos", Component: Eventos },
      { path: "becas", Component: Becas },
      { path: "restart", Component: ReStart },
      { path: "restart/secundaria/adolescentes", Component: ReStartSecundariaAdolescentes },
      { path: "restart/secundaria/adultos", Component: ReStartSecundariaAdultos },
      { path: "restart/preparatoria/adolescentes", Component: ReStartPreparatoriaAdolescentes },
      { path: "restart/preparatoria/adultos", Component: ReStartPreparatoriaAdultos },
      { path: "restart/adolescentes", element: <Navigate to="/restart/secundaria/adolescentes" replace /> },
      { path: "restart/adultos", element: <Navigate to="/restart/secundaria/adultos" replace /> },
      { path: "apoyo-academico", Component: ApoyoAcademico },
      { path: "membresias", Component: Membresias },
      { path: "regularizacion", element: <Navigate to="/apoyo-academico" replace /> },
      { path: "ayudantias", element: <Navigate to="/apoyo-academico" replace /> },
      { path: "contacto", Component: Contacto },
      { path: "auditoria", Component: Auditoria },
      { path: "debug-cursos", Component: DebugCursos },
      { path: "capacitaciones", element: <Navigate to="/cursos/empresas" replace /> },
      { path: "*", Component: NotFound },
    ],
  },
]);
