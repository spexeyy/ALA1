// estadisticas de las tareas: cuantas hay de cada estado y de cada dificultad
import { DIFICULTADES, ESTADOS, NOMBRES_DIFICULTAD, type Tarea } from "../modelos/tarea.js";

/** Cantidad y porcentaje de un grupo, por ejemplo las pendientes */
export interface Conteo {
  nombre: string;
  cantidad: number;
  porcentaje: number;
}

const crearConteo = (nombre: string, cantidad: number, total: number): Conteo => ({
  nombre,
  cantidad,
  porcentaje: total === 0 ? 0 : Math.round((cantidad * 100) / total),
});

/** Cuantas tareas hay en cada estado */
export const contarPorEstado = (tareas: Tarea[]): Conteo[] =>
  ESTADOS.map((estado) =>
    crearConteo(estado, tareas.filter((tarea) => tarea.estado === estado).length, tareas.length),
  );

/** Cuantas tareas hay de cada dificultad */
export const contarPorDificultad = (tareas: Tarea[]): Conteo[] =>
  DIFICULTADES.map((dificultad) =>
    crearConteo(
      NOMBRES_DIFICULTAD[dificultad],
      tareas.filter((tarea) => tarea.dificultad === dificultad).length,
      tareas.length,
    ),
  );
