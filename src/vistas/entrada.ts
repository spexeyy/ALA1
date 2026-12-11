// funciones para leer lo que escribe el usuario.
// son las impuras del programa porque usan la consola
import rl from "readline-sync";
import {
  fechaOActual,
  textoOActual,
  validarDescripcion,
  validarTitulo,
  validarVencimiento,
} from "../logica/validaciones.js";
import { DIFICULTADES, ESTADOS, NOMBRES_DIFICULTAD, type DatosTarea } from "../modelos/tarea.js";

/**
 * Muestra las opciones numeradas.
 * @returns el indice de la opcion elegida, o -1 si elige volver
 */
export const elegirOpcion = (titulo: string, opciones: string[], volver = "Volver"): number =>
  rl.keyInSelect(opciones, titulo, { cancel: volver, guide: false });

/**
 * Pregunta hasta que la respuesta sea valida (con recursion en vez de un while).
 * @param validar devuelve el mensaje de error, o null si la respuesta esta bien
 */
const preguntar = (pregunta: string, validar: (texto: string) => string | null): string => {
  const texto = rl.question(pregunta);
  const error = validar(texto);
  if (error === null) return texto;

  console.log(error);
  return preguntar(pregunta, validar);
};

/** Pide el texto a buscar, no deja que quede vacio */
export const pedirBusqueda = (): string =>
  preguntar("Buscar: ", (texto) => (texto.trim() === "" ? "Escribí al menos una letra" : null)).trim();

/**
 * Formulario para agregar o editar una tarea.
 * Si se deja vacio se mantiene el valor actual, y con un espacio se borran los opcionales.
 * @param actual los datos de la tarea que se edita, o los de por defecto si es nueva
 */
export const pedirDatosTarea = (actual: DatosTarea): DatosTarea => {
  console.log("\nDejá vacío para mantener el valor actual o escribí un espacio para borrarlo.");

  const titulo = preguntar("Título: ", (texto) =>
    texto === "" && actual.titulo !== "" ? null : validarTitulo(texto),
  );
  const descripcion = preguntar("Descripción: ", validarDescripcion);
  const vencimiento = preguntar("Vencimiento (dd/mm/aaaa): ", validarVencimiento);
  const estado = elegirOpcion("Estado: ", ESTADOS, "Dejar como está");
  const dificultad = elegirOpcion("Dificultad: ", DIFICULTADES.map((d) => NOMBRES_DIFICULTAD[d]), "Dejar como está");

  return {
    titulo: textoOActual(titulo, actual.titulo),
    descripcion: textoOActual(descripcion, actual.descripcion),
    vencimiento: fechaOActual(vencimiento, actual.vencimiento),
    estado: estado === -1 ? actual.estado : ESTADOS[estado],
    dificultad: dificultad === -1 ? actual.dificultad : DIFICULTADES[dificultad],
  };
};
