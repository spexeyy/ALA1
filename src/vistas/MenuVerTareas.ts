import { filtrarPorEstado, filtrarPrioridadAlta, filtrarVencidas } from "../logica/consultas.js";
import { ESTADOS, type Tarea } from "../modelos/tarea.js";
import { Menu, type Opcion } from "./Menu.js";
import { MenuListado } from "./MenuListado.js";

/** Menu de ver mis tareas: todas, por estado, vencidas o prioridad alta */
export class MenuVerTareas extends Menu {
  protected titulo(): string {
    return "Ver mis tareas: ";
  }

  protected opciones(): Opcion[] {
    const activas = this.lista.activas();
    const hoy = new Date();

    return [
      { nombre: "Todas", ejecutar: () => this.listar(activas) },
      ...ESTADOS.map((estado) => ({
        nombre: estado,
        ejecutar: () => this.listar(filtrarPorEstado(activas, estado)),
      })),
      { nombre: "Vencidas", ejecutar: () => this.listar(filtrarVencidas(activas, hoy)) },
      { nombre: "Prioridad alta", ejecutar: () => this.listar(filtrarPrioridadAlta(activas, hoy)) },
    ];
  }

  private listar(tareas: Tarea[]): void {
    new MenuListado(this.lista, tareas).mostrar();
  }
}
