# ToDo List

Aplicación de consola para administrar una lista de tareas. Es la versión final de la lista desarrollada durante los trabajos prácticos, que ahora combina los paradigmas de programación estructurada, orientada a objetos y funcional.

```bash
npm install
npm start
```

Las tareas se guardan en `tareas.json`, que incluye algunas tareas de ejemplo para probar la aplicación.

## Cómo está organizado

- `src/index.ts`: arranca la app.
- `src/modelos/tarea.ts`: los tipos y las constantes de una tarea.
- `src/logica/`: la parte funcional. Son todas funciones puras: crear y editar tareas, validaciones, consultas, orden y estadísticas.
- `src/servicios/`: las clases `ListaTareas` (tiene la lista actual) y `ArchivoTareas` (lee y guarda el JSON).
- `src/vistas/`: los menús y todo lo que tiene que ver con la consola.

## Paradigmas

### Funcional

Lo usé para toda la lógica, que está en `src/logica/`.

**Funciones puras.** Las funciones de la lógica devuelven siempre lo mismo para los mismos datos y no modifican nada de afuera. La fecha actual (`new Date()`) es impura, así que se la paso por parámetro, por ejemplo `crearTarea(id, datos, ahora)` o `filtrarVencidas(tareas, hoy)`.

**Inmutabilidad.** Cuando edito o elimino una tarea no la modifico, creo una copia nueva con spread y la congelo con `Object.freeze`.

```ts
export const editarTarea = (tarea: Tarea, datos: DatosTarea, ahora: Date): Tarea =>
  Object.freeze({ ...tarea, ...datos, ultimaEdicion: ahora });
```

Para ordenar primero copio la lista (`[...tareas].sort(...)`) porque `sort` modifica el array original.

**Sin bucles.** Uso `map`, `filter`, `reduce` y `some`. Para volver a preguntar cuando el usuario escribe algo inválido uso recursión (`preguntar` en `entrada.ts`).

**Funciones de orden superior.** `preguntar` recibe la función que valida, y cada criterio de orden tiene guardada su función para comparar.

**Composición.** Por ejemplo `formatearConteos(contarPorEstado(tareas))`, o encadenando métodos de array al leer el archivo: `datos.filter(esTareaValida).map(convertirATarea)`.

### Orientada a objetos

La usé en las partes que necesitan guardar estado: la lista de tareas, el archivo y los menús.

**Encapsulamiento.** En `ListaTareas` la lista es privada y solo se puede cambiar con `agregar`, `editar` y `eliminar`.

**Una responsabilidad por clase.** `ArchivoTareas` solo lee y guarda el archivo, `ListaTareas` solo maneja la lista y cada menú es una pantalla.

**Herencia.** Todos los menús heredan de la clase abstracta `Menu`, que tiene el código para mostrar las opciones y ejecutar la elegida.

**Polimorfismo.** `Menu` le pide a cada menú su `titulo()` y sus `opciones()`, y cada uno responde distinto. Cada opción trae su propia acción, así que en los menús no hay ningún `switch`:

```ts
{ nombre: "Agregar una tarea", ejecutar: () => this.agregar() },
```

**Sobreescritura.** `MenuDetalle` y `MenuListado` sobrescriben `mostrar()` para hacer algo antes (mostrar los datos de la tarea o pedir el orden) y después llaman a `super.mostrar()`.

**Pocos argumentos.** En vez de pasar título, descripción, estado, dificultad y vencimiento por separado, uso un objeto `DatosTarea`.

### Estructurada

Separé el código en módulos y cada clase está en su archivo. La lógica está separada de la parte de consola, valido todo lo que se ingresa (también lo que viene del JSON) y documenté con JSDoc.

## Decisiones

**Dónde queda el estado.** En funcional no se puede modificar nada, pero el programa necesita acordarse de la lista. Por eso el único lugar con estado es `ListaTareas`: cada vez que algo cambia, arma una lista nueva con las funciones puras y reemplaza la anterior.

**Un solo while.** Está en `Menu.mostrarHastaVolver()`, porque un menú se repite hasta que el usuario elige salir y no se sabe cuántas veces va a ser. Con recursión se irían acumulando llamadas en la pila.

**La tarea es una interface y no una clase.** Es un dato que no cambia, y así se guarda y se lee del JSON directamente (`JSON.parse` devuelve objetos sin métodos).

**Eliminación lógica.** Eliminar marca la tarea con `eliminada: true` en vez de borrarla. Como sigue en el archivo, el id (el mayor + 1) nunca se repite.

**Id numérico.** Elegí un número en vez de un UUID porque es más fácil de leer y se calcula con una función pura. `randomUUID()` es impura.

**Programación lógica.** No la incluí porque no entra en el trabajo final.

## Lo que se agregó en el final

- Id único: `siguienteId` en `logica/tareas.ts`.
- Eliminar tareas (eliminación lógica): `eliminarTarea` y `ListaTareas.eliminar`.
- Guardar en archivo: `servicios/ArchivoTareas.ts`.
- Ordenar por título, vencimiento, creación o dificultad: `logica/orden.ts`. Se elige cada vez que se muestra una lista.
- Estadísticas (total, por estado y por dificultad): `logica/estadisticas.ts`.
- Consultas, en `logica/consultas.ts`:
  - Vencidas: las pendientes o en curso con la fecha de vencimiento ya pasada.
  - Prioridad alta: las pendientes o en curso que son difíciles o vencen en 3 días o menos.
  - Relacionadas: las que comparten alguna palabra de más de 3 letras en el título.
- Los bonus del TP1 (fechas, última edición y dificultad con estrellas) se ven en el detalle de cada tarea.

## Funciones puras e impuras

Hay 37 funciones y 32 son puras (86%). Las puras son todas las de `logica/` (24), las de `vistas/formato.ts` (6) y las dos que validan y convierten lo que viene del JSON. Las impuras son las 4 de `vistas/entrada.ts`, que usan la consola, y `main`.

No conté los métodos de las clases, porque en objetos los métodos están para trabajar con el estado del objeto. Igual, lo que calculan lo hacen con las funciones puras.
