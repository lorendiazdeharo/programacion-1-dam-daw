/* ===========================================================
   Unidad 4 · Estados de las colecciones, jerarquía y tablas
   =========================================================== */

/* ---------- Estados de una colección ---------------------------------
   kind: array | list | set | map
   marcas por elemento: nuevo, borra, cambia, dup, rech
   ------------------------------------------------------------------- */
window.COL = {

 "array": {
   kind:"array", type:"String[]", name:"palabras",
   label:"String[] palabras = {\"Hola\", \"Kaixo\", \"Hello\"};",
   note:"Tres huecos y ni uno más. El tamaño se fijó al crearlo y ya no cambia: <code>palabras[3]</code> lanzaría <code>ArrayIndexOutOfBoundsException</code>.",
   items:[{v:"\"Hola\""},{v:"\"Kaixo\""},{v:"\"Hello\""},{v:"—", vacio:true}]
 },

 "lista0": {
   kind:"list", type:"ArrayList<String>", name:"t",
   label:"new ArrayList<String>()",
   note:"Recién creada: <code>size()</code> vale 0 y <code>isEmpty()</code> devuelve <code>true</code>. No hay que decir cuántos elementos va a tener.",
   items:[]
 },

 "lista1": {
   kind:"list", type:"ArrayList<String>", name:"t",
   label:"t.add(\"hola\"); t.add(\"Agur\");",
   note:"<code>add</code> con un solo parámetro siempre añade <b>al final</b>. La lista ha crecido sola.",
   items:[{v:"\"hola\""},{v:"\"Agur\"", nuevo:true}]
 },

 "lista2": {
   kind:"list", type:"ArrayList<String>", name:"t",
   label:"t.add(1, \"Adios\");",
   note:"Con dos parámetros, <code>add</code> <b>inserta</b> en esa posición y <b>desplaza</b> el resto. «Agur» estaba en la 1 y ahora está en la 2.",
   items:[{v:"\"hola\""},{v:"\"Adios\"", nuevo:true},{v:"\"Agur\""}]
 },

 "lista3": {
   kind:"list", type:"ArrayList<String>", name:"t",
   label:"t.remove(0);",
   note:"Al borrar la posición 0, todo lo demás <b>se recoloca</b>: los índices cambian. Es el motivo por el que borrar dentro de un <code>for</code> da tantos problemas.",
   items:[{v:"\"Adios\""},{v:"\"Agur\""}]
 },

 "lista4": {
   kind:"list", type:"ArrayList<String>", name:"t",
   label:"t.set(1, \"kaixo\");",
   note:"<code>set</code> <b>sustituye</b>, no inserta: la lista sigue teniendo dos elementos.",
   items:[{v:"\"Adios\""},{v:"\"kaixo\"", cambia:true}]
 },

 "lista5": {
   kind:"list", type:"ArrayList<String>", name:"t",
   label:"t.set(t.indexOf(\"kaixo\"), \"Agur\");",
   note:"<code>indexOf</code> devuelve 1, así que el <code>set</code> cae sobre la segunda posición. El contenido final es <b>Adios</b> y <b>Agur</b>.",
   items:[{v:"\"Adios\""},{v:"\"Agur\"", cambia:true}]
 },

 "stock1": {
   kind:"list", type:"List<String>", name:"stock",
   label:"El inventario tras las cuatro altas",
   note:"Fíjate en el segundo martillo: <b>las listas admiten duplicados</b>. <code>indexOf</code> devuelve el primero (0) y <code>lastIndexOf</code> el último (3).",
   items:[{v:"\"Martillo\""},{v:"\"Destornillador\""},{v:"\"Alicates\""},{v:"\"Martillo\"", dup:true}]
 },

 "stock2": {
   kind:"list", type:"List<String>", name:"stock",
   label:"Tras set(1,…), add(2,…), remove(\"Alicates\") y remove(0)",
   note:"Cuatro operaciones seguidas y los índices han bailado en cada una. Por eso conviene hacer los borrados <b>de atrás hacia delante</b> o con un iterador.",
   items:[{v:"\"Llave inglesa\""},{v:"\"Destornillador de estrella\""},{v:"\"Martillo\""}]
 },

 "notas1": {
   kind:"list", type:"List<Double>", name:"notas",
   label:"Las cinco notas",
   note:"Una lista de <code>Double</code>, no de <code>double</code>: las colecciones solo guardan objetos. El 7.5 que escribes lo envuelve el compilador.",
   items:[{v:"7.5"},{v:"4.0", susp:true},{v:"9.25"},{v:"3.5", susp:true},{v:"6.0"}]
 },

 "notas2": {
   kind:"list", type:"List<Double>", name:"notas",
   label:"Tras it.remove() sobre los suspensos",
   note:"El iterador ha sacado los dos suspensos y ha mantenido su propia cuenta al día. Los índices se han recolocado sin que nos enteremos.",
   items:[{v:"7.5"},{v:"9.25"},{v:"6.0"}]
 },

 "set1": {
   kind:"set", type:"Set<String>", name:"invitados",
   label:"invitados.add(\"Ana\") por cuarta vez",
   note:"El cuarto <code>add</code> devuelve <code>false</code> y <b>no añade nada</b>: Ana ya estaba. Un conjunto no tiene posiciones, así que no hay <code>get(int)</code> ni <code>indexOf</code>.",
   items:[{v:"\"Marta\""},{v:"\"Ana\""},{v:"\"Luis\""},{v:"\"Ana\"", rech:true}]
 },

 "set2": {
   kind:"set", type:"Set<String>", name:"ordenados",
   label:"Las tres implementaciones, con los mismos datos",
   note:"<b>HashSet</b> no promete ningún orden · <b>LinkedHashSet</b> respeta el orden de llegada · <b>TreeSet</b> los mantiene ordenados.",
   items:[{v:"\"Ana\""},{v:"\"Luis\""},{v:"\"Marta\""}]
 },

 "map1": {
   kind:"map", type:"HashMap<String,Integer>", name:"map",
   label:"Tres put",
   note:"Cada entrada es una pareja (clave, valor). A la clave se llega directamente, sin recorrer nada: por eso un mapa es tan rápido buscando.",
   entries:[{k:"\"Apple\"", v:"3"},{k:"\"Banana\"", v:"5"},{k:"\"Orange\"", v:"2"}]
 },

 "map2": {
   kind:"map", type:"HashMap<String,Integer>", name:"map",
   label:"map.remove(\"Banana\")",
   note:"Se elimina indicando la <b>clave</b>, nunca una posición: en un mapa no hay posiciones.",
   entries:[{k:"\"Apple\"", v:"3"},{k:"\"Orange\"", v:"2"}]
 },

 "censo1": {
   kind:"map", type:"Map<String,String>", name:"censo",
   label:"censo.put(\"12345678Z\", \"Ana Ruiz Pérez\")",
   note:"Ese DNI <b>ya existía</b>. El <code>put</code> no ha añadido una cuarta entrada: ha machacado el valor anterior. Las claves son únicas.",
   entries:[{k:"\"12345678Z\"", v:"\"Ana Ruiz Pérez\"", cambia:true},
            {k:"\"87654321X\"", v:"\"Luis Gil\""},
            {k:"\"11223344B\"", v:"\"Marta Soler\""}]
 },

 "contador": {
   kind:"map", type:"Map<String,Integer>", name:"veces",
   label:"Contando las palabras de «rojo verde azul rojo azul rojo»",
   note:"El patrón <code>put(x, getOrDefault(x, 0) + 1)</code> es el que vas a escribir más veces en tu vida con mapas.",
   entries:[{k:"\"rojo\"", v:"3"},{k:"\"verde\"", v:"1"},{k:"\"azul\"", v:"2"}]
 }
};

