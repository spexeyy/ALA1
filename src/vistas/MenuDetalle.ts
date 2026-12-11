import { filtrarRelacionadas } from "../logica/consultas.js";
import type { Tarea } from "../modelos/tarea.js";
import type { ListaTareas } from "../servicios/ListaTareas.js";
import { pedirDatosTarea } from "./entrada.js";
import { formatearDetalle } from "./formato.js";
import { Menu, type Opcion } from "./Menu.js";
import { MenuListado } from "./MenuListado.js";

/** Detalle de una tarea, con las opciones para editarla, eliminarla o ver las relacionadas */
export class MenuDetalle extends Menu {
  private tarea: Tarea;

  constructor(lista: ListaTareas, tarea: Tarea) {
    super(lista);
    this.tarea = tarea;
  }

  // primero muestro los datos de la tarea y despues las opciones
  override mostrar(): boolean {
    console.log(formatearDetalle(this.tarea));
    return super.mostrar();
  }

  protected titulo(): string {
    return "¿Qué querés hacer? ";
  }

  protected opciones(): Opcion[] {
    return [
      { nombre: "Editar", ejecutar: () => this.editar() },
      { nombre: "Eliminar", ejecutar: () => this.eliminar() },
      { nombre: "Ver tareas relacionadas", ejecutar: () => this.verRelacionadas() },
    ];
  }

  private editar(): void {
    this.lista.editar(this.tarea, pedirDatosTarea(this.tarea));
    console.log("\nTarea guardada");
  }

  private eliminar(): void {
    this.lista.eliminar(this.tarea);
    console.log("\nTarea eliminada");
  }

  private verRelacionadas(): void {
    const relacionadas = filtrarRelacionadas(this.lista.activas(), this.tarea);
    new MenuListado(this.lista, relacionadas).mostrar();
  }
}
