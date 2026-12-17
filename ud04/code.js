/* ===========================================================
   Unidad 4 · Estructuras de datos dinámicas
   Código fuente del proyecto de IntelliJ IDEA
   Fuente: apuntes "Unidad 4 - Estructura de datos dinámicas" v1.0.4
   =========================================================== */

window.CODE = {

/* ================= EL PUNTO DE PARTIDA: EL ARRAY ================= */

"Estaticos": { name:"Estaticos.java", path:"com.ies.dinamicas", lang:"java", src:
`package com.ies.dinamicas;

import java.util.Arrays;

public class Estaticos {

    public static void main(String[] args) {

        // Un array nace con un tamaño y ese tamaño ya no cambia
        String[] palabras = {"Hola", "Kaixo", "Hello"};

        for (int i = 0; i < palabras.length; i++) {
            System.out.println("Elemento: " + palabras[i]);
        }

        System.out.println(Arrays.toString(palabras));

        // ¿Y si ahora necesito una cuarta palabra?
        // palabras[3] = "Bonjour";   // ArrayIndexOutOfBoundsException
        // No hay sitio. Habría que crear otro array más grande
        // y copiar a mano los tres elementos anteriores.
    }
}`},

/* ================= LISTAS ================= */

"Listas@0": { name:"Listas.java", path:"com.ies.dinamicas.listas", lang:"java", src:
`package com.ies.dinamicas.listas;

import java.util.ArrayList;

public class Listas {

    public static void main(String[] args) {

        // Crea un ArrayList de cadenas de caracteres
        ArrayList<String> t = new ArrayList<String>();

        t.add("hola");          // Añade "hola" al final de la lista
        t.add("Agur");          // Añade "Agur" al final de la lista
        t.add(1, "Adios");      // Añade "Adios" en la posición 1 (la segunda)
        t.remove(0);            // Elimina el primer elemento de la lista
        t.set(1, "kaixo");      // Modifica el valor del elemento 1

        // Muestra los elementos de la lista
        for (int i = 0; i < t.size(); i++) {
            System.out.println("Elemento:" + t.get(i));
        }

        // Busca "kaixo" y lo sustituye por "Agur"
        t.set(t.indexOf("kaixo"), "Agur");

        // El toString de la lista imprime los elementos como un array
        System.out.println(t);
    }
}`},

"Listas@1": { name:"Listas.java", path:"com.ies.dinamicas.listas", lang:"java", src:
`package com.ies.dinamicas.listas;

import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;

public class Listas {

    public static void main(String[] args) {

        // Las tres formas de declarar la misma lista

        // 1. Clásica: la clase a los dos lados
        ArrayList<String> a = new ArrayList<String>();

        // 2. Con el operador diamante <>: el compilador deduce el tipo
        ArrayList<String> b = new ArrayList<>();

        // 3. La recomendada: declarar por la interfaz, instanciar por la clase
        List<String> c = new ArrayList<>();

        // Así, cambiar de implementación es cambiar una sola palabra
        List<String> d = new LinkedList<>();

        c.add("Hola");
        d.add("Hola");

        // El código que viene detrás es idéntico para las dos
        System.out.println(c.size() + " · " + d.size());
    }
}`},

"Inventario": { name:"Inventario.java", path:"com.ies.dinamicas.listas", lang:"java", src:
`package com.ies.dinamicas.listas;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Gestión del inventario de una ferretería.
 * Un recorrido completo por los métodos de List.
 */
public class Inventario {

    public static void main(String[] args) {

        List<String> stock = new ArrayList<>();

        // --- ALTA ---
        stock.add("Martillo");
        stock.add("Destornillador");
        stock.add("Alicates");
        stock.add("Martillo");              // los duplicados se admiten
        System.out.println("Stock inicial: " + stock);

        // --- CONSULTA ---
        System.out.println("¿Está vacío?      " + stock.isEmpty());
        System.out.println("Número de piezas: " + stock.size());
        System.out.println("¿Hay alicates?    " + stock.contains("Alicates"));
        System.out.println("Primer martillo:  " + stock.indexOf("Martillo"));
        System.out.println("Último martillo:  " + stock.lastIndexOf("Martillo"));
        System.out.println("Pieza nº 2:       " + stock.get(1));

        // --- MODIFICACIÓN ---
        stock.set(1, "Destornillador de estrella");
        stock.add(2, "Llave inglesa");      // inserta y desplaza el resto

        // --- BAJA ---
        stock.remove("Alicates");           // por contenido
        stock.remove(0);                    // por posición

        // --- ORDENACIÓN (algoritmo estático de Collections) ---
        Collections.sort(stock);
        System.out.println("Stock final:   " + stock);
        System.out.println("El primero:    " + Collections.min(stock));
        System.out.println("El último:     " + Collections.max(stock));
    }
}`},

"Notas": { name:"Notas.java", path:"com.ies.dinamicas.listas", lang:"java", src:
`package com.ies.dinamicas.listas;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

/**
 * Gestor de notas: inserción en medio y borrado seguro
 * de los suspensos mientras se recorre la lista.
 */
public class Notas {

    public static void main(String[] args) {

        List<Double> notas = new ArrayList<>();
        notas.add(7.5);
        notas.add(4.0);
        notas.add(9.25);
        notas.add(3.5);
        notas.add(6.0);

        System.out.println("Todas:      " + notas);

        double suma = 0;
        for (double n : notas) {
            suma += n;
        }
        System.out.printf("Media:      %.2f%n", suma / notas.size());

        // Borrado seguro: SIEMPRE con el remove del iterador
        Iterator<Double> it = notas.iterator();
        while (it.hasNext()) {
            if (it.next() < 5) {
                it.remove();
            }
        }

        System.out.println("Aprobados:  " + notas);
    }
}`},

"NotasMal": { name:"NotasMal.java", path:"com.ies.dinamicas.listas", lang:"java", src:
`package com.ies.dinamicas.listas;

import java.util.ArrayList;
import java.util.List;

/**
 * La misma idea, mal resuelta. Compila sin un solo aviso
 * y revienta en ejecución.
 */
public class NotasMal {

    public static void main(String[] args) {

        List<Double> notas = new ArrayList<>();
        notas.add(7.5);
        notas.add(4.0);
        notas.add(9.25);
        notas.add(3.5);

        // ✗ Modificar la colección dentro de un for-each
        for (double n : notas) {
            if (n < 5) {
                notas.remove(n);          // ConcurrentModificationException
            }
        }

        System.out.println(notas);
    }
}`},

/* ================= CONJUNTOS ================= */

"Fiesta": { name:"Fiesta.java", path:"com.ies.dinamicas.conjuntos", lang:"java", src:
`package com.ies.dinamicas.conjuntos;

import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.Set;
import java.util.TreeSet;

/**
 * Lista de invitados a una fiesta: cada persona, una sola vez.
 */
public class Fiesta {

    public static void main(String[] args) {

        Set<String> invitados = new HashSet<>();

        System.out.println(invitados.add("Ana"));     // true: se añade
        System.out.println(invitados.add("Luis"));    // true
        System.out.println(invitados.add("Marta"));   // true
        System.out.println(invitados.add("Ana"));     // false: ya estaba

        System.out.println("Invitados: " + invitados.size());
        System.out.println(invitados);                // sin orden garantizado

        // Si el orden importa, hay otras implementaciones
        Set<String> porLlegada = new LinkedHashSet<>(invitados);
        Set<String> alfabetico = new TreeSet<>(invitados);

        System.out.println("Orden de inserción: " + porLlegada);
        System.out.println("Orden alfabético:   " + alfabetico);

        // Truco clásico: quitar los duplicados de una lista
        // List<String> sinRepes = new ArrayList<>(new HashSet<>(conRepes));
    }
}`},

/* ================= MAPAS ================= */

"Mapas@0": { name:"Mapas.java", path:"com.ies.dinamicas.mapas", lang:"java", src:
`package com.ies.dinamicas.mapas;

import java.util.HashMap;

public class Mapas {

    public static void main(String[] args) {

        HashMap<String, Integer> map = new HashMap<>();

        // Adding elements
        map.put("Apple", 3);
        map.put("Banana", 5);
        map.put("Orange", 2);

        // Retrieving an element
        int count = map.get("Apple");
        System.out.println("Count of Apples: " + count);

        // Removing an element
        map.remove("Banana");

        // Checking if a key exists
        boolean hasOrange = map.containsKey("Orange");
        System.out.println("Contains Orange: " + hasOrange);
    }
}`},

"Mapas@1": { name:"Mapas.java", path:"com.ies.dinamicas.mapas", lang:"java", src:
`package com.ies.dinamicas.mapas;

import java.util.HashMap;
import java.util.Map;

public class Mapas {

    public static void main(String[] args) {

        Map<String, Integer> map = new HashMap<>();
        map.put("Dog", 1);
        map.put("Cat", 2);
        map.put("Bird", 3);

        // 1. Recorrer las parejas completas: lo habitual
        for (Map.Entry<String, Integer> entry : map.entrySet()) {
            System.out.println("Key: " + entry.getKey()
                             + ", Value: " + entry.getValue());
        }

        // 2. Recorrer solo las claves
        for (String clave : map.keySet()) {
            System.out.println(clave + " -> " + map.get(clave));
        }

        // 3. Recorrer solo los valores
        for (int valor : map.values()) {
            System.out.println("Valor: " + valor);
        }
    }
}`},

"Censo": { name:"Censo.java", path:"com.ies.dinamicas.mapas", lang:"java", src:
`package com.ies.dinamicas.mapas;

import java.util.HashMap;
import java.util.Map;

/**
 * Censo de población: el DNI es la clave, el nombre el valor.
 * Un mapa es la estructura natural cuando los datos tienen
 * un identificador único.
 */
public class Censo {

    public static void main(String[] args) {

        Map<String, String> censo = new HashMap<>();

        censo.put("12345678Z", "Ana Ruiz");
        censo.put("87654321X", "Luis Gil");
        censo.put("11223344B", "Marta Soler");

        // La clave es única: este put NO añade, machaca
        censo.put("12345678Z", "Ana Ruiz Pérez");

        System.out.println("Personas censadas: " + censo.size());
        System.out.println("12345678Z -> " + censo.get("12345678Z"));

        // get devuelve null si la clave no existe: cuidado al usarlo
        System.out.println("00000000A -> " + censo.get("00000000A"));

        // La forma segura de preguntar
        if (censo.containsKey("87654321X")) {
            System.out.println("87654321X está censado");
        }

        // getOrDefault evita el null sin escribir un if
        System.out.println(censo.getOrDefault("00000000A", "(no censado)"));

        censo.remove("11223344B");

        for (Map.Entry<String, String> e : censo.entrySet()) {
            System.out.println(e.getKey() + " · " + e.getValue());
        }
    }
}`},

"Contador": { name:"Contador.java", path:"com.ies.dinamicas.mapas", lang:"java", src:
`package com.ies.dinamicas.mapas;

import java.util.HashMap;
import java.util.Map;

/**
 * El uso más frecuente de un mapa: contar cosas.
 * Cuántas veces aparece cada palabra en un texto.
 */
public class Contador {

    public static void main(String[] args) {

        String texto = "rojo verde azul rojo azul rojo";
        Map<String, Integer> veces = new HashMap<>();

        for (String palabra : texto.split(" ")) {
            // Si no estaba, parte de 0; si estaba, suma 1
            veces.put(palabra, veces.getOrDefault(palabra, 0) + 1);
        }

        System.out.println(veces);

        for (Map.Entry<String, Integer> e : veces.entrySet()) {
            System.out.printf("%-6s %d%n", e.getKey(), e.getValue());
        }
    }
}`},

/* ================= CLASES ENVOLTORIO ================= */

"Envoltorios": { name:"Envoltorios.java", path:"com.ies.dinamicas.envoltorios", lang:"java", src:
`package com.ies.dinamicas.envoltorios;

import java.util.ArrayList;
import java.util.List;

public class Envoltorios {

    public static void main(String[] args) {

        // ✗ No compila: las colecciones no admiten tipos primitivos
        // List<int> numeros = new ArrayList<int>();

        // ✓ Hay que usar la clase envoltorio
        List<Integer> numeros = new ArrayList<>();

        // --- Unboxing: del objeto al tipo primitivo ---
        Integer x = 34;
        int a = x.intValue();

        Double y = 3.58;
        double b = y.doubleValue();

        // --- parseXxx: del texto al tipo primitivo (estático) ---
        int i = Integer.parseInt("123");
        double d = Double.parseDouble("34.89");

        // --- valueOf: del texto al objeto envoltorio (estático) ---
        Integer w = Integer.valueOf("123");
        Double z = Double.valueOf("34.89");

        // --- Autoboxing: desde Java 5 lo hace el compilador ---
        numeros.add(34);               // int  -> Integer, automático
        int num = numeros.get(0);      // Integer -> int,  automático

        System.out.println(a + " " + b + " " + i + " " + d
                         + " " + w + " " + z + " " + num);

        // Constantes y utilidades que trae cada envoltorio
        System.out.println("int va de " + Integer.MIN_VALUE
                         + " a " + Integer.MAX_VALUE);
        System.out.println("En binario: " + Integer.toBinaryString(10));
    }
}`},

"LeerEntero": { name:"LeerEntero.java", path:"com.ies.dinamicas.envoltorios", lang:"java", src:
`package com.ies.dinamicas.envoltorios;

import java.util.Scanner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Pide enteros por teclado hasta que lo que se escribe
 * cumple el patrón. Así nunca llega basura a parseInt.
 */
public class LeerEntero {

    public static void main(String[] args) {

        Scanner leerDatos = new Scanner(System.in);

        String dato = null;
        Matcher comparaFormato = null;

        // Genera la expresión regular para enteros de hasta 9 cifras
        Pattern formatoInt = Pattern.compile("-?[0-9]{1,9}");

        do {
            System.out.println("Introduce un entero: ");
            dato = leerDatos.next();
            comparaFormato = formatoInt.matcher(dato);
        } while (!comparaFormato.matches());

        // Ahora sí: convertir el texto a un int es seguro
        int numero = Integer.parseInt(dato);
        System.out.println(numero + " es un entero");
    }
}`},

/* ================= RECORRER UNA COLECCIÓN ================= */

"Recorridos": { name:"Recorridos.java", path:"com.ies.dinamicas.recorridos", lang:"java", src:
`package com.ies.dinamicas.recorridos;

import java.util.ArrayList;
import java.util.List;

public class Recorridos {

    public static void main(String[] args) {

        List<String> lista = new ArrayList<>();
        lista.add("Hola");
        lista.add("Kaixo");
        lista.add("Hello");

        // --- 1. Acceso posicional: solo sirve para listas ---
        for (int i = 0; i < lista.size(); i++) {
            System.out.println("Elemento: " + lista.get(i));
        }

        // --- 2. Bucle for-each: sirve para cualquier colección ---
        for (String texto : lista) {
            System.out.println("Elemento almacenado: " + texto);
        }

        // --- 3. El toString de la propia colección ---
        System.out.println(lista);
    }
}`},

"Iteradores": { name:"Iteradores.java", path:"com.ies.dinamicas.recorridos", lang:"java", src:
`package com.ies.dinamicas.recorridos;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class Iteradores {

    public static void main(String[] args) {

        List<String> t = new ArrayList<>();
        t.add("hola");
        t.add("borrar");
        t.add("adios");
        t.add("borrar");

        // Se pide el iterador a la propia colección
        Iterator<String> it = t.iterator();

        while (it.hasNext()) {          // ¿queda otro elemento?
            String s = it.next();       // recoge el siguiente
            if (s.equals("borrar")) {
                it.remove();            // lo saca de la colección
            }
        }
        System.out.println(t);

        // El mismo patrón con números
        List<Integer> lista = new ArrayList<>();
        for (int i = 0; i < 10; i++) {
            lista.add(i);
        }

        Iterator<Integer> it2 = lista.iterator();
        while (it2.hasNext()) {
            Integer n = it2.next();
            if (n % 2 == 0) {
                it2.remove();           // fuera los pares
            }
        }
        System.out.println(lista);
    }
}`},

"ListIteradores": { name:"ListIteradores.java", path:"com.ies.dinamicas.recorridos", lang:"java", src:
`package com.ies.dinamicas.recorridos;

import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;

public class ListIteradores {

    public static void main(String[] args) {

        List<String> lista = new ArrayList<>();
        lista.add("uno");
        lista.add("dos");
        lista.add("tres");

        ListIterator<String> it = lista.listIterator();

        // --- Hacia delante, modificando y añadiendo ---
        while (it.hasNext()) {
            int i = it.nextIndex();
            String s = it.next();
            if (s.equals("dos")) {
                it.set("DOS");          // Iterator no puede hacer esto
                it.add("dos y medio");  // Iterator tampoco puede hacer esto
            }
            System.out.println(i + ": " + s);
        }

        System.out.println(lista);

        // --- Y ahora de vuelta, hacia atrás ---
        while (it.hasPrevious()) {
            System.out.println(it.previousIndex() + " <- " + it.previous());
        }
    }
}`},

/* ================= ANEXO I · EXCEPCIONES ================= */

"Excepciones@0": { name:"Excepciones.java", path:"com.ies.dinamicas.anexos", lang:"java", src:
`package com.ies.dinamicas.anexos;

public class Excepciones {

    public static void main(String[] args) {

        int a = 10;
        int b = 0;

        System.out.println("ANTES DE HACER LA DIVISIÓN");

        System.out.println("Resultado: " + (a / b));   // ArithmeticException

        System.out.println("DESPUÉS DE HACER LA DIVISIÓN");
    }
}`},

"Excepciones@1": { name:"Excepciones.java", path:"com.ies.dinamicas.anexos", lang:"java", src:
`package com.ies.dinamicas.anexos;

public class Excepciones {

    public static void main(String[] args) {

        Integer a = 10;
        Integer b = 0;

        System.out.println("ANTES DE HACER LA DIVISIÓN");

        try {
            // Instrucciones cuando no hay una excepción
            System.out.println("Resultado: " + (a / b));

        } catch (ArithmeticException ex) {
            // Instrucciones cuando se produce la excepción
            System.out.println("Error aritmético: " + ex.getMessage());

        } catch (NullPointerException ex) {
            // Se pueden encadenar tantos catch como haga falta
            System.out.println("Alguno de los valores es null");

        } finally {
            // Se ejecuta siempre, haya excepción o no
            System.out.println("Fin del intento de división");
        }

        System.out.println("DESPUÉS DE HACER LA DIVISIÓN");
    }
}`},

/* ================= ANEXO II · FECHAS ================= */

"Fechas": { name:"Fechas.java", path:"com.ies.dinamicas.anexos", lang:"java", src:
`package com.ies.dinamicas.anexos;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;

public class Fechas {

    public static void main(String[] args) {

        // La fecha y la hora de este instante
        Date fechaActual = new Date();
        System.out.println(fechaActual);

        // Para una fecha concreta hay que pasar por Calendar:
        // los métodos de Date que lo hacían están obsoletos.
        // ¡Ojo! Los meses empiezan en 0: el 2 es marzo.
        Calendar fechaCalendar = Calendar.getInstance();
        fechaCalendar.set(2019, 2, 5);
        Date fecha = fechaCalendar.getTime();

        // --- Formatear: de Date a String ---
        SimpleDateFormat formato1 = new SimpleDateFormat("hh:mm:ss a");
        SimpleDateFormat formato2 =
                new SimpleDateFormat("dd 'de' MMMM 'de' yyyy. HH:mm:ss zzz");
        SimpleDateFormat formato3 = new SimpleDateFormat("EEEE MM dd yyyy");

        System.out.println("Formato 1: " + formato1.format(fechaActual));
        System.out.println("Formato 2: " + formato2.format(fechaActual));
        System.out.println("Formato 3: " + formato3.format(fechaActual));

        // --- Comparar: compareTo ---
        int comparacion = fecha.compareTo(fechaActual);
        if (comparacion > 0) {
            System.out.println("La fecha introducida es posterior");
        } else if (comparacion < 0) {
            System.out.println("La fecha introducida es anterior");
        } else {
            System.out.println("Ambas fechas son iguales");
        }

        // --- Convertir: de String a Date con parse ---
        SimpleDateFormat formatoFecha = new SimpleDateFormat("dd-MM-yyyy");
        try {
            Date fecha1 = formatoFecha.parse("20-08-2017");
            System.out.println("Fecha introducida: " + formatoFecha.format(fecha1));
        } catch (ParseException e) {
            System.out.println("El formato de la fecha es incorrecto");
        }
    }
}`},

/* ================= ANEXO III · FORMATO DECIMAL ================= */

"Decimales": { name:"Decimales.java", path:"com.ies.dinamicas.anexos", lang:"java", src:
`package com.ies.dinamicas.anexos;

import java.text.DecimalFormat;
import java.text.DecimalFormatSymbols;
import java.text.ParseException;
import java.util.Locale;

public class Decimales {

    public static void main(String[] args) throws ParseException {

        // # es una cifra que puede faltar; 0 es una cifra que se rellena
        DecimalFormat dosDecimales = new DecimalFormat("####.##");
        System.out.println(dosDecimales.format(3.43242383));     // 3,43

        DecimalFormat rellenado = new DecimalFormat("0000.00");
        System.out.println(rellenado.format(3.4));               // 0003,40

        // El % multiplica por 100 automáticamente
        DecimalFormat porcentaje = new DecimalFormat("###.##%");
        System.out.println(porcentaje.format(0.3444));           // 34,44%

        // Redondea: mira la cifra siguiente a la última visible
        DecimalFormat f = new DecimalFormat("#.##");
        System.out.println(f.format(1.2345));                    // 1,23
        System.out.println(f.format(1.2356));                    // 1,24

        // Cambiar los símbolos: punto decimal en vez de coma
        DecimalFormatSymbols simbolos = new DecimalFormatSymbols();
        simbolos.setDecimalSeparator('.');
        DecimalFormat conPunto = new DecimalFormat("####.####", simbolos);
        System.out.println(conPunto.format(3.43242383));         // 3.4324

        // O tomarlos prestados de otro idioma
        DecimalFormatSymbols ingles =
                DecimalFormatSymbols.getInstance(Locale.ENGLISH);
        DecimalFormat conIngles = new DecimalFormat("####.####", ingles);
        System.out.println(conIngles.format(3.43242383));

        // El camino de vuelta: de texto a número
        DecimalFormat lector = new DecimalFormat("####.####");
        double valor = lector.parse("1234,5678").doubleValue();
        System.out.println("Reconstruido: " + valor);
    }
}`},

/* ================= ANEXO IV · EXPRESIONES REGULARES ================= */

"Regex": { name:"Regex.java", path:"com.ies.dinamicas.anexos", lang:"java", src:
`package com.ies.dinamicas.anexos;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Regex {

    public static void main(String[] args) {

        // --- 1. ¿Es un número binario? ---
        Pattern p = Pattern.compile("[01]+");
        Matcher m = p.matcher("00001010");

        if (m.matches()) {
            System.out.println("Si, contiene el patrón");
        } else {
            System.out.println("No, no contiene el patrón");
        }

        // --- 2. Grupos: trocear un DNI o un NIE ---
        Pattern dni = Pattern.compile("([XY]?)([0-9]{1,9})([A-Za-z])");
        Matcher m2 = dni.matcher("X123456789Z Y00110011M 999999T");

        while (m2.find()) {
            System.out.println("Letra inicial (opcional):" + m2.group(1));
            System.out.println("Número:" + m2.group(2));
            System.out.println("Letra NIF:" + m2.group(3));
            System.out.println("Coincidencia entera: " + m2.group(0));
        }

        // --- 3. Patrones de uso diario ---
        System.out.println("correo:   " +
                "ana@ies.es".matches("[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,4}"));
        System.out.println("teléfono: " +
                "622334455".matches("[679][0-9]{8}"));
        System.out.println("hora:     " +
                "23:59".matches("([01]\\\\d|2[0-3]):[0-5]\\\\d"));
    }
}`}

};