/* ---------- La jerarquía del Java Collection Framework ---------- */
window.JER = {

 "jcf": {
   title:"Java Collection Framework",
   note:"<b>Collection</b> es la interfaz raíz: define los métodos que tendrán todas las colecciones derivadas. <b>Map no hereda de Collection</b>: guarda parejas, no elementos sueltos, así que vive en una rama aparte. En azul las interfaces, que solo dicen qué métodos habrá; debajo de cada una, las clases que de verdad se pueden instanciar con <code>new</code>.",
   ramas:[
     { raiz:{n:"Collection", k:"i", d:"la raíz: size, isEmpty, contains, add, remove, iterator, clear"},
       hijos:[
         {n:"List", k:"i", d:"admite duplicados y acceso por posición",
          impl:[{n:"ArrayList", d:"array redimensionado · rápido accediendo"},
                {n:"LinkedList", d:"nodos doblemente enlazados · rápido borrando"}]},
         {n:"Set", k:"i", d:"sin duplicados, sin posiciones",
          impl:[{n:"HashSet", d:"sin orden garantizado · el más rápido"},
                {n:"LinkedHashSet", d:"mantiene el orden de inserción"},
                {n:"TreeSet", d:"mantiene los elementos ordenados"}]},
         {n:"Queue / Deque", k:"i", d:"colas (FIFO) y pilas (LIFO)",
          impl:[{n:"LinkedList", d:"también implementa estas dos interfaces"}]}
       ]},
     { raiz:{n:"Map", k:"i", d:"parejas clave-valor, claves únicas"},
       hijos:[
         {n:"Métodos", k:"i", d:"get, put, remove, keySet, values, entrySet · implementaciones:",
          impl:[{n:"HashMap", d:"sin orden · el que usaremos"},
                {n:"LinkedHashMap", d:"mantiene el orden de inserción"},
                {n:"TreeMap", d:"mantiene las claves ordenadas"},
                {n:"Hashtable", d:"la versión antigua y sincronizada"}]}
       ]}
   ]
 },

 "enlazada": {
   title:"ArrayList frente a LinkedList",
   note:"Un <b>ArrayList</b> guarda los elementos en un array que se redimensiona solo: llegar al elemento 500 es inmediato, pero borrar el primero obliga a mover todos los demás. Una <b>LinkedList</b> encadena nodos: borrar es «puentear» dos enlaces, pero llegar al elemento 500 obliga a recorrer 500 nodos.",
   ramas:[
     { raiz:{n:"ArrayList", k:"c", d:"un array por dentro"},
       hijos:[{n:"Acceso por posición", k:"ok", d:"inmediato: salta directo al hueco",
               impl:[{n:"Borrado en medio", d:"lento: hay que recolocar todo lo que viene detrás"}]}]},
     { raiz:{n:"LinkedList", k:"c", d:"nodos enlazados por dentro"},
       hijos:[{n:"Acceso por posición", k:"bad", d:"lento: hay que recorrer la cadena nodo a nodo",
               impl:[{n:"Borrado en medio", d:"inmediato: se cambian dos enlaces y listo"}]}]}
   ]
 },

 "excepciones": {
   title:"La jerarquía de las excepciones",
   note:"Todas las excepciones descienden de <b>Throwable</b>. Las que heredan de <code>RuntimeException</code> son <i>unchecked</i>: el compilador no te obliga a capturarlas. Las demás son <i>checked</i> y hay que gestionarlas con <code>try-catch</code> o declararlas con <code>throws</code>, como le pasa a <code>ParseException</code>.",
   ramas:[
     { raiz:{n:"Throwable", k:"c", d:"la raíz de todo lo que se puede lanzar"},
       hijos:[
         {n:"Error", k:"c", d:"fallos graves de la JVM: no se capturan",
          impl:[{n:"OutOfMemoryError", d:"se acabó la memoria"},
                {n:"StackOverflowError", d:"recursión sin fin"}]},
         {n:"Exception", k:"c", d:"lo que sí tiene sentido capturar",
          impl:[{n:"IOException", d:"checked · ficheros y red"},
                {n:"ParseException", d:"checked · la lanza SimpleDateFormat.parse"},
                {n:"RuntimeException", d:"unchecked · las que no obligan a nada"}]},
         {n:"RuntimeException", k:"c", d:"las clásicas de ejecución",
          impl:[{n:"ArithmeticException", d:"división entre cero"},
                {n:"NullPointerException", d:"usar el punto sobre un null"},
                {n:"IndexOutOfBoundsException", d:"posición fuera de la lista o el array"},
                {n:"NumberFormatException", d:"parseInt de algo que no es un número"},
                {n:"ConcurrentModificationException", d:"tocar la colección mientras se recorre"}]}
       ]}
   ]
 }
};

