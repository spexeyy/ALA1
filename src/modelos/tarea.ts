// tipos y constantes de una tarea

export type Estado = "Pendiente" | "En curso" | "Terminada" | "Cancelada";
export type Dificultad = 1 | 2 | 3;

export const ESTADOS: Estado[] = ["Pendiente", "En curso", "Terminada", "Cancelada"];
export const DIFICULTADES: Dificultad[] = [1, 2, 3];
export const NOMBRES_DIFICULTAD = { 1: "Fácil", 2: "Medio", 3: "Difícil" };

export const LIMITE_TITULO = 100;
export const LIMITE_DESCRIPCION = 500;

/** Lo que el usuario carga en el formulario */
export interface DatosTarea {
  titulo: string;
  descripcion: string;
  estado: Estado;
  dificultad: Dificultad;
  vencimiento: Date | null;
}

/** La tarea completa: los datos del formulario mas lo que agrega el sistema */
export interface Tarea extends DatosTarea {
  id: number;
  creacion: Date;
  ultimaEdicion: Date;
  eliminada: boolean;
}

// valores por defecto cuando se agrega una tarea nueva
export const DATOS_NUEVA_TAREA: DatosTarea = {
  titulo: "",
  descripcion: "",
  estado: "Pendiente",
  dificultad: 1,
  vencimiento: null,
};
