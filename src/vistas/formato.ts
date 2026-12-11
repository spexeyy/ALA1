// funciones que arman los textos para mostrar.
// no imprimen nada, solo devuelven el string
import { contarPorDificultad, contarPorEstado, type Conteo } from "../logica/estadisticas.js";
import { NOMBRES_DIFICULTAD, type Dificultad, type Tarea } from "../modelos/tarea.js";

const SIN_DATOS = "Sin datos";

const formatearFecha = (fecha: Date | null): string =>
  fecha === null ? SIN_DATOS : fecha.toLocaleDateString("es-AR");

// la dificultad con estrellas, ej: ★★☆ es medio
const formatearDificultad = (dificultad: Dificultad): string =>
  "★".repeat(dificultad) + "☆".repeat(3 - dificultad);

/** Una linea por tarea, para los listados */
export const formatearResumen = (tarea: Tarea): string =>
  `${tarea.titulo} | ${tarea.estado} | ${formatearDificultad(tarea.dificultad)} | Vence: ${formatearFecha(tarea.vencimiento)}`;

/** Todos los datos de la tarea */
export const formatearDetalle = (tarea: Tarea): string => `
ID:             ${tarea.id}
Título:         ${tarea.titulo}
Descripción:    ${tarea.descripcion || SIN_DATOS}
Estado:         ${tarea.estado}
Dificultad:     ${formatearDificultad(tarea.dificultad)} ${NOMBRES_DIFICULTAD[tarea.dificultad]}
Vencimiento:    ${formatearFecha(tarea.vencimiento)}
Creación:       ${formatearFecha(tarea.creacion)}
Última edición: ${formatearFecha(tarea.ultimaEdicion)}`;

const formatearConteos = (conteos: Conteo[]): string =>
  conteos.map((conteo) => `  ${conteo.nombre}: ${conteo.cantidad} (${conteo.porcentaje}%)`).join("\n");

/** Texto que se muestra en la opcion de estadisticas */
export const formatearEstadisticas = (tareas: Tarea[]): string => `
Total de tareas: ${tareas.length}
Por estado:
${formatearConteos(contarPorEstado(tareas))}
Por dificultad:
${formatearConteos(contarPorDificultad(tareas))}`;
