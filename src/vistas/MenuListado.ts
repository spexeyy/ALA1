import { CRITERIOS_ORDEN, ordenarTareas } from "../logica/orden.js";
import type { Tarea } from "../modelos/tarea.js";
import type { ListaTareas } from "../servicios/ListaTareas.js";
import { elegirOpcion } from "./entrada.js";
import { formatearResumen } from "./formato.js";
import { Menu, type Opcion } from "./Menu.js";
import { MenuDetalle } from "./MenuDetalle.js";

/** Muestra una lista de tareas para elegir una y ver el detalle */
export class MenuListado extends Menu {
  private tareas: Tarea[];

  constructor(lista: ListaTareas, tareas: Tarea[]) {
    super(lista);
    this.tareas = tareas;
  }

  // antes de mostrar la lista pido el orden (si no hay tareas aviso y vuelvo)
  override mostrar(): boolean {
    if (this.tareas.length === 0) {
      console.log("\nNo hay tareas para mostrar.");
      return false;
    }

    const criterio = elegirOpcion("Ordenar por: ", CRITERIOS_ORDEN.map((c) => c.nombre));
    if (criterio === -1) return false;

    this.tareas = ordenarTareas(this.tareas, CRITERIOS_ORDEN[criterio]);
    return super.mostrar();
  }

  protected titulo(): string {
    return "Elegí una tarea: ";
  }

  protected opciones(): Opcion[] {
    return this.tareas.map((tarea) => ({
      nombre: formatearResumen(tarea),
      ejecutar: () => new MenuDetalle(this.lista, tarea).mostrar(),
    }));
  }
}
