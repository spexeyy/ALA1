// funciones puras para crear y modificar tareas.
// ninguna cambia lo que recibe, siempre devuelven una copia nueva (congelada con Object.freeze)
import type { DatosTarea, Tarea } from "../modelos/tarea.js";

/**
 * Devuelve el proximo id (el mayor + 1).
 * Como las eliminadas siguen en la lista, nunca se repite un id.
 */
export const siguienteId = (tareas: Tarea[]): number =>
  tareas.reduce((mayor, tarea) => Math.max(mayor, tarea.id), 0) + 1;

/**
 * Crea una tarea nueva.
 * @param ahora fecha de creacion. la paso por parametro para que la funcion sea pura
 */
export const crearTarea = (id: number, datos: DatosTarea, ahora: Date): Tarea =>
  Object.freeze({ id, ...datos, creacion: ahora, ultimaEdicion: ahora, eliminada: false });

/** Devuelve una copia de la tarea con los datos nuevos y la fecha de edicion actualizada */
export const editarTarea = (tarea: Tarea, datos: DatosTarea, ahora: Date): Tarea =>
  Object.freeze({ ...tarea, ...datos, ultimaEdicion: ahora });

/** Eliminacion logica: no la borra, devuelve una copia marcada como eliminada */
export const eliminarTarea = (tarea: Tarea, ahora: Date): Tarea =>
  Object.freeze({ ...tarea, eliminada: true, ultimaEdicion: ahora });

/** Devuelve una lista nueva con la tarea cambiada por su version nueva (busca por id) */
export const reemplazarTarea = (tareas: Tarea[], nueva: Tarea): Tarea[] =>
  tareas.map((tarea) => (tarea.id === nueva.id ? nueva : tarea));