/* nombre de fichero -> id por defecto, para abrir desde el árbol */
window.BYNAME = {
  "Estaticos.java": "Estaticos",
  "Listas.java": "Listas@1",
  "Inventario.java": "Inventario",
  "Notas.java": "Notas",
  "NotasMal.java": "NotasMal",
  "Fiesta.java": "Fiesta",
  "Mapas.java": "Mapas@1",
  "Censo.java": "Censo",
  "Contador.java": "Contador",
  "Envoltorios.java": "Envoltorios",
  "LeerEntero.java": "LeerEntero",
  "Recorridos.java": "Recorridos",
  "Iteradores.java": "Iteradores",
  "ListIteradores.java": "ListIteradores",
  "Excepciones.java": "Excepciones@1",
  "Fechas.java": "Fechas",
  "Decimales.java": "Decimales",
  "Regex.java": "Regex"
};

/* estados del árbol del proyecto, según lo que ya existe en cada paso */
window.TREES = {
 "0": [
  "com.ies.dinamicas|Estaticos.java:J"
 ],
 "1": [
  "com.ies.dinamicas|Estaticos.java:J",
  "com.ies.dinamicas.listas|Inventario.java:J|Listas.java:J|Notas.java:J|NotasMal.java:J"
 ],
 "2": [
  "com.ies.dinamicas|Estaticos.java:J",
  "com.ies.dinamicas.conjuntos|Fiesta.java:J",
  "com.ies.dinamicas.listas|Inventario.java:J|Listas.java:J|Notas.java:J|NotasMal.java:J"
 ],
 "3": [
  "com.ies.dinamicas|Estaticos.java:J",
  "com.ies.dinamicas.conjuntos|Fiesta.java:J",
  "com.ies.dinamicas.listas|Inventario.java:J|Listas.java:J|Notas.java:J|NotasMal.java:J",
  "com.ies.dinamicas.mapas|Censo.java:J|Contador.java:J|Mapas.java:J"
 ],
 "4": [
  "com.ies.dinamicas|Estaticos.java:J",
  "com.ies.dinamicas.conjuntos|Fiesta.java:J",
  "com.ies.dinamicas.envoltorios|Envoltorios.java:J|LeerEntero.java:J",
  "com.ies.dinamicas.listas|Inventario.java:J|Listas.java:J|Notas.java:J|NotasMal.java:J",
  "com.ies.dinamicas.mapas|Censo.java:J|Contador.java:J|Mapas.java:J"
 ],
 "5": [
  "com.ies.dinamicas|Estaticos.java:J",
  "com.ies.dinamicas.conjuntos|Fiesta.java:J",
  "com.ies.dinamicas.envoltorios|Envoltorios.java:J|LeerEntero.java:J",
  "com.ies.dinamicas.listas|Inventario.java:J|Listas.java:J|Notas.java:J|NotasMal.java:J",
  "com.ies.dinamicas.mapas|Censo.java:J|Contador.java:J|Mapas.java:J",
  "com.ies.dinamicas.recorridos|Iteradores.java:J|ListIteradores.java:J|Recorridos.java:J"
 ],
 "6": [
  "com.ies.dinamicas|Estaticos.java:J",
  "com.ies.dinamicas.anexos|Decimales.java:J|Excepciones.java:J|Fechas.java:J|Regex.java:J",
  "com.ies.dinamicas.conjuntos|Fiesta.java:J",
  "com.ies.dinamicas.envoltorios|Envoltorios.java:J|LeerEntero.java:J",
  "com.ies.dinamicas.listas|Inventario.java:J|Listas.java:J|Notas.java:J|NotasMal.java:J",
  "com.ies.dinamicas.mapas|Censo.java:J|Contador.java:J|Mapas.java:J",
  "com.ies.dinamicas.recorridos|Iteradores.java:J|ListIteradores.java:J|Recorridos.java:J"
 ]
};
