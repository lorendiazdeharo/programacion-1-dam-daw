/* ===========================================================
   Unidad 5 · POO: Clases y Objetos
   Código fuente del proyecto de IntelliJ IDEA
   Fuente: apuntes "Unidad 5 - POO Clases y Objetos" v1.0.1
   =========================================================== */

window.CODE = {

/* ============ PUNTO: la clase de ejemplo de los apuntes ============ */

"Punto@0": { name:"Punto.java", path:"com.ies.poo.geometria", lang:"java", src:
`package com.ies.poo.geometria;

class Punto {

    // Declaración de los atributos: Estado
    int x, y;

    // Declaración de los métodos: Comportamiento
    int obtenerX() {
        return x;
    }

    int obtenerY() {
        return y;
    }

    void establecerX(int valor) {
        x = valor;
    }

    void establecerY(int valor) {
        y = valor;
    }
}`},

"Punto@1": { name:"Punto.java", path:"com.ies.poo.geometria", lang:"java", src:
`package com.ies.poo.geometria;

public class Punto {

    // El estado queda oculto: nadie toca x e y desde fuera
    private int x, y;

    // Atributo de clase: existe aunque no haya ni un solo Punto
    private static int cantidadPuntos = 0;

    // Métodos de obtención (get)
    public int obtenerX() {
        return x;
    }

    public int obtenerY() {
        return y;
    }

    // Métodos de establecimiento (set). El parámetro oculta al atributo:
    // this.x es el atributo, x a secas es el parámetro.
    public void establecerX(int x) {
        this.x = x;
    }

    public void establecerY(int y) {
        this.y = y;
    }

    public static int obtenerCantidadPuntos() {
        return cantidadPuntos;
    }
}`},

"Punto@2": { name:"Punto.java", path:"com.ies.poo.geometria", lang:"java", src:
`package com.ies.poo.geometria;

public class Punto {

    private int x, y;
    private static int cantidadPuntos = 0;

    // 1. Constructor sin parámetros: sustituye al constructor por defecto
    public Punto() {
        this(0, 0);          // delega en el constructor de dos parámetros
    }

    // 2. Constructor con parámetros
    public Punto(int x, int y) {
        this.x = x;
        this.y = y;
        cantidadPuntos++;
    }

    // 3. Constructor copia: recibe un objeto de su propia clase
    public Punto(Punto p) {
        this(p.obtenerX(), p.obtenerY());
    }

    public int obtenerX() {
        return x;
    }

    public int obtenerY() {
        return y;
    }

    public void establecerX(int x) {
        this.x = x;
    }

    public void establecerY(int y) {
        this.y = y;
    }

    public static int obtenerCantidadPuntos() {
        return cantidadPuntos;
    }

    @Override
    public String toString() {
        return String.format("(%d, %d)", x, y);
    }
}`},

/* ============ RECTANGULO: el ejercicio que crece unidad a unidad ============ */

"Rectangulo@0": { name:"Rectangulo.java", path:"com.ies.poo.geometria", lang:"java", src:
`package com.ies.poo.geometria;

/**
 * Ejercicio del apartado 2.1: un rectángulo en el plano.
 * Clase visible desde cualquier parte del programa y atributos
 * accesibles desde cualquier parte del código.
 */
public class Rectangulo {

    // Vértice inferior izquierdo
    public double x1, y1;

    // Vértice superior derecho
    public double x2, y2;
}`},

"Rectangulo@1": { name:"Rectangulo.java", path:"com.ies.poo.geometria", lang:"java", src:
`package com.ies.poo.geometria;

/**
 * Ejercicio del apartado 2.3: añadimos miembros estáticos.
 * La clase pasa a ser accesible solo desde su propio paquete,
 * así que le quitamos el modificador public.
 */
class Rectangulo {

    // --- Atributos de instancia: uno por cada objeto ---
    public double x1, y1;
    public double x2, y2;

    private String nombre;              // no visible desde fuera

    // --- Atributos de clase: uno solo para toda la clase ---
    private static int numRectangulos = 0;   // no visible desde fuera

    public static String nombreFigura = "Rectángulo";

    public static final double PI = 3.1416;  // constante: final + static
}`},

"Rectangulo@2": { name:"Rectangulo.java", path:"com.ies.poo.geometria", lang:"java", src:
`package com.ies.poo.geometria;

/**
 * Ejercicio del apartado 2.4: añadimos el comportamiento.
 */
class Rectangulo {

    public double x1, y1;
    public double x2, y2;
    private String nombre;

    private static int numRectangulos = 0;
    public static String nombreFigura = "Rectángulo";
    public static final double PI = 3.1416;

    // --- Métodos de acceso al atributo oculto ---
    public String obtenerNombre() {
        return nombre;
    }

    public void establecerNombre(String nombre) {
        this.nombre = nombre;
    }

    // --- Comportamiento propio de la figura ---
    public double calcularSuperficie() {
        return Math.abs(x2 - x1) * Math.abs(y2 - y1);
    }

    public double calcularPerimetro() {
        return 2 * Math.abs(x2 - x1) + 2 * Math.abs(y2 - y1);
    }

    public void desplazar(double X, double Y) {
        x1 = x1 + X;
        x2 = x2 + X;
        y1 = y1 + Y;
        y2 = y2 + Y;
    }

    // --- Método de clase: no necesita ningún objeto ---
    public static int obtenerNumRectangulos() {
        return numRectangulos;
    }
}`},

"Rectangulo@3": { name:"Rectangulo.java", path:"com.ies.poo.geometria", lang:"java", src:
`package com.ies.poo.geometria;

/**
 * Apartado 4: encapsulamos de verdad. Los atributos pasan a privados
 * y el acceso se hace siempre a través de los métodos.
 */
public class Rectangulo {

    private double x1, y1;
    private double x2, y2;
    private String nombre;

    private static int numRectangulos = 0;
    public static final String NOMBRE_FIGURA = "Rectángulo";

    public String obtenerNombre() {
        return nombre;
    }

    public void establecerNombre(String nombre) {
        this.nombre = nombre;
    }

    public double obtenerX1() {
        return x1;
    }

    // El set no es un simple volcado: puede comprobar lo que le llega
    public void establecerX1(double x1) {
        if (x1 > this.x2) {
            throw new IllegalArgumentException(
                    "x1 no puede quedar a la derecha de x2");
        }
        this.x1 = x1;
    }

    public double calcularSuperficie() {
        return Math.abs(x2 - x1) * Math.abs(y2 - y1);
    }

    public double calcularPerimetro() {
        return 2 * Math.abs(x2 - x1) + 2 * Math.abs(y2 - y1);
    }

    public void desplazar(double X, double Y) {
        x1 += X;  x2 += X;
        y1 += Y;  y2 += Y;
    }

    // Método auxiliar oculto: solo interesa dentro de la clase
    private boolean esValido() {
        return x2 > x1 && y2 > y1;
    }

    public static int obtenerNumRectangulos() {
        return numRectangulos;
    }
}`},

"Rectangulo@4": { name:"Rectangulo.java", path:"com.ies.poo.geometria", lang:"java", src:
`package com.ies.poo.geometria;

/**
 * Apartado 5: la clase con sus cuatro constructores.
 */
public class Rectangulo {

    private double x1, y1;
    private double x2, y2;
    private String nombre;

    private static int numRectangulos = 0;
    public static final String NOMBRE_FIGURA = "Rectángulo";

    // 1. Sin parámetros: (0,0) y (1,1)
    public Rectangulo() {
        this(0, 0, 1, 1);
    }

    // 2. Con los cuatro vértices
    public Rectangulo(double x1, double y1, double x2, double y2) {
        this.x1 = x1;
        this.y1 = y1;
        this.x2 = x2;
        this.y2 = y2;
        this.nombre = "Rectángulo " + (numRectangulos + 1);
        numRectangulos++;
    }

    // 3. Con base y altura, apoyado en el origen
    public Rectangulo(double base, double altura) {
        this(0, 0, base, altura);
    }

    // 4. Constructor copia
    public Rectangulo(Rectangulo r) {
        this.x1 = r.x1;
        this.y1 = r.y1;
        this.x2 = r.x2;
        this.y2 = r.y2;
        this.nombre = r.nombre;
        numRectangulos++;
    }

    public String obtenerNombre() {
        return nombre;
    }

    public void establecerNombre(String nombre) {
        this.nombre = nombre;
    }

    public double calcularSuperficie() {
        return Math.abs(x2 - x1) * Math.abs(y2 - y1);
    }

    public double calcularPerimetro() {
        return 2 * Math.abs(x2 - x1) + 2 * Math.abs(y2 - y1);
    }

    public void desplazar(double X, double Y) {
        x1 += X;  x2 += X;
        y1 += Y;  y2 += Y;
    }

    public static int obtenerNumRectangulos() {
        return numRectangulos;
    }

    @Override
    public String toString() {
        return String.format("%s [(%.1f, %.1f) - (%.1f, %.1f)]",
                nombre, x1, y1, x2, y2);
    }
}`},

/* ============ DNI: el ejercicio de encapsulación del apartado 4 ============ */

"Dni": { name:"Dni.java", path:"com.ies.poo.identidad", lang:"java", src:
`package com.ies.poo.identidad;

/**
 * Representa un DNI español. La letra NO se guarda:
 * se calcula a partir del número siempre que hace falta.
 */
public class Dni {

    private static final String LETRAS = "TRWAGMYFPDXBNJZSQVHLCKE";

    private int numDNI;                       // estado oculto

    public Dni(int dni) {
        establecer(dni);                      // el constructor valida
    }

    public Dni(String nif) {
        establecer(nif);
    }

    // --- Métodos de obtención ---
    public int obtenerDNI() {
        return numDNI;
    }

    public String obtenerNIF() {
        return numDNI + "" + calcularLetraNIF(numDNI);
    }

    // --- Métodos de establecimiento (sobrecargados) ---
    public void establecer(int dni) {
        if (dni < 0 || dni > 99999999) {
            throw new IllegalArgumentException("DNI fuera de rango: " + dni);
        }
        this.numDNI = dni;
    }

    public void establecer(String nif) {
        if (!validarNIF(nif)) {
            throw new IllegalArgumentException("NIF no válido: " + nif);
        }
        this.numDNI = extraerNumeroNIF(nif);
    }

    // --- Métodos internos: nadie los necesita fuera de la clase ---
    private static char calcularLetraNIF(int dni) {
        return LETRAS.charAt(dni % 23);
    }

    private boolean validarNIF(String nif) {
        if (nif == null || nif.length() < 8) {
            return false;
        }
        int numero = extraerNumeroNIF(nif);
        return extraerLetraNIF(nif) == calcularLetraNIF(numero);
    }

    private static char extraerLetraNIF(String nif) {
        return Character.toUpperCase(nif.charAt(nif.length() - 1));
    }

    private static int extraerNumeroNIF(String nif) {
        return Integer.parseInt(nif.substring(0, nif.length() - 1));
    }
}`},

/* ============ SEGMENTO: un objeto dentro de otro objeto ============ */

"Segmento": { name:"Segmento.java", path:"com.ies.poo.geometria", lang:"java", src:
`package com.ies.poo.geometria;

/**
 * Composición: los atributos de esta clase no son números,
 * son objetos de otra clase que ya teníamos escrita.
 */
public class Segmento {

    private Punto origen;      // un objeto como atributo
    private Punto destino;     // y otro

    public Segmento(Punto origen, Punto destino) {
        // Copiamos, no guardamos las referencias que nos dan:
        // así nadie puede mover nuestros extremos desde fuera.
        this.origen = new Punto(origen);
        this.destino = new Punto(destino);
    }

    public Segmento(int x1, int y1, int x2, int y2) {
        this(new Punto(x1, y1), new Punto(x2, y2));
    }

    public Punto obtenerOrigen() {
        return new Punto(origen);      // devolvemos una copia, no el original
    }

    public double calcularLongitud() {
        // Para leer las coordenadas usamos la interfaz pública de Punto:
        // Segmento no sabe nada de cómo guarda Punto su estado.
        int dx = destino.obtenerX() - origen.obtenerX();
        int dy = destino.obtenerY() - origen.obtenerY();
        return Math.sqrt(dx * dx + dy * dy);
    }

    public Punto calcularPuntoMedio() {
        return new Punto((origen.obtenerX() + destino.obtenerX()) / 2,
                         (origen.obtenerY() + destino.obtenerY()) / 2);
    }

    @Override
    public String toString() {
        // El toString de Punto se invoca solo al concatenar
        return origen + " — " + destino;
    }
}`},

/* ============ PANTALLA: una matriz como estado del objeto ============ */

"Pantalla": { name:"Pantalla.java", path:"com.ies.poo.graficos", lang:"java", src:
`package com.ies.poo.graficos;

/**
 * Una matriz de LED. El estado del objeto no es un número
 * ni una cadena: es un array de dos dimensiones.
 */
public class Pantalla {

    public static final char ENCENDIDO = '#';
    public static final char APAGADO   = '.';

    private char[][] pixeles;      // el array es el estado
    private int filas, columnas;

    public Pantalla(int filas, int columnas) {
        this.filas = filas;
        this.columnas = columnas;
        this.pixeles = new char[filas][columnas];
        apagarTodo();
    }

    public void apagarTodo() {
        for (int f = 0; f < filas; f++) {
            for (int c = 0; c < columnas; c++) {
                pixeles[f][c] = APAGADO;
            }
        }
    }

    // La clase comprueba los límites: quien la use no puede salirse
    private boolean esValida(int f, int c) {
        return f >= 0 && f < filas && c >= 0 && c < columnas;
    }

    public boolean encender(int f, int c) {
        if (!esValida(f, c)) {
            return false;
        }
        pixeles[f][c] = ENCENDIDO;
        return true;
    }

    public boolean estaEncendido(int f, int c) {
        return esValida(f, c) && pixeles[f][c] == ENCENDIDO;
    }

    public int contarEncendidos() {
        int n = 0;
        for (char[] fila : pixeles) {
            for (char p : fila) {
                if (p == ENCENDIDO) n++;
            }
        }
        return n;
    }

    public void mostrar() {
        for (char[] fila : pixeles) {
            System.out.println(new String(fila));
        }
    }
}`},

/* ============ PRODUCTO: la clase que llenará una colección ============ */

"Producto": { name:"Producto.java", path:"com.ies.poo.tienda", lang:"java", src:
`package com.ies.poo.tienda;

/**
 * Una clase pensada para vivir dentro de una colección:
 * tiene un identificador propio y un toString legible.
 */
public class Producto {

    // Constantes como valores de retorno: más legibles que -1, 0, 1
    public static final int MAS_BARATO = -1;
    public static final int IGUAL      =  0;
    public static final int MAS_CARO   =  1;

    private static int productosCreados = 0;

    private String codigo;        // el identificador: no se cambia nunca
    private String nombre;
    private double precio;
    private int stock;

    public Producto(String codigo, String nombre, double precio, int stock) {
        this.codigo = codigo;
        this.nombre = nombre;
        establecerPrecio(precio);     // el constructor delega para validar
        establecerStock(stock);
        productosCreados++;
    }

    public Producto(String codigo, String nombre) {
        this(codigo, nombre, 0, 0);
    }

    public Producto(Producto otro) {
        this(otro.codigo, otro.nombre, otro.precio, otro.stock);
    }

    // --- Getters ---
    public String obtenerCodigo()  { return codigo; }
    public String obtenerNombre()  { return nombre; }
    public double obtenerPrecio()  { return precio; }
    public int    obtenerStock()   { return stock;  }

    // --- Setters: no hay setter de codigo, y los demás validan ---
    public void establecerNombre(String nombre) {
        if (nombre == null || nombre.isBlank()) {
            throw new IllegalArgumentException("El nombre no puede estar vacío");
        }
        this.nombre = nombre;
    }

    public void establecerPrecio(double precio) {
        this.precio = precio < 0 ? 0 : precio;
    }

    public void establecerStock(int stock) {
        this.stock = stock < 0 ? 0 : stock;
    }

    // --- Sobrecarga por tipo: el mismo set admite texto o número ---
    public void establecerPrecio(String precio) {
        establecerPrecio(Double.parseDouble(precio.replace(',', '.')));
    }

    // --- Comportamiento propio ---
    public void aplicarDescuento(double porcentaje) {
        if (porcentaje > 0 && porcentaje <= 100) {
            precio = precio - (precio * porcentaje / 100);
        }
    }

    public int compararPrecioCon(Producto otro) {
        if (this.precio < otro.precio) return MAS_BARATO;
        if (this.precio > otro.precio) return MAS_CARO;
        return IGUAL;
    }

    public static int obtenerProductosCreados() {
        return productosCreados;
    }

    @Override
    public String toString() {
        return String.format("[%s] %-18s %8.2f €   stock: %d",
                codigo, nombre, precio, stock);
    }
}`},

"Catalogo": { name:"Catalogo.java", path:"com.ies.poo.tienda", lang:"java", src:
`package com.ies.poo.tienda;

import java.util.ArrayList;
import java.util.List;

/**
 * Una colección de objetos propios. Nada que no hayas hecho
 * en la unidad 4, salvo que ahora los elementos son tuyos.
 */
public class Catalogo {

    public static void main(String[] args) {

        // 1. La lista es de Producto, no de String ni de Integer
        List<Producto> catalogo = new ArrayList<>();

        catalogo.add(new Producto("A-100", "Taladro", 79.90, 4));
        catalogo.add(new Producto("A-215", "Juego de brocas", 12.50, 30));
        catalogo.add(new Producto("B-007", "Nivel láser", 134.00, 2));

        // 2. Recorrerla: el for-each entrega objetos Producto enteros
        System.out.println("--- Catálogo ---");
        for (Producto p : catalogo) {
            System.out.println(p);        // aquí se invoca su toString()
        }

        // 3. Buscar por el identificador y usar lo encontrado
        Producto encontrado = buscarPorCodigo(catalogo, "A-215");
        if (encontrado != null) {
            encontrado.aplicarDescuento(10);
            System.out.println("Con descuento: " + encontrado);
        } else {
            System.out.println("No existe ese código");
        }

        System.out.println("Productos creados: "
                + Producto.obtenerProductosCreados());
    }

    /**
     * Devuelve el objeto encontrado, o null si no está.
     * Fíjate en que compara el ATRIBUTO, no el objeto entero.
     */
    private static Producto buscarPorCodigo(List<Producto> lista, String codigo) {
        for (Producto p : lista) {
            if (p.obtenerCodigo().equals(codigo)) {
                return p;
            }
        }
        return null;
    }
}`},

/* ============ PASO DE OBJETOS A MÉTODOS ============ */

"PasoObjetos": { name:"PasoObjetos.java", path:"com.ies.poo", lang:"java", src:
`package com.ies.poo;

import com.ies.poo.geometria.Punto;

public class PasoObjetos {

    public static void main(String[] args) {

        Punto p = new Punto(3, 4);

        // Con un primitivo, el método recibe una COPIA del valor
        int n = 10;
        duplicar(n);
        System.out.println("n sigue valiendo " + n);          // 10

        // Con un objeto, el método recibe una copia de la REFERENCIA,
        // así que llega al mismo objeto y lo cambia de verdad
        desplazar(p, 5, 5);
        System.out.println("p ahora es " + p);                // (8, 9)

        // Un método también puede devolver un objeto nuevo
        Punto simetrico = calcularSimetrico(p);
        System.out.println("simétrico: " + simetrico);        // (-8, -9)
        System.out.println("p intacto: " + p);                // (8, 9)
    }

    public static void duplicar(int valor) {
        valor = valor * 2;            // solo toca su copia local
    }

    public static void desplazar(Punto punto, int dx, int dy) {
        punto.establecerX(punto.obtenerX() + dx);
        punto.establecerY(punto.obtenerY() + dy);
    }

    public static Punto calcularSimetrico(Punto punto) {
        return new Punto(-punto.obtenerX(), -punto.obtenerY());
    }
}`},

/* ============ BICICLETA: el momento de práctica ============ */

"Bicicleta": { name:"Bicicleta.java", path:"com.ies.poo.practica", lang:"java", src:
`package com.ies.poo.practica;

/**
 * Momento de práctica. Aplica a esta clase todo lo de la unidad:
 * atributos privados, getters y setters con control, constructores
 * sobrecargados, constructor copia, un contador estático y toString.
 */
public class Bicicleta {

    public static final int RUEDAS = 2;
    public static final double VELOCIDAD_MAXIMA = 45;

    private static int bicicletasFabricadas = 0;

    private String marca;
    private String modelo;
    private String color;
    private int anyo;
    private double velocidad;      // km/h, nunca negativa ni mayor que la máxima

    // TODO 1: constructor sin parámetros
    // TODO 2: constructor con marca, modelo, color y año
    // TODO 3: constructor copia
    // TODO 4: pedalear(double incremento), sin pasar de VELOCIDAD_MAXIMA
    // TODO 5: frenar(double decremento), sin bajar de 0
    // TODO 6: obtenerBicicletasFabricadas()
    // TODO 7: toString() con String.format
}`},

/* ============ MAIN: el programa principal en sus fases ============ */

"Main@0": { name:"Main.java", path:"com.ies.poo", lang:"java", src:
`package com.ies.poo;

import com.ies.poo.geometria.Punto;

public class Main {

    public static void main(String[] args) {

        // 1. DECLARACIÓN: la variable existe, el objeto todavía no
        Punto p1;

        // Si intentásemos usarla ahora, el compilador se queja:
        // "variable p1 might not have been initialized"

        // 2. CREACIÓN: el operador new construye el objeto en memoria
        p1 = new Punto();

        // 3. MANIPULACIÓN: el operador punto accede a sus miembros
        p1.establecerX(5);
        p1.establecerY(6);

        System.out.printf("p1.x: %d%np1.y: %d%n",
                p1.obtenerX(), p1.obtenerY());
    }
}`},

"Main@1": { name:"Main.java", path:"com.ies.poo", lang:"java", src:
`package com.ies.poo;

import com.ies.poo.geometria.Rectangulo;

public class Main {

    public static void main(String[] args) {

        // Declaración de tres objetos de la clase Rectangulo
        Rectangulo r1, r2, r3;

        // Instanciación mediante el constructor por defecto
        r1 = new Rectangulo();
        r2 = new Rectangulo();
        r3 = new Rectangulo();

        // Un rectángulo de (0,0) a (10,10)
        r1.x1 = 0;
        r1.y1 = 0;
        r1.x2 = 10;
        r1.y2 = 10;

        System.out.printf("Área:      %.2f%n", r1.calcularSuperficie());
        System.out.printf("Perímetro: %.2f%n", r1.calcularPerimetro());

        // El contador es de la clase, no del objeto
        System.out.println("Rectángulos creados: "
                + Rectangulo.obtenerNumRectangulos());
    }
}`},

"Main@2": { name:"Main.java", path:"com.ies.poo", lang:"java", src:
`package com.ies.poo;

import com.ies.poo.geometria.Punto;

public class Main {

    public static void main(String[] args) {

        Punto p1 = new Punto(10, 7);

        // ¡OJO! Esto NO copia el objeto: copia la referencia.
        Punto p2 = p1;
        p2.establecerX(99);
        System.out.println("p1 = " + p1);   // (99, 7)  ← ha cambiado p1

        // Esto sí crea un objeto nuevo con el mismo estado
        Punto p3 = new Punto(p1);
        p3.establecerX(0);
        System.out.println("p1 = " + p1);   // (99, 7)  ← p1 intacto
        System.out.println("p3 = " + p3);   // (0, 7)

        // == compara referencias; equals compararía contenidos
        System.out.println("p1 == p2 : " + (p1 == p2));   // true
        System.out.println("p1 == p3 : " + (p1 == p3));   // false

        System.out.println("Puntos creados: " + Punto.obtenerCantidadPuntos());
    }
}`},

"Main@3": { name:"Main.java", path:"com.ies.poo", lang:"java", src:
`package com.ies.poo;

import com.ies.poo.geometria.Rectangulo;

public class Main {

    public static void main(String[] args) {

        Rectangulo r1 = new Rectangulo(0, 0, 2, 2);  // los cuatro vértices
        Rectangulo r2 = new Rectangulo(r1);          // constructor copia
        Rectangulo r3 = new Rectangulo();            // sin parámetros
        Rectangulo r4 = new Rectangulo(8, 3);        // base y altura

        r2.establecerNombre("La copia de r1");
        r2.desplazar(5, 5);

        System.out.println(r1);
        System.out.println(r2);
        System.out.println(r3);
        System.out.println(r4);

        System.out.printf("%s: %d objetos creados en total%n",
                Rectangulo.NOMBRE_FIGURA,
                Rectangulo.obtenerNumRectangulos());
    }
}`},

"Formato": { name:"Formato.java", path:"com.ies.poo.anexo", lang:"java", src:
`package com.ies.poo.anexo;

public class Formato {

    public static void main(String[] args) {

        // --- Conversiones básicas ---
        boolean b = true;
        System.out.println(String.format("Resultado: %b", b));

        String cad = "hola mundo";
        System.out.println(String.format("Resultado: %s", cad));

        int i = 10;
        System.out.println(String.format("Resultado: %d", i));

        double d = 10.5;
        System.out.println(String.format("Resultado: %E", d));
        System.out.println(String.format("Resultado: %f", d));
        System.out.println(String.format("Resultado: %g", d));

        // --- Ancho mínimo: rellena con espacios por la izquierda ---
        System.out.println(String.format("[%5d]", 10));

        // --- Precisión: decimales mínimos, rellena con ceros ---
        System.out.println(String.format("%.3f", 4.2f));

        // --- Varios especificadores en una misma cadena ---
        String producto = "Lavadora";
        int cantidad = 10;
        double precio = 302.4;
        double total = cantidad * precio;
        System.out.println(String.format(
                "Producto: %s; Unidades: %d; Precio: %.2f €; Total: %.2f €",
                producto, cantidad, precio, total));

        // --- Índices de argumento: el primero es el 1, no el 0 ---
        int j = 20;
        System.out.println(String.format(
                "%1$d multiplicado por %2$d (%1$d x %2$d) es %3$d", i, j, i * j));
    }
}`}

};

