import { crearTarea, editarTarea, eliminarTarea, reemplazarTarea, siguienteId } from "../logica/tareas.js";
import type { DatosTarea, Tarea } from "../modelos/tarea.js";
import type { ArchivoTareas } from "./ArchivoTareas.js";

/**
 * La lista de tareas de la app.
 * La lista es privada y solo se cambia con agregar, editar y eliminar.
 * Cada cambio arma una lista nueva con las funciones puras de logica/tareas.ts
 * y despues la guarda en el archivo.
 */
export class ListaTareas {
  private archivo: ArchivoTareas;
  private tareas: Tarea[];

  /** @throws Error si el archivo esta roto */
  constructor(archivo: ArchivoTareas) {
    this.archivo = archivo;
    this.tareas = archivo.leer();
  }

  /** Devuelve las tareas que no estan eliminadas */
  activas(): Tarea[] {
    return this.tareas.filter((tarea) => !tarea.eliminada);
  }

  /** Agrega una tarea y la devuelve, para poder mostrar el id */
  agregar(datos: DatosTarea): Tarea {
    const tarea = crearTarea(siguienteId(this.tareas), datos, new Date());
    this.guardar([...this.tareas, tarea]);
    return tarea;
  }

  editar(tarea: Tarea, datos: DatosTarea): void {
    this.guardar(reemplazarTarea(this.tareas, editarTarea(tarea, datos, new Date())));
  }

  /** Eliminacion logica: la tarea queda en el archivo pero marcada como eliminada */
  eliminar(tarea: Tarea): void {
    this.guardar(reemplazarTarea(this.tareas, eliminarTarea(tarea, new Date())));
  }

  // cambia la lista por la nueva y la guarda en el archivo
  private guardar(tareas: Tarea[]): void {
    this.tareas = tareas;
    this.archivo.guardar(tareas);
  }
}