/* ---------- Tablas de consulta ---------- */
window.TABLAS = {

 "collection": {
   label:"Interfaz Collection",
   hint:"Las operaciones comunes a <b>todas</b> las colecciones. <code>E</code> representa cualquier clase: al usarla se sustituye por una concreta.",
   cols:["Método","Qué hace"],
   rows:[["int size()","Devuelve el número de elementos de la colección."],
         ["boolean isEmpty()","Devuelve true si la colección está vacía."],
         ["boolean contains(Object o)","Devuelve true si la colección tiene el elemento pasado como parámetro."],
         ["boolean add(E elemento)","Añade elementos a la colección. Devuelve true si se añade correctamente."],
         ["boolean remove(Object o)","Elimina elementos de la colección. Devuelve true si se borra correctamente."],
         ["Iterator iterator()","Crea un iterador para recorrer los elementos de la colección."],
         ["Object[] toArray()","Pasa la colección a un array de objetos tipo Object."],
         ["void clear()","Vacía la colección."]]
 },

 "list": {
   label:"Interfaz List",
   hint:"Lo de Collection <b>más</b> todo lo que permite el acceso por posición. Como en los arrays, el primer elemento es el <b>0</b>.",
   cols:["Método","Qué hace"],
   rows:[["E get(int index)","Obtiene un elemento partiendo de su posición."],
         ["E set(int index, E element)","Cambia el elemento almacenado en una posición por otro."],
         ["void add(int index, E element)","Inserta un elemento en una posición concreta, desplazando los siguientes."],
         ["E remove(int index)","Elimina un elemento indicando su posición en la lista."],
         ["boolean add(E element)","Añade un elemento al final de la lista."],
         ["void clear()","Elimina todos los elementos de la lista."],
         ["int size()","Devuelve el número de elementos de la lista."],
         ["String toString()","Devuelve los elementos formateados como los arrays: [\"hola\", \"kaixo\", \"agur\"]"],
         ["Object[] toArray()","Devuelve un array con los elementos de la lista en el mismo orden."]]
 },

 "busqueda": {
   label:"Búsqueda en listas",
   hint:"Estos métodos necesitan <b>encontrar</b> un elemento. Funcionan sin más con los tipos básicos y con <code>String</code>; con tus propias clases harán falta <code>equals</code> y <code>hashCode</code>, que verás en la unidad siguiente.",
   cols:["Método","Qué hace"],
   rows:[["E remove(Object o)","Elimina de la lista el elemento indicado."],
         ["int indexOf(Object o)","Primera aparición (índice) de un elemento. Si no está, devuelve -1."],
         ["boolean contains(Object o)","true si el objeto indicado está en la lista, false en caso contrario."],
         ["int lastIndexOf(Object o)","Última aparición (índice) de un elemento. Si no está, devuelve -1."]]
 },

 "map": {
   label:"Métodos de HashMap",
   hint:"En un mapa no hay posiciones: <b>todo se hace a través de la clave</b>.",
   cols:["Método","Qué hace"],
   rows:[["get(clave)","Obtiene el valor correspondiente a una clave. Devuelve null si no existe esa clave."],
         ["put(clave, valor)","Añade un par (clave, valor). Si ya había un valor para esa clave, se machaca."],
         ["keySet()","Devuelve un conjunto (Set) con todas las claves."],
         ["values()","Devuelve una colección con todos los valores (pueden estar duplicados)."],
         ["entrySet()","Devuelve una colección con todos los pares (clave, valor)."],
         ["containsKey(clave)","true si el diccionario contiene la clave indicada."],
         ["getKey()","Devuelve la clave de una entrada concreta, no del mapa completo."],
         ["getValue()","Devuelve el contenido de una entrada concreta, no del mapa completo."],
         ["getOrDefault(clave, x)","Como get, pero devuelve x en lugar de null si la clave no existe."]]
 },

 "elegir": {
   label:"Qué colección elegir",
   hint:"Antes de escribir <code>new</code>, tres preguntas: ¿qué quiero guardar? ¿puede haber repetidos? ¿importa el orden?",
   cols:["Si necesitas…","Usa","Por qué"],
   rows:[["Orden, repetidos y acceso por posición","ArrayList","Es el caso más común: una secuencia de cosas."],
         ["Muchas inserciones y borrados por el medio","LinkedList","Borrar es cambiar dos enlaces, no recolocar un array."],
         ["Que no haya repetidos","HashSet","Rechaza el duplicado él solo, sin que compruebes nada."],
         ["Que no haya repetidos y estén ordenados","TreeSet","Mantiene el orden natural de los elementos."],
         ["Buscar por un identificador único","HashMap","DNI, matrícula, código de artículo: la clave."],
         ["Una cola: el primero que llega, el primero que sale","LinkedList (Queue)","offer, poll y peek."],
         ["Una pila: el último que llega, el primero que sale","LinkedList (Deque)","push, pop y peek."]]
 },

 "iteradores": {
   label:"Iterator frente a ListIterator",
   hint:"<b>ListIterator</b> es la interfaz hija de <b>Iterator</b>: quita sus inconvenientes, pero solo sirve para listas.",
   cols:["Comparación","Iterator","ListIterator"],
   rows:[["Dirección","Solo hacia delante.","Hacia delante y hacia atrás."],
         ["Añadir","No puede añadir elementos.","Puede añadir elementos con add()."],
         ["Modificar","No puede modificar elementos.","Puede modificarlos con set()."],
         ["Recorre","Map, List y Set.","Solo objetos de tipo List."],
         ["Índice","No tiene método para obtener el índice.","nextIndex() y previousIndex()."]]
 },

 "listiterator": {
   label:"Métodos de ListIterator",
   hint:"Los cinco primeros son los de <code>Iterator</code>; los demás son lo que añade <code>ListIterator</code>.",
   cols:["Método","Qué hace"],
   rows:[["hasNext()","Si devuelve true, se confirma que hay más elementos en la colección."],
         ["next()","Devuelve el siguiente elemento de la lista."],
         ["remove()","Elimina de la colección el último elemento devuelto por next()."],
         ["nextIndex()","Devuelve el índice del siguiente elemento de la lista."],
         ["hasPrevious()","Devuelve true si hay elementos en la dirección inversa."],
         ["previous()","Devuelve el elemento anterior en la colección."],
         ["previousIndex()","Devuelve el índice del elemento anterior."],
         ["set(E e)","Modifica el último elemento devuelto."],
         ["add(E e)","Agrega un elemento nuevo en la posición actual."]]
 },

 "envoltorios": {
   label:"Clases envoltorio",
   hint:"Los tipos primitivos <b>no caben</b> en una colección. Cada uno tiene su clase envoltorio.",
   cols:["Primitivo","Envoltorio","De objeto a primitivo","De texto a primitivo","De texto a objeto"],
   rows:[["int","Integer","intValue()","Integer.parseInt(s)","Integer.valueOf(s)"],
         ["double","Double","doubleValue()","Double.parseDouble(s)","Double.valueOf(s)"],
         ["boolean","Boolean","booleanValue()","Boolean.parseBoolean(s)","Boolean.valueOf(s)"],
         ["char","Character","charValue()","(no existe parseChar)","Character.valueOf(c)"],
         ["long","Long","longValue()","Long.parseLong(s)","Long.valueOf(s)"],
         ["float","Float","floatValue()","Float.parseFloat(s)","Float.valueOf(s)"]]
 },

 "fechas": {
   label:"Letras de SimpleDateFormat",
   hint:"El número de veces que se repite la letra cambia lo que se muestra. Mucho cuidado con <code>h</code> frente a <code>H</code>.",
   cols:["Letra","Qué representa","Ejemplo"],
   rows:[["y","Año","yyyy → 2018"],
         ["M","Mes","MM → 01 · MMMM → enero"],
         ["d","Día","dd → 24"],
         ["E","Día de la semana","EEEE → jueves"],
         ["h","Hora AM/PM (1-12)","hh → 04"],
         ["H","Hora (0-23)","HH → 16"],
         ["m","Minutos","mm → 34"],
         ["s","Segundos","ss → 25"],
         ["a","AM / PM","a → PM"],
         ["z","Zona horaria","zzz → CET"],
         ["'texto'","Texto literal, entre comillas simples","'de' → de"]]
 },

 "decimal": {
   label:"Máscaras de DecimalFormat",
   hint:"El formato es cosa de la <b>presentación</b>: por dentro el número sigue siendo un <code>double</code> con todos sus decimales.",
   cols:["Máscara","Qué hace","Ejemplo"],
   rows:[["#","Una cifra que puede faltar","####.## con 3.43242 → 3,43"],
         ["0","Una cifra que se rellena con ceros","0000.00 con 3.4 → 0003,40"],
         ["%","Multiplica por 100 y pone el símbolo","###.##% con 0.3444 → 34,44%"],
         [".","Separador decimal del idioma","en español, coma"],
         [",","Separador de miles del idioma","#,###.## → 1.234,57"],
         ["Redondeo","Mira la cifra siguiente a la última visible","#.## con 1.2356 → 1,24"],
         ["DecimalFormatSymbols","Cambia los símbolos uno a uno","setDecimalSeparator('.')"]]
 },

 "regex": {
   label:"Expresiones regulares",
   hint:"Se construyen juntando <b>qué símbolos</b> se admiten y <b>cuántas veces</b> se repiten.",
   cols:["Expresión","Qué significa"],
   rows:[["abc","Exactamente esos símbolos, en ese orden."],
         ["[xyz]","Uno cualquiera de los símbolos entre corchetes, solo uno."],
         ["[a-z]  [A-Z]  [0-9]","Un carácter del rango. Se distinguen mayúsculas y minúsculas."],
         ["[^abc]","Cualquier símbolo EXCEPTO los indicados."],
         ["a?","El símbolo aparece una vez o ninguna."],
         ["a*","El símbolo aparece ninguna, una o muchas veces."],
         ["a+","El símbolo aparece al menos una vez."],
         ["a{1,4}","Entre una y cuatro veces."],
         ["a{2,}","Dos veces como mínimo, sin máximo."],
         ["a{5}","Exactamente cinco veces."],
         [".","Cualquier carácter."],
         ["\\\\d  \\\\D","Un dígito · cualquier cosa menos un dígito."],
         ["\\\\s  \\\\S","Un espacio en blanco · cualquier cosa menos un espacio."],
         ["\\\\w","Un carácter de palabra. Equivale a [a-zA-Z_0-9]."],
         ["^  $","Principio y fin de línea o de entrada."],
         ["(…)","Grupo: permite repetir un conjunto y extraerlo con group(n)."],
         ["\\\\(  \\\\.  \\\\[","Escape: el símbolo literal, sin su significado especial."]]
 },

 "matcher": {
   label:"Métodos de Matcher",
   hint:"<code>Pattern.compile</code> prepara el patrón una vez; <code>matcher</code> lo enfrenta a una cadena concreta.",
   cols:["Método","Qué devuelve"],
   rows:[["m.matches()","true si TODA la cadena, de principio a fin, encaja con el patrón."],
         ["m.lookingAt()","true si el patrón se encuentra al principio de la cadena, aunque siga más texto."],
         ["m.find()","true si el patrón está en algún lugar de la cadena. Cada llamada salta a la siguiente coincidencia."],
         ["m.start()  m.end()","Posición inicial y final de la coincidencia encontrada."],
         ["m.group(n)","El texto del grupo n. El grupo 0 es la coincidencia entera; el primer paréntesis es el 1."],
         ["m.reset()","Vuelve a empezar desde la primera coincidencia."]]
 }
};
