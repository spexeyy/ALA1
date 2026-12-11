// punto de entrada: carga las tareas del archivo y abre el menu principal
import { ArchivoTareas } from "./servicios/ArchivoTareas.js";
import { ListaTareas } from "./servicios/ListaTareas.js";
import { MenuPrincipal } from "./vistas/MenuPrincipal.js";

const main = (): void => {
  try {
    const lista = new ListaTareas(new ArchivoTareas("tareas.json"));
    console.log(`Se cargaron ${lista.activas().length} tareas.`);
    new MenuPrincipal(lista).mostrarHastaVolver();
  } catch (error) {
    console.error("❌ Error:", error instanceof Error ? error.message : error);
  }
};

main();
