# Programación · 1.º DAM / DAW

Materiales interactivos del módulo de **Programación** de los ciclos de grado superior
de Desarrollo de Aplicaciones Multiplataforma y Desarrollo de Aplicaciones Web.

🔗 **https://lorendiazdeharo.github.io/programacion-1-dam-daw/**

Cada unidad es un tutorial guiado que se recorre paso a paso dentro de una reproducción
del entorno de desarrollo (IntelliJ IDEA), con el código a la izquierda y la explicación
a la derecha. No hay que instalar nada: todo funciona en el navegador.

## Unidades

| Unidad | Título | Pasos | Enlace |
|---|---|---|---|
| 4 | Estructuras de datos dinámicas | 56 | [ud04/](ud04/) |
| 5 | POO: clases y objetos | 76 | [ud05/](ud05/) |

### Unidad 4 — Estructuras de datos dinámicas

1. Introducción: los límites del array
2. Colecciones: el Java Collection Framework
3. Listas: `ArrayList` y `LinkedList`
4. Conjuntos: `HashSet`, `LinkedHashSet`, `TreeSet`
5. Mapas: `HashMap`
6. Trabajando con colecciones: envoltorios, for-each e iteradores
7. Anexos: excepciones, fechas, formato decimal y expresiones regulares

Clases de ejemplo: inventario de una ferretería, gestor de notas, invitados a una fiesta,
censo de población y contador de palabras.

### Unidad 5 — POO: clases y objetos

1. Clases y objetos
2. Estructura y miembros de una clase
3. Utilización de métodos y atributos
4. Encapsulación, control de acceso y visibilidad
5. Constructores
6. Objetos compuestos y colecciones de objetos
7. El objeto y el mundo exterior: paso de objetos, Scanner, menú
8. Los ejercicios de la entrega
9. Anexo: formateado de cadenas

Clases de ejemplo: `Punto`, `Rectangulo`, `Dni`, `Segmento`, `Pantalla`, `Producto`
y `Bicicleta` (ejercicio propuesto).

Los capítulos 6, 7 y 8 cubren lo que piden los boletines de ejercicios de la unidad:
composición, arrays como estado del objeto, `ArrayList` de objetos propios, búsqueda por
identificador, `Scanner` y el esqueleto del menú. **Los enunciados de los boletines se
recogen sin resolver**: el tutorial explica las técnicas con otros ejemplos.
Todo el código Java que aparece en el tutorial compila y se ejecuta tal cual con JDK 17 o superior.

## Cómo se usa

| Acción | Atajo |
|---|---|
| Paso siguiente / anterior | `→` / `←` |
| Narrar el paso en voz alta | `Espacio` |
| Abrir el temario | `T` |
| Cerrar / detener la narración | `Esc` |

También se puede cambiar entre tema claro y oscuro, abrir cualquier fichero del árbol del
proyecto para explorarlo y alternar entre las vistas de código, memoria, diagrama UML y teoría.

## Estructura del repositorio

```
.
├── index.html          portada del curso
├── .nojekyll           evita el procesado de Jekyll en GitHub Pages
├── ud04/
│   ├── index.html      la interfaz del tutorial
│   ├── code.js         el código fuente Java del proyecto
│   ├── data.js         estados de las colecciones, jerarquías y tablas de consulta
│   └── content.js      el guion: capítulos, secciones, pasos, narración y teoría
└── ud05/
    ├── index.html
    ├── code.js
    ├── data.js         estados de memoria, diagramas UML y tablas de consulta
    └── content.js
```

Cada unidad es autónoma: su `index.html` trae la interfaz y los tres `.js` traen el contenido.
Para añadir una unidad nueva basta con duplicar una carpeta y reescribir `code.js`, `data.js`
y `content.js`, adaptando los paneles de `index.html` a lo que esa unidad necesite dibujar.

## Desarrollo local

No hay dependencias ni paso de compilación. Para verlo en local:

```bash
python3 -m http.server 8000
```

y abrir `http://localhost:8000`.

## Créditos

Elaborado a partir de los apuntes del módulo (*Unidad 4 - Estructura de datos dinámicas* v1.0.4
y *Unidad 5 - POO Clases y Objetos* v1.0.1) y complementado con:

- <https://jmabadlopez.github.io/programacion/unidades/ud04/>
- <https://jmabadlopez.github.io/programacion/unidades/ud05/>
- <https://prg-eljust.github.io/prg/> (unidades PRG08 y PRG09)
