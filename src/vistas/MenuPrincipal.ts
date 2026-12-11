import { buscarPorTitulo } from "../logica/consultas.js";
import { DATOS_NUEVA_TAREA } from "../modelos/tarea.js";
import { pedirBusqueda, pedirDatosTarea } from "./entrada.js";
import { formatearEstadisticas } from "./formato.js";
import { Menu, type Opcion } from "./Menu.js";
import { MenuListado } from "./MenuListado.js";
import { MenuVerTareas } from "./MenuVerTareas.js";

/** Menu principal, es el primero que aparece al abrir la app */
export class MenuPrincipal extends Menu {
  protected titulo(): string {
    return "Menú principal: ";
  }

  // en este menu la opcion 0 es para salir del programa
  protected override textoVolver(): string {
    return "Salir";
  }

  protected opciones(): Opcion[] {
    return [
      { nombre: "Ver mis tareas", ejecutar: () => new MenuVerTareas(this.lista).mostrarHastaVolver() },
      { nombre: "Buscar una tarea", ejecutar: () => this.buscar() },
      { nombre: "Agregar una tarea", ejecutar: () => this.agregar() },
      { nombre: "Ver estadísticas", ejecutar: () => console.log(formatearEstadisticas(this.lista.activas())) },
    ];
  }

  private buscar(): void {
    const encontradas = buscarPorTitulo(this.lista.activas(), pedirBusqueda());
    new MenuListado(this.lista, encontradas).mostrar();
  }

  private agregar(): void {
    const tarea = this.lista.agregar(pedirDatosTarea(DATOS_NUEVA_TAREA));
    console.log(`\nTarea guardada con el ID ${tarea.id}`);
  }
}
