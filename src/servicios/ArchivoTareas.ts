import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { validarTitulo } from "../logica/validaciones.js";
import { DIFICULTADES, ESTADOS, type Tarea } from "../modelos/tarea.js";

// chequea que lo que viene del json tenga lo minimo de una tarea
const esTareaValida = (dato: any): boolean =>
  dato !== null &&
  typeof dato.id === "number" &&
  typeof dato.titulo === "string" &&
  validarTitulo(dato.titulo) === null &&
  ESTADOS.includes(dato.estado) &&
  DIFICULTADES.includes(dato.dificultad);

// en el json las fechas quedan como texto, asi que las paso de nuevo a Date
const convertirATarea = (dato: any): Tarea =>
  Object.freeze({
    id: dato.id,
    titulo: dato.titulo,
    descripcion: dato.descripcion || "",
    estado: dato.estado,
    dificultad: dato.dificultad,
    vencimiento: dato.vencimiento ? new Date(dato.vencimiento) : null,
    creacion: new Date(dato.creacion),
    ultimaEdicion: new Date(dato.ultimaEdicion),
    eliminada: dato.eliminada === true,
  });

/**
 * Lee y guarda las tareas en el archivo json.
 * Es la unica clase que usa el disco.
 */
export class ArchivoTareas {
  private ruta: string;

  constructor(ruta: string) {
    this.ruta = ruta;
  }

  /**
   * Lee las tareas del archivo. Las que tienen datos invalidos se descartan.
   * @returns las tareas, o una lista vacia si el archivo todavia no existe
   * @throws Error si el archivo no tiene una lista
   */
  leer(): Tarea[] {
    if (!existsSync(this.ruta)) return [];

    const datos = JSON.parse(readFileSync(this.ruta, "utf-8"));
    if (!Array.isArray(datos)) throw new Error(`${this.ruta} no contiene una lista de tareas`);

    return datos.filter(esTareaValida).map(convertirATarea);
  }

  /** Pisa el archivo con la lista completa */
  guardar(tareas: Tarea[]): void {
    writeFileSync(this.ruta, JSON.stringify(tareas, null, 2));
  }
}