/* nombre de fichero -> id por defecto, para abrir desde el árbol */
window.BYNAME = {
  "Punto.java": "Punto@2",
  "Rectangulo.java": "Rectangulo@4",
  "Dni.java": "Dni",
  "Segmento.java": "Segmento",
  "Pantalla.java": "Pantalla",
  "Producto.java": "Producto",
  "Catalogo.java": "Catalogo",
  "PasoObjetos.java": "PasoObjetos",
  "Bicicleta.java": "Bicicleta",
  "Main.java": "Main@3",
  "Formato.java": "Formato"
};

/* estados del árbol del proyecto, según lo que ya existe en cada paso */
window.TREES = {
 "0": [
  "com.ies.poo|Main.java:J"
 ],
 "1": [
  "com.ies.poo|Main.java:J",
  "com.ies.poo.geometria|Punto.java:J"
 ],
 "2": [
  "com.ies.poo|Main.java:J",
  "com.ies.poo.geometria|Punto.java:J|Rectangulo.java:J"
 ],
 "3": [
  "com.ies.poo|Main.java:J",
  "com.ies.poo.geometria|Punto.java:J|Rectangulo.java:J",
  "com.ies.poo.identidad|Dni.java:J"
 ],
 "4": [
  "com.ies.poo|Main.java:J",
  "com.ies.poo.geometria|Punto.java:J|Rectangulo.java:J",
  "com.ies.poo.identidad|Dni.java:J",
  "com.ies.poo.practica|Bicicleta.java:J"
 ],
 "5": [
  "com.ies.poo|Main.java:J|PasoObjetos.java:J",
  "com.ies.poo.geometria|Punto.java:J|Rectangulo.java:J|Segmento.java:J",
  "com.ies.poo.graficos|Pantalla.java:J",
  "com.ies.poo.identidad|Dni.java:J",
  "com.ies.poo.practica|Bicicleta.java:J",
  "com.ies.poo.tienda|Catalogo.java:J|Producto.java:J"
 ],
 "6": [
  "com.ies.poo|Main.java:J|PasoObjetos.java:J",
  "com.ies.poo.anexo|Formato.java:J",
  "com.ies.poo.geometria|Punto.java:J|Rectangulo.java:J|Segmento.java:J",
  "com.ies.poo.graficos|Pantalla.java:J",
  "com.ies.poo.identidad|Dni.java:J",
  "com.ies.poo.practica|Bicicleta.java:J",
  "com.ies.poo.tienda|Catalogo.java:J|Producto.java:J"
 ]
};
