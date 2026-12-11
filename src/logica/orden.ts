// criterios para ordenar las tareas. cada uno tiene su funcion para comparar,
// asi para agregar otro solo hay que sumarlo a la lista
import type { Tarea } from "../modelos/tarea.js";

export interface CriterioOrden {
  nombre: string;
  comparar: (a: Tarea, b: Tarea) => number;
}

// de menor a mayor, las que no tienen fecha van al final
const compararFechas = (a: Date | null, b: Date | null): number => {
  if (a === null && b === null) return 0;
  if (a === null) return 1;
  if (b === null) return -1;
  return a.getTime() - b.getTime();
};

export const CRITERIOS_ORDEN: CriterioOrden[] = [
  { nombre: "Título", comparar: (a, b) => a.titulo.localeCompare(b.titulo) },
  { nombre: "Fecha de vencimiento", comparar: (a, b) => compararFechas(a.vencimiento, b.vencimiento) },
  { nombre: "Fecha de creación", comparar: (a, b) => compararFechas(a.creacion, b.creacion) },
  { nombre: "Dificultad", comparar: (a, b) => a.dificultad - b.dificultad },
];

/** Devuelve la lista ordenada. sort modifica el array, por eso primero hago una copia con spread */
export const ordenarTareas = (tareas: Tarea[], criterio: CriterioOrden): Tarea[] =>
  [...tareas].sort(criterio.comparar);
