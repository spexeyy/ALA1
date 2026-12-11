// busquedas, filtros y consultas sobre la lista de tareas.
// todas reciben la lista y devuelven otra nueva (filter no modifica la original)
import type { Estado, Tarea } from "../modelos/tarea.js";

const MS_POR_DIA = 24 * 60 * 60 * 1000;
const DIAS_PARA_URGENTE = 3;

/** Abierta = pendiente o en curso (todavia no se termino ni se cancelo) */
export const estaAbierta = (tarea: Tarea): boolean =>
  tarea.estado === "Pendiente" || tarea.estado === "En curso";

/**
 * Cuantos dias faltan para que venza, contando desde hoy a las 00:00.
 * Si ya vencio da negativo, y si no tiene vencimiento devuelve Infinity
 */
const diasParaVencer = (tarea: Tarea, hoy: Date): number => {
  if (tarea.vencimiento === null) return Infinity;
  const inicioDeHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  return Math.round((tarea.vencimiento.getTime() - inicioDeHoy.getTime()) / MS_POR_DIA);
};

export const filtrarPorEstado = (tareas: Tarea[], estado: Estado): Tarea[] =>
  tareas.filter((tarea) => tarea.estado === estado);

/** Busca por titulo sin importar mayusculas */
export const buscarPorTitulo = (tareas: Tarea[], texto: string): Tarea[] =>
  tareas.filter((tarea) => tarea.titulo.toLowerCase().includes(texto.toLowerCase()));

/** Vencidas: siguen abiertas y la fecha de vencimiento ya paso */
export const filtrarVencidas = (tareas: Tarea[], hoy: Date): Tarea[] =>
  tareas.filter((tarea) => estaAbierta(tarea) && diasParaVencer(tarea, hoy) < 0);

/** Prioridad alta: abiertas y que sean dificiles o venzan en 3 dias o menos */
export const filtrarPrioridadAlta = (tareas: Tarea[], hoy: Date): Tarea[] =>
  tareas.filter(
    (tarea) =>
      estaAbierta(tarea) && (tarea.dificultad === 3 || diasParaVencer(tarea, hoy) <= DIAS_PARA_URGENTE),
  );

// solo palabras de mas de 3 letras, para no contar "de", "la", "con", etc
const palabrasDe = (titulo: string): string[] =>
  titulo.toLowerCase().split(" ").filter((palabra) => palabra.length > 3);

/** Relacionadas: las que comparten alguna palabra del titulo con la tarea */
export const filtrarRelacionadas = (tareas: Tarea[], tarea: Tarea): Tarea[] => {
  const palabras = palabrasDe(tarea.titulo);
  return tareas.filter(
    (otra) => otra.id !== tarea.id && palabrasDe(otra.titulo).some((palabra) => palabras.includes(palabra)),
  );
};
