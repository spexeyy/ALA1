import type { ListaTareas } from "../servicios/ListaTareas.js";
import { elegirOpcion } from "./entrada.js";

/** Una opcion del menu: el texto que se muestra y lo que hace */
export interface Opcion {
  nombre: string;
  ejecutar: () => void;
}

/**
 * Clase base de los menus.
 * Muestra las opciones y ejecuta la que se elige. Cada menu hijo dice cual es
 * su titulo y cuales son sus opciones. Como cada opcion ya trae su accion,
 * no hace falta un switch.
 */
export abstract class Menu {
  protected lista: ListaTareas;

  constructor(lista: ListaTareas) {
    this.lista = lista;
  }

  /** Lo que se muestra al pedir la opcion */
  protected abstract titulo(): string;

  protected abstract opciones(): Opcion[];

  /** Texto de la opcion 0, la que sale del menu */
  protected textoVolver(): string {
    return "Volver";
  }

  /**
   * Muestra las opciones una vez y ejecuta la elegida.
   * @returns false si eligio volver
   */
  mostrar(): boolean {
    const opciones = this.opciones();
    const nombres = opciones.map((opcion) => opcion.nombre);
    const indice = elegirOpcion(this.titulo(), nombres, this.textoVolver());

    if (indice === -1) return false;
    opciones[indice].ejecutar();
    return true;
  }

  /** Repite el menu hasta que se elija volver */
  mostrarHastaVolver(): void {
    let seguir = true;
    while (seguir) {
      seguir = this.mostrar();
    }
  }
}
