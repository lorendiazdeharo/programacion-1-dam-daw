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
| 5 | POO: clases y objetos | 60 | [ud05/](ud05/) |

### Unidad 5 — POO: clases y objetos

1. Clases y objetos
2. Estructura y miembros de una clase
3. Utilización de métodos y atributos
4. Encapsulación, control de acceso y visibilidad
5. Constructores
6. Anexo: formateado de cadenas

Clases de ejemplo: `Punto`, `Rectangulo`, `Dni` y `Coche` (ejercicio propuesto).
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
└── ud05/
    ├── index.html      la interfaz del tutorial
    ├── code.js         el código fuente Java de cada fase del proyecto
    ├── data.js         estados de memoria, diagramas UML y tablas de consulta
    └── content.js      el guion: capítulos, secciones, pasos, narración y teoría
```

Para añadir una unidad nueva basta con duplicar la carpeta `ud05/` y reescribir
`code.js`, `data.js` y `content.js`: la interfaz de `index.html` es genérica.

## Desarrollo local

No hay dependencias ni paso de compilación. Para verlo en local:

```bash
python3 -m http.server 8000
```

y abrir `http://localhost:8000`.

## Créditos

Elaborado a partir de los apuntes *Unidad 5 - POO Clases y Objetos* (v1.0.1) y complementado con:

- <https://jmabadlopez.github.io/programacion/unidades/ud05/>
- <https://prg-eljust.github.io/prg/> (unidades PRG08 y PRG09)
