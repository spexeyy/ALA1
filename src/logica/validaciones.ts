// validaciones de lo que escribe el usuario.
// las funciones validarX devuelven el mensaje de error, o null si esta todo bien
import { LIMITE_DESCRIPCION, LIMITE_TITULO } from "../modelos/tarea.js";

export const validarTitulo = (titulo: string): string | null => {
  if (titulo.trim() === "") return "El título no puede estar vacío";
  if (titulo.trim().length > LIMITE_TITULO) return `El título no puede superar los ${LIMITE_TITULO} caracteres`;
  return null;
};

export const validarDescripcion = (descripcion: string): string | null => {
  if (descripcion.trim().length > LIMITE_DESCRIPCION) {
    return `La descripción no puede superar los ${LIMITE_DESCRIPCION} caracteres`;
  }
  return null;
};

/**
 * Pasa un texto dd/mm/aaaa a Date.
 * @returns la fecha, o null si no es una fecha que exista
 */
export const convertirFecha = (texto: string): Date | null => {
  const partes = texto.split("/").map(Number);
  if (partes.length !== 3) return null;

  const [dia, mes, anio] = partes;
  const fecha = new Date(anio, mes - 1, dia);

  // date acomoda los desbordes (32/01 -> 01/02), asi que comparamos de vuelta
  const esReal = fecha.getDate() === dia && fecha.getMonth() === mes - 1 && fecha.getFullYear() === anio;
  return esReal ? fecha : null;
};

/** El vencimiento es opcional, asi que vacio tambien vale */
export const validarVencimiento = (texto: string): string | null => {
  if (texto.trim() === "" || convertirFecha(texto.trim()) !== null) return null;
  return "Fecha inválida, usá el formato dd/mm/aaaa";
};

// en el formulario, dejar vacio mantiene el valor que ya tenia la tarea
export const textoOActual = (texto: string, actual: string): string =>
  texto === "" ? actual : texto.trim();

// lo mismo pero para fechas. con un espacio se borra la fecha
export const fechaOActual = (texto: string, actual: Date | null): Date | null =>
  texto === "" ? actual : convertirFecha(texto.trim());
