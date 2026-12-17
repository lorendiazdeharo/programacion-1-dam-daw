/* ===========================================================
   Unidad 4 · Estructuras de datos dinámicas — guion
   Cada paso: t=título, n=narración (voz), h=explicación,
   q=pregunta, file=id en CODE, lines=líneas a resaltar,
   view/panel, col, jer, tabla, log, tree
   =========================================================== */

window.UNIT = [

/* =========================================================
   1. POR QUÉ NO BASTAN LOS ARRAYS
   ========================================================= */
{ id:"c1", title:"1. Introducción", sections:[

  { id:"s11", title:"El problema de partida", steps:[

    { t:"Cuando las variables se quedan cortas", view:"teoria", tree:0,
      n:"Cuando el volumen de datos que maneja una aplicación es elevado, no basta con utilizar variables. Manejar los datos de un único pedido es sencillo: son varias variables. ¿Pero qué ocurre cuando hay que gestionar varios pedidos a la vez?",
      q:{q:"Un pedido tiene cliente, dirección, fecha y artículos. ¿Cuántas variables necesitas para cien pedidos?",
         a:"Cuatrocientas, si las declaras una a una. Y seguirías sin poder recorrerlas con un bucle. Ese es exactamente el problema que resuelven primero los arrays y después las colecciones."},
      h:`<p>Manejar los datos de un <b>único</b> pedido puede ser relativamente sencillo: un pedido se compone de una serie de datos y eso se traduce en varias variables. Pero, ¿qué ocurre cuando en una aplicación tenemos que gestionar <b>varios pedidos a la vez</b>?</p>
         <p>A veces los datos que maneja la aplicación son <b>datos compuestos</b>: datos formados a su vez por varios datos más simples. Un pedido está compuesto por el cliente que lo hace, la dirección de entrega, la fecha requerida y los artículos.</p>
         <p>Ya has trabajado con arrays, pero a veces los datos tienen estructuras aún más complejas y son necesarias soluciones adicionales.</p>
         <p class="note">En esta unidad aprenderás esas soluciones: la capacidad de manejar varios datos del mismo o de diferente tipo <b>de forma dinámica y flexible</b>. Hablaremos de varias estructuras, pero nos centraremos en las listas y en concreto en los <code>ArrayList</code>.</p>` },

    { t:"El techo del array", file:"Estaticos", lines:[9,10,18,19,20,21], view:"split", panel:"col", col:"array", tree:0,
      n:"Mira el array de la izquierda y su dibujo a la derecha. Tres huecos, y ni uno más. El tamaño se fijó al crearlo y ya no se puede cambiar: si ahora necesitas una cuarta palabra, no hay sitio.",
      h:`<p>Un array es una estructura <b>estática</b>: nace con un tamaño y ese tamaño ya no cambia en toda su vida.</p>
         <table class="tbl">
           <tr><th>Lo que quieres hacer</th><th>Lo que tienes que hacer con un array</th></tr>
           <tr><td>Añadir un elemento más</td><td>Crear otro array más grande y copiar a mano todo lo anterior.</td></tr>
           <tr><td>Borrar el del medio</td><td>Recorrerlo entero desplazando los que vienen detrás, y llevar tú la cuenta de cuántos quedan.</td></tr>
           <tr><td>Saber cuántos hay de verdad</td><td><code>length</code> dice cuántos huecos hay, no cuántos están ocupados.</td></tr>
         </table>
         <p class="warn">Y si te pasas de la raya, <code>ArrayIndexOutOfBoundsException</code> en tiempo de ejecución: el programa se para.</p>` },

    { t:"La librería de las estructuras dinámicas", view:"teoria", tree:0,
      n:"El manejo de las estructuras de datos dinámicas, creando y manipulando directamente sus elementos y las referencias a ellos, podría considerarse un trabajo de bajo nivel. Java incluye un conjunto de interfaces y clases genéricas, el Java Collection Framework, que ya trae ese trabajo hecho.",
      h:`<p>El manejo de las estructuras de datos dinámicas es una tarea muy importante en el desarrollo de software. Sin embargo, su manejo creando y manipulando directamente sus elementos y las referencias a ellos <b>podría considerarse un trabajo de bajo nivel</b>.</p>
         <p>Java incluye un conjunto de interfaces y clases genéricas conocido como <b>Java Collection Framework</b> (marco de trabajo de colecciones de Java), que contiene estructuras de datos, interfaces y algoritmos preempaquetados para manipular listas, pilas, colas, conjuntos y mapas clave-valor. Podríamos considerarlo como <b>la librería de las estructuras dinámicas</b>.</p>
         <p>Las colecciones permiten almacenar y manipular grupos de objetos que, a priori, están relacionados entre sí, y se puede trabajar con cualquier tipo de objeto.</p>
         <p class="note">Parecerá increíble el tiempo que se ahorra empleando colecciones y cómo se reduce la complejidad del software usándolas adecuadamente.</p>` }
  ]}
]},

/* =========================================================
   2. COLECCIONES
   ========================================================= */
{ id:"c2", title:"2. Colecciones", sections:[

  { id:"s21", title:"La jerarquía", steps:[

    { t:"Collection, la interfaz raíz", view:"jer", panel:"jer", jer:"jcf", tree:0,
      n:"Collection es la interfaz raíz en la jerarquía de colecciones: define los métodos básicos que permiten manejar todos los tipos de colecciones. De ella se derivan List, que puede contener elementos duplicados, y Set, que no. Map va aparte.",
      q:{q:"¿Por qué Map no cuelga de Collection si también es una colección?",
         a:"Porque Collection define métodos para elementos sueltos (add(E), remove(Object), iterator()) y un mapa no guarda elementos sueltos, sino parejas. Sus métodos son otros: put(k,v), get(k), keySet(). Encajarlo ahí habría sido forzarlo."},
      h:`<p><b>Collection</b> es la interfaz raíz en la jerarquía: define los métodos básicos que permitirán manejar todos los tipos de colecciones. A partir de ella se derivan otras estructuras:</p>
         <dl>
           <dt>List</dt><dd>Define una colección que <b>puede contener elementos duplicados</b>.</dd>
           <dt>Set</dt><dd>Define una colección que <b>no puede contener duplicados</b>.</dd>
           <dt>Map</dt><dd>Define una colección que <b>asocia claves con valores</b> y no puede contener claves duplicadas.</dd>
         </dl>
         <p>De estas, a su vez, se derivan otras, pero todas compartirán los métodos definidos en <code>Collection</code>.</p>
         <p class="note">Cada interfaz define <b>un modelo de colección</b> y las operaciones que se pueden llevar a cabo sobre los datos almacenados. Las clases (en verde en el diagrama) son las que de verdad se pueden instanciar con <code>new</code>.</p>` },

    { t:"Los métodos comunes a todas", view:"split", panel:"tabla", tabla:"collection", file:"Estaticos", lines:[12,13,14], tree:0,
      n:"Estas son las operaciones más importantes definidas por la interfaz Collection. Ten en cuenta que es una interfaz genérica, donde la letra E se utiliza para representar cualquier clase: al usarla se deberá sustituir por una clase concreta.",
      h:`<p>En <b>todos</b> los tipos de colecciones dispondrás de estos métodos comunes, más otros particulares según sus funcionalidades.</p>
         <p>Fíjate en un detalle de la tabla: <code>contains</code> y <code>remove</code> reciben un <code>Object</code>, no un <code>E</code>. Es herencia de las versiones de Java anteriores a los genéricos, y tiene una consecuencia práctica incómoda: si te equivocas de tipo al llamarlos, <b>el compilador no te avisa</b>, simplemente no encuentran nada.</p>
         <p class="note"><code>Collection</code> es una interfaz <b>genérica</b>: la <code>E</code> es un hueco que rellenas tú. <code>Collection&lt;String&gt;</code>, <code>Collection&lt;Integer&gt;</code>, <code>Collection&lt;Coche&gt;</code>… Gracias a eso el compilador sabe qué sale de la colección y no hay que convertir nada al sacarlo.</p>` },

    { t:"Elegir una colección", view:"split", panel:"tabla", tabla:"elegir", file:"Estaticos", lines:[10], tree:0,
      n:"Cuando vayamos a desarrollar una aplicación nueva es importante hacerse tres preguntas: qué información queremos guardar, si puede haber datos repetidos y si es importante que estén ordenados. Según las respuestas, habrá colecciones más eficientes que otras.",
      q:{q:"Quieres guardar los DNI de los asistentes a un curso y comprobar rápido si alguien está apuntado. ¿Lista o conjunto?",
         a:"Conjunto. No tiene sentido que un DNI aparezca dos veces, y contains sobre un HashSet es inmediato, mientras que sobre una lista obliga a recorrerla entera."},
      h:`<p>En esta unidad nos centraremos en trabajar con <code>ArrayList</code>, pero antes de escribir <code>new</code> conviene responder a tres preguntas:</p>
         <ol>
           <li>¿Qué información queremos guardar?</li>
           <li>¿Puede haber datos repetidos?</li>
           <li>¿Es importante que los datos estén ordenados?</li>
         </ol>
         <p>En función de las respuestas, existirán colecciones que, debido a su estructura y funcionamiento interno, <b>serán más eficientes que otras</b>, y deberemos tenerlo en cuenta.</p>
         <p class="warn">Elegir mal no da un error: da un programa que funciona y que, con muchos datos, va lento. Es el tipo de decisión que no se ve hasta que la aplicación crece.</p>` }
  ]}
]},

/* =========================================================
   3. LISTAS
   ========================================================= */
{ id:"c3", title:"3. Listas", sections:[

  { id:"s31", title:"Qué es una lista", steps:[

    { t:"Como un array, pero flexible", view:"teoria", tree:1,
      n:"Las listas son una estructura de datos que nos recuerda a los arrays pero que proporciona mayor flexibilidad, ya que podemos añadir y eliminar elementos sin preocuparnos por el tamaño. La lista crece según añadimos elementos y se reduce cuando los eliminamos, sin que nosotros tengamos que hacer nada.",
      h:`<p>Las listas son una de las estructuras de datos fundamentales que te vas a encontrar en programación. Sus características:</p>
         <ul>
           <li>Pueden almacenar <b>elementos duplicados</b>. Si no quieres duplicados, hay que verificar manualmente que el elemento no esté antes de insertarlo.</li>
           <li>Permiten <b>acceso posicional</b>: puedes acceder a un elemento indicando su posición.</li>
           <li>Es posible <b>buscar</b> elementos y obtener su posición.</li>
           <li>Es posible la <b>extracción de sublistas</b>: obtener una lista con solo una parte de los elementos.</li>
         </ul>
         <p>Dentro de las listas podemos encontrar <code>ArrayList</code> y <code>LinkedList</code>. Las dos son muy parecidas de manejar; su diferencia está en la estructura y el funcionamiento interno. Para la mayoría de las soluciones los <code>ArrayList</code> son suficientes, y por eso centramos la unidad en ellos.</p>
         <p class="note">Al igual que en los arrays, los elementos de una lista <b>empiezan a numerarse por 0</b>.</p>` },

    { t:"Tres formas de declarar la misma lista", file:"Listas@1", lines:[11,12,13,14,15,16,17,18,19,20,21,22,23], view:"split", panel:"teoria", tree:1,
      n:"Hay tres formas de declarar una lista y conviene conocer las tres, porque te las vas a encontrar. La recomendada es la tercera: declarar la variable con el tipo de la interfaz e instanciarla con la clase.",
      q:{q:"¿Qué ganas escribiendo List<String> c = new ArrayList<>(); en lugar de ArrayList<String> c = …?",
         a:"Que el resto del programa solo depende de List. El día que descubras que necesitas una LinkedList, cambias esa única palabra y nada más se entera."},
      h:`<p>No olvides <b>importar</b> <code>java.util.ArrayList</code> o <code>java.util.LinkedList</code> según sea necesario. En IntelliJ, escribe el nombre de la clase y pulsa <b>Alt+Intro</b>: el <i>import</i> lo añade él.</p>
         <table class="tbl">
           <tr><th>Forma</th><th>Comentario</th></tr>
           <tr><td>ArrayList&lt;String&gt; a = new ArrayList&lt;String&gt;();</td><td>La clásica, la de los apuntes. Repite el tipo dos veces.</td></tr>
           <tr><td>ArrayList&lt;String&gt; b = new ArrayList&lt;&gt;();</td><td>Con el <b>operador diamante</b>, desde Java 7: el compilador deduce el tipo.</td></tr>
           <tr><td>List&lt;String&gt; c = new ArrayList&lt;&gt;();</td><td><b>La recomendada</b>: declarar por la interfaz, instanciar por la clase.</td></tr>
         </table>
         <p class="warn">Lo que <b>nunca</b> puedes escribir es <code>new ArrayList()</code> a secas, sin decir de qué. Hay que sustituir la <code>E</code> por una clase concreta; si no lo haces, el compilador avisa y todo lo que saques de la lista será <code>Object</code>.</p>` },

    { t:"Los métodos de List", view:"split", panel:"tabla", tabla:"list", file:"Listas@0", lines:[12,13,14,15,16], tree:1,
      n:"Las listas conservan los métodos de las colecciones, como add, clear o size, y los de la clase Object, como toString, y añaden otros para posibilitar el acceso por posición.",
      h:`<p>Para las listas existe la interfaz <code>java.util.List</code>, con dos implementaciones básicas: <code>java.util.ArrayList</code> y <code>java.util.LinkedList</code>.</p>
         <p>Fíjate en los dos pares de métodos que se repiten con distinta firma, porque es donde más se falla:</p>
         <div class="cols">
           <div class="box"><h4>add</h4><p><code>add(E e)</code> añade <b>al final</b>.</p><p><code>add(int i, E e)</code> <b>inserta</b> en esa posición y desplaza el resto.</p></div>
           <div class="box"><h4>remove</h4><p><code>remove(int i)</code> borra <b>la posición</b> i.</p><p><code>remove(Object o)</code> borra <b>el elemento</b> o.</p></div>
         </div>
         <p class="warn">Trampa clásica con <code>List&lt;Integer&gt;</code>: <code>lista.remove(2)</code> borra <b>la posición</b> 2, mientras que <code>lista.remove(Integer.valueOf(2))</code> borra <b>el número</b> 2. Son dos métodos distintos y el compilador elige el del <code>int</code>.</p>` }
  ]},

  { id:"s32", title:"El ejemplo de los apuntes, paso a paso", steps:[

    { t:"Una lista recién creada", file:"Listas@0", lines:[9,10], view:"split", panel:"col", col:"lista0", tree:1,
      n:"Vamos a ejecutar mentalmente el ejemplo de los apuntes, línea a línea, mirando el panel de la derecha. De momento la lista acaba de nacer: está vacía y no hemos tenido que decir cuántos elementos va a tener.",
      h:`<p>El panel de la derecha dibuja la lista tal como está en este punto del programa. Ve pasando los pasos y míralo cambiar.</p>
         <p>Compara con el array del principio: allí había que decidir el tamaño en la línea de la declaración. Aquí no se decide nada. <code>size()</code> vale 0, <code>isEmpty()</code> devuelve <code>true</code> y la lista crecerá sola según le vayamos echando cosas.</p>` },

    { t:"add: añadir al final", file:"Listas@0", lines:[12,13], view:"split", panel:"col", col:"lista1", tree:1,
      n:"Dos add con un solo parámetro. Cada uno coloca su elemento al final de la lista, en el primer hueco libre, y la lista crece sola.",
      h:`<p><code>t.add("hola")</code> y <code>t.add("Agur")</code>. El <code>add</code> de un solo parámetro <b>siempre añade al final</b>: la lista pasa a tener dos elementos, en las posiciones 0 y 1.</p>
         <p>Observa que devuelve un <code>boolean</code>. En una lista siempre vale <code>true</code>, porque un elemento siempre se puede añadir; en un conjunto, como verás en el capítulo 4, ese valor sí dice algo.</p>` },

    { t:"add con posición: insertar", file:"Listas@0", lines:[14], view:"split", panel:"col", col:"lista2", tree:1,
      n:"Ahora un add con dos parámetros: añade Adios en la posición uno, que es la segunda. Fíjate en el panel: no ha sustituido a Agur, lo ha empujado a la posición dos.",
      q:{q:"Antes de esta línea, ¿en qué posición estaba «Agur»? ¿Y después?",
         a:"Estaba en la 1 y ahora está en la 2. Insertar desplaza hacia la derecha todo lo que venía detrás, así que todos los índices posteriores cambian."},
      h:`<p><code>t.add(1, "Adios")</code> <b>inserta</b> en la posición 1 y desplaza el resto.</p>
         <p class="warn">Esta es la diferencia que más confusión genera: <code>add(1, x)</code> <b>inserta</b> y la lista crece; <code>set(1, x)</code> <b>sustituye</b> y la lista mantiene su tamaño. Un error aquí no da excepción: da datos mal.</p>
         <p>La posición tiene que estar entre 0 y <code>size()</code> (inclusive, para poder añadir al final). Fuera de ahí, <code>IndexOutOfBoundsException</code>.</p>` },

    { t:"remove: borrar y recolocar", file:"Listas@0", lines:[15], view:"split", panel:"col", col:"lista3", tree:1,
      n:"Eliminamos el primer elemento de la lista. Y aquí está la clave de media unidad: al borrar la posición cero, todo lo demás se recoloca. Los índices de los elementos que quedan han cambiado.",
      h:`<p><code>t.remove(0)</code> saca «hola» y <b>recoloca</b> todo lo demás: «Adios» pasa a la 0 y «Agur» a la 1.</p>
         <p class="note">Esta recolocación automática es justo lo que un array no hace por ti, y es la razón de ser de las listas. Pero también es la causa del error más típico de la unidad: borrar dentro de un bucle <code>for</code> con índice y saltarte elementos sin darte cuenta. Lo verás en el capítulo 6.</p>` },

    { t:"set: sustituir sin crecer", file:"Listas@0", lines:[16], view:"split", panel:"col", col:"lista4", tree:1,
      n:"Modifica el valor del elemento uno. Es un set, así que sustituye: la lista sigue teniendo dos elementos.",
      h:`<p><code>t.set(1, "kaixo")</code> cambia el contenido de la posición 1. La lista <b>no crece</b>: donde había «Agur» ahora hay «kaixo».</p>
         <p>Devuelve el elemento que había antes, por si te interesa. Es un detalle que casi nadie usa, pero está ahí:</p>
         <pre class="mini">String anterior = t.set(1, "kaixo");   // anterior vale "Agur"</pre>` },

    { t:"indexOf y el resultado final", file:"Listas@0", lines:[18,19,20,21,23,24,26,27], view:"split", panel:"col", col:"lista5", tree:1,
      n:"Por último, buscamos el elemento kaixo con indexOf y lo sustituimos por Agur. El contenido final de la lista será Adios y Agur.",
      q:{q:"¿Qué pasaría si «kaixo» no estuviera en la lista?",
         a:"indexOf devolvería -1 y el set recibiría esa posición: IndexOutOfBoundsException en ejecución. Por eso conviene comprobar con contains o guardar el índice y mirar que no sea -1 antes de usarlo."},
      h:`<p>Se encadenan dos llamadas: <code>t.indexOf("kaixo")</code> devuelve 1 y ese 1 entra directamente en el <code>set</code>.</p>
         <p>El bucle anterior ha ido imprimiendo los elementos con acceso posicional, usando <code>size()</code> y <code>get(i)</code>, igual que harías con un array pero sin <code>length</code>.</p>
         <p>Y la última línea imprime la lista entera: <code>System.out.println(t)</code> llama a su <code>toString()</code>, que la formatea como un array, entre corchetes y con los elementos separados por comas.</p>` },

    { t:"Ejecutamos el ejemplo", file:"Listas@0", lines:[18,19,20,21,27], view:"split", panel:"console", run:true, tree:1,
      log:["Elemento:Adios",
           "Elemento:kaixo",
           "[Adios, Agur]",
           "",
           "inf|Process finished with exit code 0"],
      n:"Y así queda. Fíjate en que el bucle imprime kaixo, porque se ejecuta antes del último set, y en que la lista acaba conteniendo Adios y Agur.",
      h:`<p>Dos cosas que merece la pena mirar con calma:</p>
         <ul>
           <li>El bucle imprime <b>kaixo</b> porque se ejecuta <b>antes</b> de la última línea. El orden de las instrucciones importa tanto como siempre.</li>
           <li>La última línea no es un bucle: es el <code>toString()</code> de la lista. <b>Para depurar, imprimir la colección entera es casi siempre más rápido que escribir un bucle.</b></li>
         </ul>` }
  ]},

  { id:"s33", title:"Un caso completo: el inventario", steps:[

    { t:"Altas: los duplicados se admiten", file:"Inventario", lines:[15,17,18,19,20,21,22], view:"split", panel:"col", col:"stock1", tree:1,
      n:"Vamos con un caso completo: el inventario de una ferretería. Damos de alta cuatro piezas y, fíjate, dos de ellas son martillos. La lista lo acepta sin rechistar, porque las listas admiten elementos duplicados.",
      h:`<p>Cuatro altas, cuatro elementos. El segundo martillo entra igual que el primero: <b>una lista no comprueba nada</b>.</p>
         <p>Si no quieres duplicados tienes dos salidas:</p>
         <ol>
           <li>Comprobar a mano antes de insertar: <code>if (!stock.contains(x)) stock.add(x);</code></li>
           <li>Usar la estructura adecuada, que es un <code>Set</code>. Lo verás en el capítulo siguiente.</li>
         </ol>` },

    { t:"Consultas: size, contains, indexOf", file:"Inventario", lines:[24,25,26,27,28,29,30], view:"split", panel:"tabla", tabla:"busqueda", tree:1,
      n:"Las consultas no modifican nada. Fíjate en la pareja indexOf y lastIndexOf: con los dos martillos, el primero devuelve cero y el segundo devuelve tres.",
      h:`<p>Con la lista del paso anterior:</p>
         <table class="tbl">
           <tr><th>Llamada</th><th>Devuelve</th></tr>
           <tr><td>stock.isEmpty()</td><td>false</td></tr>
           <tr><td>stock.size()</td><td>4</td></tr>
           <tr><td>stock.contains("Alicates")</td><td>true</td></tr>
           <tr><td>stock.indexOf("Martillo")</td><td>0 — la <b>primera</b> aparición</td></tr>
           <tr><td>stock.lastIndexOf("Martillo")</td><td>3 — la <b>última</b></td></tr>
           <tr><td>stock.get(1)</td><td>"Destornillador"</td></tr>
         </table>
         <p class="warn">Cuando el elemento no está, <code>indexOf</code> devuelve <b>-1</b>, no lanza una excepción. Si metes ese -1 en un <code>get</code> o en un <code>set</code> sin comprobarlo, la excepción llega después y cuesta más de localizar.</p>` },

    { t:"Modificaciones y bajas", file:"Inventario", lines:[32,33,34,36,37,38], view:"split", panel:"col", col:"stock2", tree:1,
      n:"Cuatro operaciones seguidas: una sustitución, una inserción y dos bajas, una por contenido y otra por posición. Mira cómo han bailado los índices en el panel.",
      q:{q:"Tras stock.remove(\"Alicates\"), ¿qué pieza quedó en la posición 0?",
         a:"«Martillo», la misma que antes: los alicates estaban detrás, así que su borrado no movió a los anteriores. El siguiente remove(0) es el que se lo llevó."},
      h:`<p>Las dos versiones de <code>remove</code> en dos líneas seguidas, para que veas la diferencia:</p>
         <ul>
           <li><code>stock.remove("Alicates")</code> busca <b>ese contenido</b> y borra su primera aparición. Devuelve <code>boolean</code>.</li>
           <li><code>stock.remove(0)</code> borra <b>esa posición</b>. Devuelve el elemento borrado.</li>
         </ul>
         <p class="note">Regla práctica para no volverse loco: si tienes que hacer varios borrados por posición, <b>hazlos de atrás hacia delante</b>. Así los índices que todavía no has tocado no se mueven.</p>` },

    { t:"Los algoritmos de Collections", file:"Inventario", lines:[40,41,42,43,44], view:"split", panel:"console", run:true, tree:1,
      log:["Stock inicial: [Martillo, Destornillador, Alicates, Martillo]",
           "¿Está vacío?      false",
           "Número de piezas: 4",
           "¿Hay alicates?    true",
           "Primer martillo:  0",
           "Último martillo:  3",
           "Pieza nº 2:       Destornillador",
           "Stock final:   [Destornillador de estrella, Llave inglesa, Martillo]",
           "El primero:    Destornillador de estrella",
           "El último:     Martillo",
           "",
           "inf|Process finished with exit code 0"],
      n:"Y una propina que no está en los apuntes pero que vas a usar mucho: la clase Collections, en plural, con una ese al final. Son métodos estáticos que trabajan sobre cualquier colección.",
      h:`<p>Ojo con el nombre: <code>Collection</code> (singular) es la <b>interfaz</b>; <code>Collections</code> (plural) es una <b>clase de utilidades</b> llena de métodos estáticos.</p>
         <table class="tbl">
           <tr><th>Método</th><th>Qué hace</th></tr>
           <tr><td>Collections.sort(lista)</td><td>Ordena la lista por su orden natural.</td></tr>
           <tr><td>Collections.reverse(lista)</td><td>Le da la vuelta.</td></tr>
           <tr><td>Collections.shuffle(lista)</td><td>La baraja al azar.</td></tr>
           <tr><td>Collections.min / max</td><td>El menor y el mayor.</td></tr>
           <tr><td>Collections.frequency(c, x)</td><td>Cuántas veces aparece x.</td></tr>
         </table>
         <p class="warn">Con <code>String</code> y con números esto funciona solo. Con tus propias clases, Java no sabe qué significa «menor», así que habrá que decírselo: es lo que se hace implementando <code>Comparable</code>, en unidades posteriores.</p>` }
  ]},

  { id:"s34", title:"Otros tipos de listas", steps:[

    { t:"ArrayList frente a LinkedList", view:"jer", panel:"jer", jer:"enlazada", tree:1,
      n:"¿Y en qué se diferencia una LinkedList de un ArrayList? Las LinkedList utilizan listas doblemente enlazadas: sus elementos se encapsulan en nodos que van enlazados unos a otros. Los ArrayList se implementan con arrays que se van redimensionando conforme se necesita más espacio.",
      q:{q:"Vas a guardar 100.000 registros y luego consultarlos por posición, sin borrar casi nunca. ¿Cuál eliges?",
         a:"ArrayList. Acceder por posición en un array es inmediato; en una lista enlazada hay que recorrer los nodos uno a uno hasta llegar. Los borrados, que es donde LinkedList gana, aquí casi no existen."},
      h:`<p>En las <b>listas enlazadas</b> los elementos se encapsulan en los llamados <b>nodos</b>. Los nodos van enlazados unos a otros para no perder el orden y no limitar el tamaño de almacenamiento. Para añadir al final solo hay que enlazar el nuevo al último; para eliminar, basta con <b>puentear</b> el nodo: cambiar el enlace del anterior para que conecte directamente con el siguiente.</p>
         <p>Tener un <b>doble enlace</b> significa que cada nodo guarda cuál es el siguiente y también cuál es el anterior. Si no hay siguiente o no hay anterior, se almacena <code>null</code>.</p>
         <p>En los <b>ArrayList</b>, en cambio, se usa un array que se redimensiona conforme hace falta. La redimensión es transparente, no nos enteramos de cuándo se produce, pero redunda en una diferencia de rendimiento notable según el uso.</p>
         <p class="note">Si se van a realizar <b>muchas eliminaciones</b> sobre la lista, conviene usar <code>LinkedList</code>. Si solamente se van a insertar y consultar elementos por posición, conviene usar <code>ArrayList</code>.</p>` },

    { t:"Colas y pilas", view:"teoria", tree:1,
      n:"LinkedList tiene otra ventaja: implementa las interfaces Queue y Deque, que permiten usar la lista como si fuera una cola o una pila.",
      h:`<p><code>LinkedList</code> implementa también <code>java.util.Queue</code> y <code>java.util.Deque</code>, lo que permite usarla como una cola o como una pila.</p>
         <div class="cols">
           <div class="box"><h4>Cola (FIFO)</h4>
             <p>Como la cola de una ventanilla: el que primero llega es el primero en ser atendido.</p>
             <p class="s"><code>add</code> / <code>offer</code> — meter al final<br>
                <code>poll</code> — sacar y eliminar el más antiguo<br>
                <code>peek</code> — mirar el primero sin sacarlo</p></div>
           <div class="box"><h4>Pila (LIFO)</h4>
             <p>Como una montaña de hojas: las nuevas se ponen encima y se coge la de arriba.</p>
             <p class="s"><code>push</code> — meter al principio<br>
                <code>pop</code> — sacar y eliminar el primero<br>
                <code>peek</code> — mirar el primero sin sacarlo</p></div>
         </div>
         <pre class="mini">Deque&lt;String&gt; pila = new LinkedList&lt;&gt;();
pila.push("plato 1");
pila.push("plato 2");
System.out.println(pila.pop());   // plato 2: el último en llegar</pre>
         <p class="note">Donde más te vas a encontrar una pila es en el propio Java: la <b>pila de llamadas</b> que aparece en cualquier traza de error funciona exactamente así.</p>` }
  ]}
]},

/* =========================================================
   4. CONJUNTOS
   ========================================================= */
{ id:"c4", title:"4. Conjuntos", sections:[

  { id:"s41", title:"Cuando no puede haber repetidos", steps:[

    { t:"Set: la unicidad garantizada", file:"Fiesta", lines:[15,17,18,19,20], view:"split", panel:"col", col:"set1", tree:2,
      n:"Un Set define una colección que no puede contener duplicados. Fíjate en el cuarto add: devuelve false y no añade nada, porque Ana ya estaba. La colección se encarga ella sola de que no haya repetidos.",
      q:{q:"¿Cómo harías lo mismo con una lista?",
         a:"Comprobando a mano antes de cada inserción: if (!lista.contains(x)) lista.add(x). Funciona, pero es código que tienes que acordarte de escribir cada vez, y sobre una lista grande cada contains recorre toda la lista."},
      h:`<p>Este capítulo no está en los apuntes de la unidad, pero <code>Set</code> aparece en la jerarquía y merece la pena conocerlo: resuelve de un plumazo un problema muy habitual.</p>
         <p>La diferencia con una lista está en lo que <b>no</b> tiene:</p>
         <table class="tbl">
           <tr><th>Un Set no tiene…</th><th>Porque…</th></tr>
           <tr><td>get(int i)</td><td>No hay posiciones. Los elementos no están numerados.</td></tr>
           <tr><td>indexOf, lastIndexOf</td><td>Lo mismo: no hay índices que devolver.</td></tr>
           <tr><td>add(int i, E e)</td><td>No se puede insertar «en el tercer sitio»: no hay sitios.</td></tr>
           <tr><td>Duplicados</td><td>Es justo su razón de ser.</td></tr>
         </table>
         <p>Y lo que sí tiene es todo lo de <code>Collection</code>: <code>add</code>, <code>remove</code>, <code>contains</code>, <code>size</code>, <code>isEmpty</code>, <code>clear</code> e <code>iterator</code>.</p>
         <p class="note">Ese <code>boolean</code> que devuelve <code>add</code> y que en una lista no servía de nada, aquí es información útil: te dice si el elemento era nuevo.</p>` },

    { t:"Tres implementaciones, tres órdenes", file:"Fiesta", lines:[22,23,25,26,27,29,30], view:"split", panel:"col", col:"set2", tree:2,
      n:"HashSet no mantiene ningún orden: si lo imprimes, los elementos salen como les da la gana. Si el orden importa hay otras dos implementaciones, LinkedHashSet y TreeSet.",
      h:`<table class="tbl">
           <tr><th>Implementación</th><th>Orden</th><th>Cuándo</th></tr>
           <tr><td>HashSet</td><td>Ninguno garantizado</td><td>Por defecto. El más rápido.</td></tr>
           <tr><td>LinkedHashSet</td><td>El de inserción</td><td>Cuando quieres reproducir el orden de llegada.</td></tr>
           <tr><td>TreeSet</td><td>El orden natural</td><td>Cuando quieres los elementos ordenados sin tener que ordenarlos.</td></tr>
         </table>
         <p>Fíjate en que las tres se construyen pasándoles otra colección: <code>new TreeSet&lt;&gt;(invitados)</code>. Es un <b>constructor copia</b>, y lo tienen todas las colecciones. De ahí sale el truco más conocido de todos:</p>
         <pre class="mini">// Quitar los duplicados de una lista, en una línea
List&lt;String&gt; sinRepes = new ArrayList&lt;&gt;(new HashSet&lt;&gt;(conRepes));</pre>
         <p class="warn">Que <code>HashSet</code> «no tenga orden» no significa que sea aleatorio: es estable mientras no toques la colección. Pero <b>no te fíes de él</b>, porque depende del <code>hashCode</code> y puede cambiar entre ejecuciones o versiones de Java.</p>` },

    { t:"Lo que un Set necesita de tus clases", view:"split", panel:"console", run:true, file:"Fiesta", lines:[17,18,19,20,22], tree:2,
      log:["true","true","true","false",
           "Invitados: 3",
           "[Marta, Ana, Luis]",
           "Orden de inserción: [Marta, Ana, Luis]",
           "Orden alfabético:   [Ana, Luis, Marta]",
           "",
           "inf|Process finished with exit code 0"],
      n:"Un aviso para cuando guardes tus propios objetos en un conjunto. Para saber si dos elementos son el mismo, Java usa los métodos equals y hashCode, y si no los has escrito, dos objetos con los mismos datos le parecerán distintos.",
      h:`<p>Con <code>String</code> y con números esto funciona solo, porque esas clases ya traen <code>equals</code> y <code>hashCode</code> escritos. Con tus propias clases, no:</p>
         <pre class="mini">Set&lt;Persona&gt; s = new HashSet&lt;&gt;();
s.add(new Persona("Ana"));
s.add(new Persona("Ana"));
System.out.println(s.size());   // 2, no 1</pre>
         <p>Para Java son dos objetos distintos, aunque contengan lo mismo. Es el mismo problema de <code>==</code> frente a <code>equals</code> que verás en la <b>unidad 5</b>, y afecta igual a <code>contains</code>, <code>remove</code> y <code>indexOf</code> en las listas.</p>
         <p class="note">La solución llega en la <b>unidad 6</b>: sobrescribir <code>equals()</code> y <code>hashCode()</code>. IntelliJ los genera con <b>Alt+Insert</b>. Apúntalo, porque cuando te pase, el síntoma es desconcertante: una colección que «no encuentra» algo que claramente está dentro. Hasta entonces, para localizar un objeto en una colección se recorre comparando un atributo a mano, que es lo que harás en la unidad 5.</p>` }
  ]}
]},

/* =========================================================
   5. MAPAS
   ========================================================= */
{ id:"c5", title:"5. Mapas", sections:[

  { id:"s51", title:"El diccionario", steps:[

    { t:"Clave y valor", view:"teoria", tree:3,
      n:"Imagina un diccionario inglés-español. Queremos saber qué significa la palabra stiff. Buscando por la ese encontramos que stiff significa agujetas. Un diccionario en Java funciona exactamente igual: contiene entradas formadas por un par, clave y valor.",
      q:{q:"En un diccionario inglés-español, ¿puede haber dos entradas con la misma palabra inglesa? ¿Y dos con la misma traducción?",
         a:"Dos entradas con la misma palabra inglesa, no: la clave es única. Dos con la misma traducción, sí: los valores se pueden repetir todo lo que haga falta."},
      h:`<p>Imagina un diccionario inglés-español. Hay muchas entradas y en cada una tenemos una palabra en inglés y su traducción. Buscando por la «s» encontramos que <b>stiff</b> significa <b>agujetas</b>.</p>
         <p>Un diccionario en Java funciona exactamente igual: contiene una serie de elementos que son <b>entradas</b>, formadas a su vez por un par <b>(clave, valor)</b>. La <b>clave</b> permite acceder al valor y <b>no puede haber claves duplicadas</b>. En el ejemplo, la clave sería «stiff» y el valor «agujetas».</p>
         <p>Java dispone de varios tipos de diccionarios: <code>HashMap</code>, <code>EnumMap</code>, <code>Hashtable</code>, <code>IdentityHashMap</code>, <code>LinkedHashMap</code>… Nosotros estudiaremos el <b>HashMap</b>.</p>
         <h4>Características principales</h4>
         <ul>
           <li><b>Colección desordenada</b>: no mantiene ningún orden para sus entradas.</li>
           <li><b>Permite valores nulos</b>: una clave nula y varios valores nulos.</li>
           <li><b>No sincronizado</b>: no es seguro para los hilos. Para acceso concurrente, <code>ConcurrentHashMap</code>.</li>
         </ul>
         <p class="note">Es ideal para situaciones en las que se requiere una recuperación, inserción y eliminación rápidas: cachés, sesiones de usuario, diccionarios. Las operaciones básicas son de <b>tiempo constante</b>: da igual que el mapa tenga 10 entradas o 10.000.</p>` },

    { t:"Declarar y llenar un mapa", file:"Mapas@0", lines:[9,10,11,12,13,14], view:"split", panel:"col", col:"map1", tree:3,
      n:"Al declararlo hay que indicar dos tipos: el de la clave y el del valor. Y luego se van añadiendo parejas con put.",
      h:`<pre class="mini">HashMap&lt;KeyType, ValueType&gt; mapName = new HashMap&lt;&gt;();</pre>
         <ul>
           <li><b>KeyType</b>: el tipo de datos de las claves.</li>
           <li><b>ValueType</b>: el tipo de datos de los valores.</li>
           <li><b>mapName</b>: el nombre de la instancia.</li>
         </ul>
         <p>En el ejemplo, <code>HashMap&lt;String, Integer&gt;</code>: las claves son cadenas (nombres de fruta) y los valores enteros (cuántas hay).</p>
         <p class="note">Los dos tipos tienen que ser clases, no primitivos: aquí también mandan las <b>clases envoltorio</b>, que verás en el capítulo siguiente. Por eso es <code>Integer</code> y no <code>int</code>.</p>` },

    { t:"get, remove y containsKey", file:"Mapas@0", lines:[16,17,18,20,21,23,24,25], view:"split", panel:"col", col:"map2", tree:3,
      n:"Todo gira alrededor de la clave: se obtiene con get, se elimina con remove y se pregunta si existe con containsKey. En ningún momento aparece una posición.",
      h:`<p>Las cuatro operaciones básicas de la tabla de la derecha, en acción. Fíjate en que <code>remove</code> recibe <b>la clave</b>, no una posición ni el valor.</p>
         <p class="warn">Línea 17: <code>int count = map.get("Apple");</code> funciona porque la clave existe. Si no existiera, <code>get</code> devolvería <code>null</code>, y al intentar meter ese <code>null</code> en un <code>int</code> saltaría un <code>NullPointerException</code>. Es un fallo clásico y nada evidente, porque la línea «parece» inofensiva.</p>` },

    { t:"La tabla de métodos", view:"split", panel:"tabla", tabla:"map", file:"Censo", lines:[24,25,27,28,30,31,32,35,36], tree:3,
      n:"Estos son los métodos más importantes de HashMap. Fíjate en los tres últimos de la tabla y en el código: la forma segura de preguntar es containsKey, y getOrDefault evita el null sin escribir un if.",
      h:`<p>El ejemplo del censo muestra las tres formas de enfrentarse al problema del <code>null</code>:</p>
         <table class="tbl">
           <tr><th>Forma</th><th>Qué pasa si la clave no está</th></tr>
           <tr><td>censo.get(dni)</td><td>Devuelve <code>null</code>. Hay que estar pendiente.</td></tr>
           <tr><td>if (censo.containsKey(dni)) …</td><td>La forma explícita y clara.</td></tr>
           <tr><td>censo.getOrDefault(dni, "(no censado)")</td><td>Devuelve el valor por defecto. Una línea, sin <code>if</code>.</td></tr>
         </table>
         <p class="note"><code>getOrDefault</code> no está en los apuntes porque es posterior (Java 8), pero ahorra tantos <code>if</code> que merece la pena conocerlo desde el primer día.</p>` },

    { t:"La clave es única: put machaca", file:"Censo", lines:[15,17,18,19,21,22], view:"split", panel:"col", col:"censo1", tree:3,
      n:"Atención a esta línea. Ese DNI ya existía, así que el put no añade una cuarta entrada: machaca el valor anterior. Las claves son únicas y el mapa no avisa de nada.",
      q:{q:"¿Cómo evitarías machacar sin querer una entrada que ya existe?",
         a:"Preguntando antes con containsKey, o usando putIfAbsent(clave, valor), que solo inserta si la clave no estaba. El put a secas sobrescribe siempre y en silencio."},
      h:`<p>Cuatro <code>put</code> y tres entradas. El cuarto cayó sobre una clave que ya existía y <b>sustituyó</b> su valor.</p>
         <p>Esto es justo lo que quieres en un censo —una persona, una ficha— y justo lo que <b>no</b> quieres si estabas intentando añadir a alguien nuevo y te equivocaste de DNI. El mapa no distingue una cosa de la otra.</p>
         <p>Un detalle útil: <code>put</code> devuelve el valor que había antes, o <code>null</code> si la clave era nueva.</p>
         <pre class="mini">String anterior = censo.put("12345678Z", "Ana Ruiz Pérez");
if (anterior != null) {
    System.out.println("Ojo, he sustituido a " + anterior);
}</pre>` },

    { t:"Recorrer un mapa de tres maneras", file:"Mapas@1", lines:[15,16,17,18,19,21,22,23,24,26,27,28,29], view:"split", panel:"console", run:true, tree:3,
      log:["Key: Bird, Value: 3",
           "Key: Cat, Value: 2",
           "Key: Dog, Value: 1",
           "Bird -> 3",
           "Cat -> 2",
           "Dog -> 1",
           "Valor: 3",
           "Valor: 2",
           "Valor: 1",
           "",
           "inf|Process finished with exit code 0"],
      n:"Un mapa se puede recorrer de tres maneras: por sus parejas con entrySet, por sus claves con keySet y por sus valores con values. La primera es la habitual.",
      q:{q:"Mira la salida. ¿En qué orden se han añadido Dog, Cat y Bird, y en qué orden salen?",
         a:"Se añadieron Dog, Cat, Bird y salen Bird, Cat, Dog. Un HashMap no mantiene ningún orden: el que ves depende del hashCode de las claves, no de cuándo las metiste."},
      h:`<div class="cols3">
           <div class="box"><h4>entrySet()</h4><p>Devuelve las parejas completas. Cada una es un <code>Map.Entry</code> con <code>getKey()</code> y <code>getValue()</code>.</p><p class="s">La más eficiente: una sola pasada.</p></div>
           <div class="box"><h4>keySet()</h4><p>Devuelve un <code>Set</code> con las claves. Luego haces <code>get</code> de cada una.</p><p class="s">Cómoda, pero busca dos veces por elemento.</p></div>
           <div class="box"><h4>values()</h4><p>Devuelve una colección con los valores, sin saber de qué clave viene cada uno.</p><p class="s">Para sumar, contar o buscar el máximo.</p></div>
         </div>
         <p>Que <code>keySet()</code> devuelva un <code>Set</code> no es casualidad: es la propia definición de mapa. Las claves <b>son</b> un conjunto, porque no pueden repetirse. Los valores, en cambio, se devuelven como una <code>Collection</code> cualquiera, porque sí pueden estar duplicados.</p>
         <p class="warn">Si el orden te importa, <code>HashMap</code> no es el tuyo: usa <code>LinkedHashMap</code> (orden de inserción) o <code>TreeMap</code> (claves ordenadas). Cambiando solo esa palabra, el resto del programa sigue igual.</p>` },

    { t:"El uso estrella: contar", file:"Contador", lines:[14,15,17,18,19,20,22], view:"split", panel:"col", col:"contador", tree:3,
      n:"Y este es el patrón que más vas a repetir con mapas: contar cuántas veces aparece cada cosa. La clave es el elemento y el valor, su contador.",
      h:`<p>La línea 19 condensa todo el patrón:</p>
         <pre class="mini">veces.put(palabra, veces.getOrDefault(palabra, 0) + 1);</pre>
         <p>Si la palabra no estaba, <code>getOrDefault</code> devuelve 0 y se guarda un 1. Si estaba, devuelve su contador y se guarda uno más. Sin <code>if</code>, sin comprobaciones y sin <code>null</code>.</p>
         <p>Antes de <code>getOrDefault</code> había que escribirlo así, que es lo que verás en código algo más antiguo:</p>
         <pre class="mini">if (veces.containsKey(palabra)) {
    veces.put(palabra, veces.get(palabra) + 1);
} else {
    veces.put(palabra, 1);
}</pre>
         <p class="note">Mismo patrón, mil aplicaciones: votos por candidato, stock por producto, alumnos por curso, letras por frecuencia. Cuando te pidan «cuántos X hay de cada Y», la respuesta casi siempre es un mapa.</p>` },

    { t:"Buenas prácticas con HashMap", view:"teoria", tree:3,
      n:"Cuatro consejos de los apuntes, para cuando uses mapas en serio.",
      h:`<dl>
           <dt>Capacidad inicial y factor de carga</dt><dd>Al crear un <code>HashMap</code> puedes indicarlos para optimizar el rendimiento: <code>new HashMap&lt;&gt;(16, 0.75f)</code>. Si conoces de antemano el tamaño, establece una capacidad adecuada para <b>evitar redimensionamientos frecuentes</b>, que degradan el rendimiento.</dd>
           <dt>Claves inmutables</dt><dd>Prefiere objetos inmutables como claves (<code>String</code>, <code>Integer</code>) para evitar problemas de coherencia del código hash. Si usas un objeto como clave y luego le cambias un atributo, <b>el mapa deja de encontrarlo</b>.</dd>
           <dt>Manipulación de nulos</dt><dd>Ten cuidado al utilizar claves o valores nulos y asegúrate de que la lógica de tu aplicación los tiene en cuenta.</dd>
           <dt>Seguridad en hilos</dt><dd>Si varios hilos van a acceder a la vez, usa <code>Collections.synchronizedMap</code> o <code>ConcurrentHashMap</code>.</dd>
         </dl>
         <p class="note">De los cuatro, el que te morderá antes es el de las <b>claves inmutables</b>. Es la misma historia de <code>equals</code> y <code>hashCode</code>: un mapa coloca cada clave en un sitio calculado a partir de su contenido, así que si el contenido cambia, el sitio ya no cuadra.</p>` }
  ]}
]},

/* =========================================================
   6. TRABAJANDO CON COLECCIONES
   ========================================================= */
{ id:"c6", title:"6. Trabajando con colecciones", sections:[

  { id:"s61", title:"Clases envoltorio", steps:[

    { t:"Por qué no cabe un int", file:"Envoltorios", lines:[10,11,13,14], view:"split", panel:"teoria", tree:4,
      n:"¿Habéis probado a crear un ArrayList de números enteros? Seguramente al compilar se produjo un error: unexpected type. Las colecciones son clases genéricas y pueden almacenar cualquier objeto, pero los tipos primitivos no se pueden usar como tipo de dato en las colecciones.",
      q:{q:"¿Por qué una colección puede guardar cualquier objeto pero no un int?",
         a:"Porque guarda referencias: direcciones de memoria a objetos. Un int no es un objeto, es un valor; no hay ninguna dirección que guardar. La clase envoltorio es justo eso: un objeto con un único atributo que contiene el valor."},
      h:`<p>Si repasas lo visto sobre colecciones, verás que son estructuras que pueden almacenar elementos de <b>cualquier tipo de clase</b>. No se dice nada de los tipos primitivos, y efectivamente no los admite: <code>int</code>, <code>double</code>, <code>char</code> y <code>boolean</code> no se pueden usar como tipo de dato en las colecciones.</p>
         <p>Entonces, ¿qué hacemos si necesitamos almacenar números? La respuesta son las clases <b>Wrapper</b> o <b>envoltorio</b>.</p>
         <p class="note"><b>Wrapper</b> es el calificativo que se da a unas clases especiales cuyo único objetivo es almacenar los tipos primitivos como clases. Son clases que tienen un único atributo que coincide con el tipo y el valor del tipo primitivo. Además, se les han añadido una serie de métodos muy útiles.</p>` },

    { t:"La tabla de envoltorios", view:"split", panel:"tabla", tabla:"envoltorios", file:"Envoltorios", lines:[16,17,18,20,21,23,24,25,27,28,29], tree:4,
      n:"Cada primitivo tiene su clase envoltorio, y cada clase envoltorio trae tres caminos: xxxValue para sacar el primitivo, parseXxx para convertir texto a primitivo, y valueOf para convertir texto a objeto.",
      h:`<p>Los tres grupos de métodos, con sus nombres técnicos:</p>
         <dl>
           <dt>Métodos de instancia: xxxValue()</dt><dd>Extraen el dato del envoltorio: permiten pasar de un objeto a un tipo primitivo. Se habla de <b>unboxing</b>.</dd>
           <dt>Métodos estáticos: Xxx.parseXxx(String)</dt><dd>Crean <b>números</b> a partir de cadenas de caracteres. Permiten leer texto por teclado o de un fichero y luego convertirlo al tipo adecuado.</dd>
           <dt>Métodos estáticos: Xxx.valueOf(String)</dt><dd>Crean <b>envoltorios</b> a partir de cadenas. Se habla de <b>boxing</b>.</dd>
         </dl>
         <p class="warn">Los apuntes muestran constructores como <code>new Integer(34)</code>. Funcionan, pero están <b>obsoletos desde Java 9</b> y marcados para desaparecer: IntelliJ te los tachará. Hoy se escribe <code>Integer x = 34;</code> o <code>Integer.valueOf(34)</code>.</p>` },

    { t:"Autoboxing: el compilador lo hace por ti", file:"Envoltorios", lines:[31,32,33,35,36], view:"split", panel:"console", run:true, tree:4,
      log:["34 3.58 123 34.89 123 34.89 34",
           "int va de -2147483648 a 2147483647",
           "En binario: 1010",
           "",
           "inf|Process finished with exit code 0"],
      n:"La buena noticia es que, a partir de la versión 5 de Java, este proceso lo realiza Java automáticamente. Solo tendrás que usar la clase envoltorio para crear la colección; en el resto de operaciones puedes trabajar con los tipos primitivos directamente.",
      h:`<p>Antes de Java 5 había que escribir esto:</p>
         <pre class="mini">Integer x = new Integer(34);
listaInt.add(x);

x = listaInt.get(0);
int num = x.intValue();</pre>
         <p>Y hoy basta con esto, que hace exactamente lo mismo:</p>
         <pre class="mini">listaInt.add(34);
int num = listaInt.get(0);</pre>
         <p class="warn">Dos trampas del autoboxing que conviene conocer:</p>
         <ul>
           <li>Si el envoltorio vale <code>null</code> y lo asignas a un primitivo, salta <code>NullPointerException</code>. Y la línea no tiene ningún punto a la vista.</li>
           <li>Comparar dos <code>Integer</code> con <code>==</code> compara <b>referencias</b>. Entre −128 y 127 Java reutiliza objetos y parece funcionar; por encima de 127, deja de funcionar. Para comparar valores, <code>equals</code> o <code>intValue()</code>.</li>
         </ul>` },

    { t:"Leer datos según un patrón", file:"LeerEntero", lines:[20,21,23,24,25,26,27,29,30], view:"split", panel:"tabla", tabla:"regex", tree:4,
      n:"Las clases envoltorio permiten convertir un texto a entero con parseInt. ¿Pero podríamos comprobar si esa cadena es realmente un número entero antes de convertirla, para evitar que se produzca una excepción? Para eso están las expresiones regulares.",
      q:{q:"¿Por qué el patrón se limita a 9 cifras si un int admite hasta 10?",
         a:"Porque el límite real es 2147483647: con 10 cifras habría que comprobar además que no se pasa de ahí, y la expresión se complica mucho. Limitando a 9 cifras se descartan algunos enteros válidos pero se evitan todas las excepciones."},
      h:`<p>Un <code>int</code> va de −2.147.483.648 a 2.147.483.647. Identificar todos esos valores con una expresión regular es difícil, pero si los limitamos a valores entre −999999999 y +999999999 la cosa se simplifica:</p>
         <ol>
           <li>Puede tener signo o no, y si lo tiene será <code>-</code>: la expresión es <code>-?</code></li>
           <li>Los dígitos van de 0 a 9: la expresión es <code>[0-9]</code> o <code>\\d</code></li>
           <li>Debe aparecer al menos un dígito y como máximo 9: la expresión es <code>{1,9}</code></li>
         </ol>
         <pre class="mini">-?[0-9]{1,9}      ó      -?\\d{1,9}</pre>
         <p class="warn">Es importante <b>no dejar ningún espacio en blanco</b> en el patrón: produciría un error al ejecutarse, porque el espacio contaría como un carácter más que hay que encontrar.</p>
         <p>Las expresiones regulares también sirven para comprobar un DNI, un correo, un teléfono o una fecha. <b>Conviene consultar si ya existe la expresión que quieres usar antes de ponerte a diseñarla</b>: hay muchos ejemplos en internet. Tienes el anexo IV al final de la unidad.</p>` }
  ]},

  { id:"s62", title:"Recorrer una colección", steps:[

    { t:"El bucle de siempre y sus límites", file:"Recorridos", lines:[15,16,17,18], view:"split", panel:"teoria", tree:5,
      n:"Para recorrer un array hemos usado siempre un bucle for con un índice. Para ello es indispensable que los elementos se referencien mediante un índice. Una estructura parecida sirve también para las listas, pero no para el resto de colecciones.",
      h:`<p>Con un array:</p>
         <pre class="mini">for (int i = 0; i &lt; palabras.length; i++) { ... }</pre>
         <p>Con una lista, casi igual, cambiando <code>length</code> por <code>size()</code> y los corchetes por <code>get(i)</code>:</p>
         <pre class="mini">for (int i = 0; i &lt; lista.size(); i++) { ... }</pre>
         <p class="warn">Pero esto <b>solo vale para listas</b>. Un <code>Set</code> y un <code>Map</code> no tienen posiciones, así que no hay <code>get(i)</code> al que llamar. Por eso vamos a ver otras dos maneras de recorrer colecciones, diseñadas expresamente para ellas: el <b>bucle for-each</b> y la clase <b>Iterator</b>.</p>` },

    { t:"El bucle for-each", file:"Recorridos", lines:[20,21,22,23,25,26], view:"split", panel:"console", run:true, tree:5,
      log:["Elemento: Hola","Elemento: Kaixo","Elemento: Hello",
           "Elemento almacenado: Hola","Elemento almacenado: Kaixo","Elemento almacenado: Hello",
           "[Hola, Kaixo, Hello]",
           "",
           "inf|Process finished with exit code 0"],
      n:"El bucle for-each, o bucle para cada, se parece mucho a un for pero no hace falta una variable de inicialización. Fíjate en que se llama for-each pero solo se escribe for.",
      h:`<p>La estructura es muy sencilla: la palabra <code>for</code> seguida de <code>(tipoDatos nombre : estructura)</code> y el cuerpo del bucle.</p>
         <ul>
           <li><b>tipoDatos</b>: el tipo que se usó para crear la estructura. Puede ser una colección, pero también un array.</li>
           <li><b>nombre</b>: la variable donde se almacenará cada elemento.</li>
           <li><b>estructura</b>: el nombre de la colección.</li>
         </ul>
         <pre class="mini">for (String texto : lista) {
    System.out.println("Elemento almacenado: " + texto);
}</pre>
         <p>Existe a partir de Java 5 y resulta más cómodo y compacto que el iterador. Sirve para <b>todas</b> las colecciones y también para los arrays.</p>
         <p class="warn">Pero tiene una limitación grande: <b>no permite modificar la colección dentro del bucle</b>. Obtenemos el valor de cada elemento y podemos trabajar con él, pero no podríamos borrarlo. Para eso hay que recurrir a la clase <code>Iterator</code>.</p>` },

    { t:"Lo que pasa si lo intentas", file:"NotasMal", lines:[20,21,22,23,24,25], view:"split", panel:"console", run:true, tree:5,
      log:["err|Exception in thread \"main\" java.util.ConcurrentModificationException",
           "err|    at java.base/java.util.ArrayList$Itr.checkForComodification(ArrayList.java:1095)",
           "err|    at java.base/java.util.ArrayList$Itr.next(ArrayList.java:1049)",
           "err|    at com.ies.dinamicas.listas.NotasMal.main(NotasMal.java:21)",
           "",
           "inf|Process finished with exit code 1"],
      n:"Este programa compila sin un solo aviso y revienta en ejecución con una ConcurrentModificationException. Es el error más típico de toda la unidad.",
      q:{q:"El for-each parece no tener nada que ver con iteradores. ¿Por qué salta una excepción con «Itr» en la traza?",
         a:"Porque el for-each es azúcar sintáctico: por debajo, el compilador escribe un iterador. Al borrar con el remove de la lista, el iterador que el for-each estaba usando se queda desincronizado y lo detecta en la siguiente llamada a next()."},
      h:`<p>Mira la traza con atención: <code>ArrayList$Itr.next</code>. Ese <code>Itr</code> es el <b>iterador interno</b> que el <code>for-each</code> ha creado sin que lo veas.</p>
         <p>Al llamar a <code>notas.remove(n)</code> hemos modificado la lista <b>por fuera</b> del iterador. El iterador lleva su propia cuenta de por dónde va; al ver que la lista ha cambiado a sus espaldas, se niega a continuar y lanza la excepción.</p>
         <p class="note">Y hay un segundo error escondido en esa misma línea, aunque nunca llegue a ejecutarse del todo: <code>notas</code> es una <code>List&lt;Double&gt;</code>, y <code>remove(n)</code> con un <code>double</code> no coincide exactamente con ninguna de las dos versiones de <code>remove</code>. El autoboxing lo salva, pero es justo el tipo de ambigüedad del que hablábamos en el capítulo 3.</p>` },

    { t:"Los iteradores", file:"Iteradores", lines:[17,18,20,21,22,23,24,25,26], view:"split", panel:"col", col:"notas1", tree:5,
      n:"Los iteradores son un mecanismo que nos permite recorrer todos los elementos de una colección de forma sencilla, secuencial y segura. Se crean invocando el método iterator de cualquier colección.",
      h:`<p>Se crea pidiéndoselo a la propia colección:</p>
         <pre class="mini">Iterator&lt;String&gt; it = t.iterator();</pre>
         <p>Fíjate en que se especifica el tipo entre <code>&lt;&gt;</code>, porque los iteradores también son clases genéricas. Si no lo especificas te deja recorrer la colección igual, pero devolverá objetos de tipo <code>Object</code> y te verás obligado a forzar la conversión de tipo — y ahí es donde el iterador <b>deja de ser seguro</b>: si la colección no contiene lo que esperabas, la conversión lanza una excepción.</p>
         <h4>Los tres métodos</h4>
         <dl>
           <dt>boolean hasNext()</dt><dd>Devuelve <code>true</code> si le quedan más elementos por visitar.</dd>
           <dt>E next()</dt><dd>Devuelve el siguiente elemento. Si no existe, lanza <code>NoSuchElementException</code>, con lo que conviene comprobar primero con <code>hasNext()</code>.</dd>
           <dt>remove()</dt><dd>Elimina el último elemento devuelto por <code>next</code>, sin pasárselo por parámetro. Si <code>next</code> no se ha invocado todavía, salta una excepción.</dd>
         </dl>` },

    { t:"Por qué funciona el remove del iterador", file:"Notas", lines:[30,31,32,33,34,35,36,38], view:"split", panel:"col", col:"notas2", tree:5,
      n:"Si piensas eliminar elementos de la colección debes usar el método remove del iterador y no el de la colección. El motivo es que el remove del iterador elimina el elemento de dos sitios: de la colección y del propio iterador, que mantiene internamente información del orden de los elementos.",
      q:{q:"¿Y si quisieras recorrer la lista borrando y además añadiendo elementos nuevos?",
         a:"Iterator no puede añadir. Necesitarías un ListIterator, que es lo que viene en el paso siguiente, o construir una lista nueva con lo que quieres conservar."},
      h:`<p>El <code>remove</code> del iterador elimina el elemento de <b>dos sitios</b>: de la colección y del iterador en sí, que mantiene interiormente información del orden de los elementos. Si usas el <code>remove</code> de la colección, la información solo se elimina de un lugar, y los fallos que pueden producirse son impredecibles.</p>
         <p>El esqueleto, que conviene memorizar:</p>
         <pre class="mini">Iterator&lt;T&gt; it = coleccion.iterator();
while (it.hasNext()) {
    T elemento = it.next();
    if (condicion) {
        it.remove();
    }
}</pre>
         <p class="note">Hay un atajo moderno que hace esto mismo en una línea, por si lo ves escrito:</p>
         <pre class="mini">notas.removeIf(n -&gt; n &lt; 5);</pre>
         <p>Internamente usa un iterador, exactamente igual. Pero conviene entender primero el bucle de arriba, porque es lo que el atajo está escondiendo.</p>` },

    { t:"ListIterator: hacia delante y hacia atrás", file:"ListIteradores", lines:[16,18,19,20,21,22,23,24,25,26,27,31,32,33], view:"split", panel:"tabla", tabla:"iteradores", tree:5,
      n:"ListIterator es la interfaz hija de Iterator. La principal diferencia es que Iterator puede recorrer los elementos solo hacia delante, mientras que ListIterator puede hacerlo en ambas direcciones. Además puede añadir y modificar elementos.",
      h:`<p><code>ListIterator</code> extiende <code>Iterator</code> y quita sus inconvenientes, pero <b>solo sirve para listas</b>: <code>Iterator</code> recorre <code>Map</code>, <code>List</code> y <code>Set</code>, mientras que <code>ListIterator</code> solo recorre objetos de tipo <code>List</code>.</p>
         <p>Por lo que podemos concluir que se puede usar <code>ListIterator</code> cuando hay que recorrer un objeto <code>List</code> en las dos direcciones. En los demás casos, <code>Iterator</code>, ya que admite todos los tipos de colección.</p>
         <p class="note">Fíjate en el código: cuando el iterador se queda al final de la lista, el segundo <code>while</code> con <code>hasPrevious()</code> la recorre entera de vuelta. No hay que volver a crear nada.</p>` },

    { t:"Lo que sale por consola", file:"ListIteradores", lines:[19,20,21,22,23,24,25,26,29], view:"split", panel:"console", run:true, tree:5,
      log:["0: uno","1: dos","3: tres",
           "[uno, DOS, dos y medio, tres]",
           "3 <- tres","2 <- dos y medio","1 <- DOS","0 <- uno",
           "",
           "inf|Process finished with exit code 0"],
      n:"Mira la salida con atención. Los índices que se imprimen son cero, uno y tres: se ha saltado el dos. No es un error del programa, es exactamente lo que tenía que pasar.",
      q:{q:"¿Por qué se imprime 3 y no 2 para «tres»?",
         a:"Porque el it.add insertó «dos y medio» justo antes, y «tres» se desplazó de la posición 2 a la 3. nextIndex devuelve la posición real en ese momento, y el add ya había movido la lista."},
      h:`<p>Tres cosas que esta salida enseña de golpe:</p>
         <ul>
           <li><code>set("DOS")</code> ha sustituido el elemento que acababa de devolver <code>next()</code>, sin tocar nada más.</li>
           <li><code>add("dos y medio")</code> ha insertado en la posición actual y ha <b>desplazado</b> el resto. De ahí el salto en los índices.</li>
           <li>El recorrido de vuelta sale en orden inverso y con los índices correctos, porque <code>previousIndex()</code> los lleva al día.</li>
         </ul>
         <p class="warn">El elemento añadido con <code>add</code> <b>no</b> se vuelve a visitar en la pasada hacia delante: el iterador lo coloca detrás de donde está. Por eso el bucle no se queda dando vueltas para siempre, que es lo que mucha gente teme al ver un <code>add</code> dentro de un <code>while</code>.</p>` }
  ]}
]},

/* =========================================================
   7. ANEXOS
   ========================================================= */
/* ============================ 7. OPERACIONES DE BLOQUE ============================ */
{ id:"c7", title:"7. Operaciones sobre la colección completa", sections:[

  { id:"s71", title:"La clase Collections", steps:[

    { t:"Un elemento o la colección entera", view:"split", panel:"tabla", tabla:"collections", tree:6,
      n:"Hasta ahora has trabajado elemento a elemento. Hay otro grupo de operaciones que actúan sobre la colección completa, y casi todas viven en la clase Collections.",
      h:`<p>Todo lo que has visto hasta aquí trabaja con <b>un</b> elemento: <code>add</code> mete uno, <code>get</code> saca uno, <code>remove</code> borra uno. Pero muchas veces lo que quieres es actuar sobre <b>la colección entera</b>: ordénamela, dale la vuelta, barájala, dime cuál es el mayor.</p>
         <p>Esas operaciones no están en <code>ArrayList</code>: están en una clase aparte llamada <code>java.util.Collections</code>, en plural. Es una clase de <b>utilidades</b>, igual que <code>Math</code> o <code>Arrays</code>: no se instancia nunca, solo tiene métodos estáticos a los que les pasas la colección.</p>
         <pre class="mini">Collections.sort(lenguajes);        // ✓ la clase, en plural
lenguajes.sort();                  // ✗ no existe así</pre>
         <p class="warn">No confundas <code>Collection</code> (singular, la <b>interfaz</b> de la que heredan List y Set) con <code>Collections</code> (plural, la <b>clase de utilidades</b>). Se parecen tanto que el autocompletado de IntelliJ te va a traicionar más de una vez.</p>` },

    { t:"Reordenar: sort, reverse, swap y shuffle", file:"Operaciones", lines:[20,21,23,24,26,27,29,30], view:"split", panel:"console", tree:6,
      n:"Las cuatro operaciones que cambian el orden de la lista. Fíjate en que ninguna devuelve nada: modifican la lista que les pasas.",
      h:`<p>Las cuatro trabajan <b>sobre</b> la lista que reciben; no construyen una nueva. Por eso se llaman así, sin recoger nada en una variable.</p>
         <ul>
           <li><code>sort</code> — orden natural: alfabético en cadenas, de menor a mayor en números.</li>
           <li><code>reverse</code> — le da la vuelta al orden <b>actual</b>. Ordenar y luego invertir te deja la lista ordenada al revés.</li>
           <li><code>swap</code> — intercambia dos posiciones concretas. Parece poca cosa; en el capítulo siguiente verás que es la pieza clave.</li>
           <li><code>shuffle</code> — baraja al azar, así que cada ejecución da un resultado distinto.</li>
         </ul>
         <p class="note">Para que <code>sort</code> funcione, los elementos tienen que saber compararse entre sí. Las cadenas y los envoltorios numéricos ya saben; para ordenar una lista de objetos tuyos hará falta <code>Comparable</code>, y eso llega en la unidad 6.</p>`,
      log:["Original:    [Java, Python, C, Kotlin, Go]",
           "Ordenada:    [C, Go, Java, Kotlin, Python]",
           "Invertida:   [Python, Kotlin, Java, Go, C]",
           "0 y 4:       [C, Kotlin, Java, Go, Python]",
           "Barajada:    [Go, Python, Kotlin, C, Java]"] },

    { t:"Consultar sin modificar", file:"Operaciones", lines:[34,35,36,37], view:"split", panel:"console", tree:6,
      n:"min, max, frequency y binarySearch no tocan la lista: solo responden preguntas sobre ella.",
      h:`<p>Este segundo grupo no cambia nada, solo informa.</p>
         <ul>
           <li><code>min</code> y <code>max</code> — el menor y el mayor según el orden natural.</li>
           <li><code>frequency</code> — cuántas veces aparece un elemento. Útil justo donde <code>contains</code> se queda corto: te dice <i>cuántos</i>, no solo <i>si hay</i>.</li>
           <li><code>binarySearch</code> — búsqueda dicotómica, mucho más rápida que recorrer.</li>
         </ul>
         <p class="warn"><code>binarySearch</code> solo funciona si la lista está <b>previamente ordenada</b>. Si la llamas sobre una lista desordenada no da error: devuelve un número sin sentido, que es mucho peor. Por eso en el ejemplo hay un <code>sort</code> justo antes.</p>
         <p class="s">Si el elemento no está, <code>binarySearch</code> devuelve un negativo que codifica dónde habría que insertarlo.</p>`,
      log:["Menor:       C",
           "Mayor:       Python",
           "¿Cuántos C?  1",
           "Posición Go: 1"] },

    { t:"subList: una ventana, no un recorte", file:"Operaciones", lines:[40,41], view:"split", panel:"console", tree:6,
      n:"subList devuelve una porción de la lista, pero cuidado: no es una copia, es una vista sobre la original.",
      h:`<p>Para quedarte con un trozo de la lista tienes <code>subList(desde, hasta)</code>. Como en casi todo Java, el primer índice <b>entra</b> y el segundo <b>no</b>: <code>subList(1, 3)</code> te da los elementos 1 y 2, dos elementos.</p>
         <p class="warn">El detalle que sorprende a todo el mundo: <code>subList</code> <b>no copia nada</b>. Devuelve una <b>vista</b> conectada a la lista original. Si modificas la porción, estás modificando la lista grande; y si cambias el tamaño de la lista grande, la porción deja de funcionar y lanza una excepción.</p>
         <pre class="mini">List&lt;String&gt; trozo = lista.subList(1, 3);   // vista
trozo.set(0, "X");                           // ¡cambia también lista!

List&lt;String&gt; copia = new ArrayList&lt;&gt;(lista.subList(1, 3));   // copia de verdad</pre>
         <p>Si lo que quieres es un trozo independiente, envuelve la vista en un <code>ArrayList</code> nuevo, como en la segunda línea.</p>`,
      log:["subList(1,3):[Go, Java]"] },

    { t:"Copiar, unir y comparar", file:"Operaciones", lines:[44,45,46,50,51,52,55,56,57,58,61,62], view:"split", panel:"console", tree:6,
      n:"Copiar una lista se hace con el constructor; unir, con addAll; comparar, con equals. Y equals en listas también mira el orden.",
      h:`<div class="cols">
           <div class="box"><h4>Copiar</h4>
             <p>El <b>constructor copia</b>: <code>new ArrayList&lt;&gt;(otra)</code>. Crea una lista nueva con los mismos elementos.</p>
             <p class="s">También existe <code>clone()</code>, pero devuelve <code>Object</code> y hay que convertir; el constructor es más limpio.</p></div>
           <div class="box"><h4>Unir</h4>
             <p><code>a.addAll(b)</code> añade al final de <b>a</b> todo lo que hay en <b>b</b>. Fíjate en que modifica <code>a</code>: si no quieres tocarla, copia primero.</p></div>
         </div>
         <p>Para comparar dos listas está <code>equals</code>, que devuelve <code>true</code> si tienen los mismos elementos <b>en el mismo orden</b>. Por eso en la ejecución, en cuanto le damos la vuelta a una de las dos, el resultado pasa a <code>false</code> aunque el contenido sea idéntico.</p>
         <p class="warn">Aquí está la diferencia con los mapas y los conjuntos: en ellos <code>equals</code> <b>no mira el orden</b>, porque no tienen orden. En una lista, sí.</p>
         <p class="note">Una copia de lista es <b>superficial</b>: duplica la lista, no los objetos que contiene. Las dos listas apuntan a los mismos objetos. Con cadenas y números da igual porque son inmutables, pero tenlo presente cuando guardes objetos tuyos.</p>`,
      log:["Copia:       [C, Go, Java, Kotlin, Python, Rust]",
           "Original:    [C, Go, Java, Kotlin, Python]",
           "Unidas:      11 elementos",
           "¿Iguales?    true",
           "Tras girar:  false",
           "¿Vacía?      true · size: 0"] },

    { t:"Repaso: la lista entera de un vistazo", view:"split", panel:"tabla", tabla:"opslista", tree:6,
      n:"Esta tabla es la chuleta: a la izquierda lo que quieres hacer, a la derecha con qué se hace.",
      h:`<p>Guárdate esta tabla. Cada fila responde a una pregunta del tipo «¿y cómo hago para…?», que es exactamente como se plantean los ejercicios del boletín de <code>ArrayList</code>.</p>
         <p>Tres cosas que conviene no mezclar:</p>
         <ul>
           <li>Lo que está en <code>Collections</code> (ordenar, invertir, mezclar, intercambiar) frente a lo que está en la propia lista (<code>addAll</code>, <code>subList</code>, <code>equals</code>, <code>clear</code>).</li>
           <li><code>clear()</code> vacía la lista pero el objeto sigue existiendo; <code>lista = null</code> es otra cosa muy distinta.</li>
           <li><code>isEmpty()</code> se lee mejor que <code>size() == 0</code>, y es lo que se espera que uses.</li>
         </ul>`,
      q:{q:"Si copias una lista con el constructor y luego ordenas la copia, ¿se ordena también la original?",
         a:"No. El constructor copia crea una lista nueva con sus propias posiciones, así que ordenarla no afecta a la original. Sí serían los mismos objetos los que están dentro, pero ordenar solo cambia el orden de las referencias en la lista copia."} }
  ]},

  { id:"s72", title:"Lo mismo, con mapas", steps:[

    { t:"Buscar por valor, no por clave", file:"OperacionesMapa", lines:[21,24,25,26,27], view:"split", panel:"console", tree:6,
      n:"Un mapa está diseñado para buscar por clave. Buscar por valor es posible, pero cuesta: hay que recorrerlo entero.",
      h:`<p>Toda la gracia de un mapa es encontrar por clave de forma inmediata. Buscar por <b>valor</b> va a contrapelo, y se nota:</p>
         <ul>
           <li><code>containsValue(v)</code> te dice <b>si</b> ese valor está en algún sitio, pero no en cuál. Y para averiguarlo recorre el mapa entero por dentro.</li>
           <li>Si lo que quieres es <b>qué claves</b> tienen ese valor, no hay atajo: recorres <code>entrySet()</code> y vas comparando con <code>getValue()</code>.</li>
         </ul>
         <p>Y como varias claves pueden compartir valor, lo normal es que la respuesta sean <b>varias</b> claves, no una, igual que en el ejemplo con el 500.</p>
         <p class="warn">Si comparas valores que son objetos (cadenas, por ejemplo) usa <code>equals</code>, no <code>==</code>. En el ejemplo funciona el <code>==</code> porque los enteros pequeños están cacheados por el autoboxing, pero es una trampa: con 500 ya no sería fiable. Lo correcto es <code>e.getValue().equals(500)</code>.</p>`,
      log:["Original:  {tuercas=320, arandelas=500, tornillos=500}",
           "¿Hay 320?  true",
           "Con 500:   arandelas tornillos "] },

    { t:"Copiar, unir, comparar e intercambiar", file:"OperacionesMapa", lines:[33,35,36,37,41,44,45,46,47], view:"split", panel:"console", tree:6,
      n:"Las mismas cuatro operaciones que en las listas, con las diferencias propias de trabajar con claves.",
      h:`<p>El esquema se repite, con matices:</p>
         <ul>
           <li><b>Copiar</b>: <code>new HashMap&lt;&gt;(otro)</code>, igual que en las listas.</li>
           <li><b>Unir</b>: <code>a.putAll(b)</code>. Ojo, porque si una clave está en los dos mapas, <b>gana la de b</b> y la de a se pierde sin avisar.</li>
           <li><b>Comparar</b>: <code>equals</code> compara las parejas clave-valor <b>sin mirar el orden</b>, porque un HashMap no tiene orden. Aquí sí que no hay sorpresas como en las listas.</li>
           <li><b>Intercambiar los valores de dos claves</b>: no hay método. Es el intercambio clásico con variable auxiliar, pero con <code>get</code> y <code>put</code> en lugar de corchetes.</li>
         </ul>
         <pre class="mini">int aux = stock.get("tornillos");
stock.put("tornillos", stock.get("tuercas"));
stock.put("tuercas", aux);</pre>
         <p class="note">Recuerda que <code>put</code> sobre una clave que ya existe <b>no añade</b>: sustituye. Eso es justo lo que hace que el intercambio funcione.</p>`,
      log:["Copia:     {tuercas=320, arandelas=500, tornillos=500, clavos=1000}",
           "Original:  {tuercas=320, arandelas=500, tornillos=500}",
           "¿Iguales?  true",
           "Cambiados: {tuercas=500, arandelas=500, tornillos=320}"] },

    { t:"Invertir claves y valores", file:"OperacionesMapa", lines:[50,52,54], view:"split", panel:"console", tree:6,
      n:"Darle la vuelta a un mapa es fácil de escribir, pero tiene una trampa que conviene ver en la ejecución.",
      h:`<p>Invertir un mapa es construir uno nuevo donde el valor pasa a ser la clave. El bucle es de tres líneas:</p>
         <pre class="mini">for (Map.Entry&lt;String, Integer&gt; e : stock.entrySet()) {
    invertido.put(e.getValue(), e.getKey());
}</pre>
         <p class="warn">Mira bien la ejecución. El mapa de partida tiene <b>tres</b> parejas y el invertido solo <b>dos</b>. ¿Por qué? Porque dos claves distintas compartían el valor 500, y al invertir las dos quieren ser la clave 500: la segunda machaca a la primera.</p>
         <p>Esto no es un fallo de Java, es una consecuencia de las reglas: los <b>valores pueden repetirse, las claves no</b>. Si al invertir hay valores duplicados, pierdes información.</p>
         <p class="note">Fíjate también en que cambia el tipo: de <code>Map&lt;String, Integer&gt;</code> pasas a <code>Map&lt;Integer, String&gt;</code>. El mapa invertido es un objeto nuevo, con otro tipo.</p>`,
      q:{q:"Si quisieras invertir el mapa sin perder parejas cuando hay valores repetidos, ¿qué tipo necesitaría el mapa invertido?",
         a:"Uno en el que cada clave guarde varias cosas: un Map<Integer, List<String>>. En lugar de un put directo, para cada valor recuperas su lista (creándola la primera vez) y le añades la clave."},
      log:["Invertido: {320=tornillos, 500=arandelas}"] },

    { t:"TreeMap: el mapa que sí está ordenado", file:"OperacionesMapa", lines:[57,58,61,62,63], view:"split", panel:"console", tree:6,
      n:"Para ordenar un mapa por clave no hay que ordenar nada: basta con volcarlo en un TreeMap.",
      h:`<p>Un <code>HashMap</code> no tiene orden, y el que ves al imprimirlo es casualidad del cálculo interno. Cuando necesitas las claves ordenadas, la solución no es ordenar el HashMap, es <b>usar otra implementación</b>:</p>
         <pre class="mini">Map&lt;String, Integer&gt; ordenado = new TreeMap&lt;&gt;(stock);</pre>
         <p>Esa única línea construye un mapa nuevo con las mismas parejas, pero mantenidas en orden de clave. Es la respuesta al «ordena los registros por su identificador» que te vas a encontrar en los ejercicios.</p>
         <p>Y por ser ordenado, un <code>TreeMap</code> sabe hacer cosas que un <code>HashMap</code> no puede:</p>
         <ul>
           <li><code>firstKey()</code> y <code>lastKey()</code> — la primera y la última clave.</li>
           <li><code>headMap(k)</code> — las claves anteriores a k. <code>tailMap(k)</code> — de k en adelante. <code>subMap(a, b)</code> — las de en medio.</li>
         </ul>
         <p class="note">Mismo trato para los conjuntos: <code>TreeSet</code> es a <code>HashSet</code> lo que <code>TreeMap</code> a <code>HashMap</code>. A cambio de mantener el orden, las operaciones son algo más lentas; con los tamaños de clase no lo vas a notar.</p>`,
      log:["Ordenado:  {arandelas=500, tornillos=320, tuercas=500}",
           "Primera:   arandelas · última: tuercas",
           "Submapa:   {arandelas=500}"] },

    { t:"Repaso: el mapa entero de un vistazo", view:"split", panel:"tabla", tabla:"opsmapa", tree:6,
      n:"La chuleta equivalente para mapas.",
      h:`<p>La misma idea que la tabla de listas, adaptada a que aquí no hay posiciones.</p>
         <p>Si tuvieras que quedarte con tres ideas de esta sección:</p>
         <ul>
           <li>Por <b>clave</b> todo es inmediato; por <b>valor</b> todo obliga a recorrer.</li>
           <li><code>put</code> sobre una clave existente <b>sustituye</b>, y de ahí vienen tanto el truco del intercambio como el problema de la inversión.</li>
           <li>Para tener orden no se ordena: se cambia de implementación a <code>TreeMap</code>.</li>
         </ul>` }
  ]}
]},

/* ============================ 8. ESTRUCTURAS PARALELAS ============================ */
{ id:"c8", title:"8. Estructuras paralelas", sections:[

  { id:"s81", title:"Dos listas, un solo índice", steps:[

    { t:"El problema: un objeto que todavía no sabes crear", view:"teoria", tree:7,
      n:"Muchas veces tienes que guardar dos datos de la misma cosa. Lo ideal sería una clase, pero esa herramienta llega en la unidad siguiente.",
      h:`<p>Imagina que quieres guardar ciudades <b>con</b> su población. Son dos datos de una misma cosa, y lo natural sería una clase <code>Ciudad</code> con dos atributos. Pero las clases son el tema de la unidad 5, así que de momento hay que apañarse con lo que tienes.</p>
         <p>La solución es usar <b>dos colecciones a la vez</b>, acordando que la posición de una se corresponde con la posición de la otra:</p>
         <pre class="mini">List&lt;String&gt;  ciudades   = new ArrayList&lt;&gt;();
List&lt;Integer&gt; habitantes = new ArrayList&lt;&gt;();</pre>
         <table class="grid">
           <tr><th>Índice</th><th>ciudades</th><th>habitantes</th></tr>
           <tr><td>0</td><td>"Sagunto"</td><td>66000</td></tr>
           <tr><td>1</td><td>"Valencia"</td><td>800000</td></tr>
           <tr><td>2</td><td>"Teruel"</td><td>35000</td></tr>
         </table>
         <p>A eso se le llama <b>listas paralelas</b>. Funciona, se usa mucho, y tiene un problema serio que verás en dos pantallas.</p>
         <p class="note">Que esto sea un apaño no significa que sea inútil: entender por qué las listas paralelas son frágiles es la mejor manera de entender para qué sirven las clases cuando lleguen.</p>` },

    { t:"La primera lista", file:"Paralelas", lines:[19,20,21,22], view:"split", panel:"col", col:"par_ciudades", tree:7,
      n:"Esta es la lista de ciudades. Por sí sola no dice nada de la población.",
      h:`<p>El método <code>alta</code> es la pieza fundamental de todo programa con estructuras paralelas, y es casi trivial:</p>
         <pre class="mini">public static void alta(String ciudad, int poblacion) {
    ciudades.add(ciudad);
    habitantes.add(poblacion);
}</pre>
         <p>Dos líneas, siempre juntas y siempre en el mismo orden. La regla de oro: <b>nunca se añade a una sola de las listas</b>. Si en todo el programa las altas pasan por este método, la correspondencia no se puede romper por un descuido.</p>
         <p class="note">Esto ya es modularizar: no es trocear por trocear, es meter en un método aquello que siempre tiene que ocurrir junto, para no poder olvidarte de la mitad.</p>` },

    { t:"La lista gemela", file:"Paralelas", lines:[38,39,40], view:"split", panel:"col", col:"par_habitantes", tree:7,
      n:"Y esta es la segunda. El vínculo entre las dos es solo el índice: nada en el código lo declara.",
      h:`<p>Aquí está lo delicado: el vínculo entre las dos listas <b>no existe en el código</b>. No hay ninguna declaración que diga «estas dos van juntas». Vive únicamente en tu cabeza y en el acuerdo de respetar siempre el índice.</p>
         <p>De ahí salen dos consecuencias prácticas:</p>
         <ul>
           <li>Se busca en una lista y se usa el resultado en la otra. <code>indexOf</code> sobre <code>ciudades</code> te da la posición; con esa posición haces <code>get</code> en <code>habitantes</code>.</li>
           <li>Conviene un método que compruebe el <b>invariante</b>: que las dos listas tienen el mismo tamaño. Es la red de seguridad.</li>
         </ul>
         <pre class="mini">public static int habitantesDe(String ciudad) {
    int pos = buscar(ciudad);
    return pos == -1 ? -1 : habitantes.get(pos);
}</pre>
         <p class="warn">Fíjate en el <code>pos == -1</code>. Si la ciudad no está, <code>indexOf</code> devuelve <code>-1</code>, y si le pasas ese <code>-1</code> a <code>get</code> te llevas una <code>IndexOutOfBoundsException</code>. Comprobarlo no es opcional.</p>`,
      log:["---","0. Sagunto        66.000","1. Valencia      800.000","2. Teruel         35.000",
           "Valencia está en la posición 1","Teruel tiene 35000 habitantes"] },

    { t:"Lo que pasa cuando se te olvida la otra", file:"ParalelasMal", lines:[22,25,26,29], view:"split", panel:"col", col:"par_rota", tree:7,
      n:"Este programa borra de una lista y no de la otra. No da ningún error, y ese es justamente el problema.",
      h:`<p>Una sola línea mal puesta:</p>
         <pre class="mini">ciudades.remove(0);   // y nos olvidamos de habitantes.remove(0)</pre>
         <p>Mira la consola. El programa <b>no se rompe</b>. Imprime tan tranquilo que Valencia tiene 66.000 habitantes y Teruel 800.000, que es lo que le tocaba a Sagunto y a Valencia. Los datos están desplazados un puesto y nadie avisa.</p>
         <p class="warn">Este es el fallo característico de las estructuras paralelas, y es peligroso precisamente porque <b>no lanza ninguna excepción</b>. Un error que revienta se arregla; un error que da resultados plausibles se queda meses en el programa.</p>
         <p>Las dos defensas, las dos de diseño y no de código:</p>
         <ul>
           <li>Que todas las altas y bajas pasen por un método, nunca sueltas por el programa.</li>
           <li>Un método <code>estanSincronizadas()</code> que compare los tamaños, para comprobarlo mientras depuras.</li>
         </ul>`,
      log:["Valencia: 66000","Teruel: 800000","ciudades: 2 · habitantes: 3"] },

    { t:"La baja: buscar una vez, borrar dos", file:"Paralelas", lines:[44,45,46,50,51], view:"split", panel:"console", tree:7,
      n:"Eliminar es el momento de más riesgo, y tiene además una trampa de sobrecarga con los enteros.",
      h:`<p>Borrar correctamente son tres pasos: buscar la posición, comprobar que existe y borrar <b>la misma posición</b> en las dos listas.</p>
         <pre class="mini">int pos = buscar(ciudad);
if (pos == -1) { ... return; }
ciudades.remove(pos);
habitantes.remove(pos);</pre>
         <p class="warn">Trampa clásica en <code>habitantes.remove(pos)</code>. En una <code>List&lt;Integer&gt;</code> conviven dos <code>remove</code> sobrecargados: <code>remove(int)</code> borra por <b>posición</b> y <code>remove(Object)</code> borra por <b>valor</b>. Como <code>pos</code> es un <code>int</code>, se elige la primera, que es la que queremos. Pero si escribieras <code>remove(Integer.valueOf(66000))</code> estarías borrando por valor. El mismo nombre, dos comportamientos.</p>
         <p>Si el programa tiene que borrar <b>mientras recorre</b>, entonces nada de <code>remove</code> dentro de un <code>for</code>: ahí es donde entra el <code>Iterator</code> del capítulo 6, que es también lo que piden los boletines.</p>`,
      log:["---","0. Sagunto        66.000","1. Teruel         35.000"] },

    { t:"Ordenar sin romper la correspondencia", file:"Paralelas", lines:[64,65,66,70,71], view:"split", panel:"console", tree:7,
      n:"Collections.sort no sirve aquí: ordenaría una lista y dejaría la otra como estaba. La clave es intercambiar siempre en las dos.",
      h:`<p>Este es el punto difícil de verdad. <code>Collections.sort(habitantes)</code> ordena los números… y deja los nombres donde estaban. Resultado: las dos listas quedan desincronizadas del todo.</p>
         <p>La solución pasa por un método que haga el intercambio <b>en las dos a la vez</b>:</p>
         <pre class="mini">public static void intercambiar(int i, int j) {
    Collections.swap(ciudades, i, j);
    Collections.swap(habitantes, i, j);
}</pre>
         <p>Y con eso ya está resuelto el problema de fondo, porque <b>cualquier algoritmo de ordenación que conozcas sirve</b>: burbuja, selección, inserción. Todos funcionan comparando dos elementos y, si están en el orden equivocado, intercambiándolos. Lo único que cambia es que ahora cada intercambio mueve <b>dos</b> listas en lugar de una.</p>
         <ul>
           <li>Compara por la lista que marca el criterio (<code>habitantes</code> si ordenas por población).</li>
           <li>Cuando toque intercambiar, llama a <code>intercambiar(i, j)</code> y no a <code>swap</code> suelto.</li>
         </ul>
         <p class="note">Hay otra vía: construir una lista de índices, ordenarla según el criterio y luego reconstruir. Es más eficiente, pero bastante más difícil de leer. Con los tamaños de clase, la burbuja con intercambio doble es la opción sensata.</p>`,
      q:{q:"¿Por qué el intercambio tiene que hacerse en las dos listas y no basta con ordenar una y luego la otra?",
         a:"Porque el dato que empareja los dos valores es la posición, no el valor en sí. Si ordenas cada lista por su cuenta, cada una encuentra su propio orden y las parejas se deshacen: la ciudad de la posición 0 ya no tiene por qué ser la dueña de la población de la posición 0."},
      log:["---","0. Teruel         35.000","1. Sagunto        66.000","¿Siguen sincronizadas? true"] }
  ]},

  { id:"s82", title:"Mapas paralelos: la versión robusta", steps:[

    { t:"Compartir la clave en vez de la posición", file:"ParalelasMapa", lines:[18,19,20,46,50,51], view:"split", panel:"col", col:"par_mapa_t", tree:7,
      n:"Si en lugar de dos listas usas dos mapas con la misma clave, buena parte de la fragilidad desaparece.",
      h:`<p>La misma idea, cambiando el pegamento: en vez de emparejar por <b>posición</b>, se empareja por <b>clave</b>.</p>
         <pre class="mini">Map&lt;Integer, String&gt; titulos = new HashMap&lt;&gt;();
Map&lt;Integer, String&gt; generos = new HashMap&lt;&gt;();</pre>
         <p>Y eso arregla el problema grande, porque <b>una clave no se desplaza</b>. Si borras la pareja 102 de un mapa y te olvidas del otro, la 101 y la 103 siguen apuntando a lo correcto: el fallo afecta a un registro, no corrompe todos los demás.</p>
         <p>En el alta merece la pena comprobar que la clave no existía:</p>
         <pre class="mini">if (t.containsKey(id)) { ... return; }
t.put(id, titulo);
g.put(id, genero);</pre>
         <p class="warn">Sin ese <code>containsKey</code>, un <code>put</code> con una clave repetida <b>machaca en silencio</b> el registro anterior. En un programa de altas eso es un alta que te come un dato.</p>` },

    { t:"El segundo mapa y la búsqueda cruzada", file:"ParalelasMapa", lines:[25,26,27,28,38], view:"split", panel:"col", col:"par_mapa_g", tree:7,
      n:"Con dos mapas, buscar por el dato del segundo y mostrar el del primero es el cruce típico.",
      h:`<p>La consulta que se repite en todos los ejercicios de este tipo es: <i>dame los registros cuyo segundo dato valga tal</i>. Con dos mapas sale directa:</p>
         <pre class="mini">for (Map.Entry&lt;Integer, String&gt; e : generos.entrySet()) {
    if (e.getValue().equals("Poesía")) {
        System.out.print(titulos.get(e.getKey()) + " ");
    }
}</pre>
         <p>Se recorre el mapa donde está el criterio, y con la clave de cada coincidencia se consulta el otro mapa. Dos mapas, una sola clave.</p>
         <p>Y como la clave es común, el invariante también es más fino que con las listas: en vez de comparar tamaños, puedes comparar los <b>conjuntos de claves</b>.</p>
         <pre class="mini">titulos.keySet().equals(generos.keySet())</pre>
         <p class="note">Ahí tienes juntas tres cosas de esta unidad: <code>keySet()</code> devuelve un <code>Set</code>, los <code>Set</code> no tienen orden, y <code>equals</code> entre conjuntos compara el contenido sin mirar el orden. Por eso funciona.</p>`,
      log:["101 · El Quijote   Novela","102 · Antología    Poesía","103 · Rayuela      Novela",
           "De poesía: Antología ","¿Sincronizados? true"] },

    { t:"Mostrar ordenado por identificador", file:"ParalelasMapa", lines:[55,56], view:"split", panel:"console", tree:7,
      n:"Y para listar ordenado por clave, ya sabes: TreeMap.",
      h:`<p>Un <code>HashMap</code> saca las claves en el orden que le conviene. Para listar por identificador, el truco es el del capítulo anterior:</p>
         <pre class="mini">for (Integer id : new TreeMap&lt;&gt;(titulos).keySet()) {
    System.out.printf("%d · %-12s %s%n", id, titulos.get(id), generos.get(id));
}</pre>
         <p>El <code>TreeMap</code> no se guarda en ningún sitio: se usa solo para obtener las claves ordenadas, y con cada clave se consultan los dos mapas.</p>
         <p>Fíjate también en el <code>printf</code>. <code>%-12s</code> reserva 12 caracteres alineando a la izquierda, que es lo que hace que las columnas queden rectas. Lo tienes al detalle en el anexo de formato.</p>
         <p class="note">Si el programa tiene que mostrar ordenado <b>siempre</b>, lo lógico es declarar los mapas directamente como <code>TreeMap</code> y dejar de convertir. Convertir cada vez solo compensa si la mayoría de las operaciones son búsquedas por clave y el listado ordenado es ocasional.</p>`,
      log:["Por ID: {101=El Quijote, 103=Rayuela}"] },

    { t:"Una opción, un método", file:"MenuEsqueleto", lines:[18,19,20,21,22,23,24,25,26,27,28,29,30,31,33], view:"split", panel:"console", tree:7,
      n:"El esqueleto de un programa con menú. Modularizar no es trocear por trocear: es que cada opción del menú sea un método.",
      h:`<p>Los dos programas obligatorios piden explícitamente modularizar. Y modularizar aquí tiene una traducción muy concreta: <b>cada opción del menú llama a un método y nada más</b>. El <code>switch</code> reparte; el trabajo está en los métodos.</p>
         <pre class="mini">case 1 -&gt; alta();
case 2 -&gt; listar();
case 3 -&gt; modificar();</pre>
         <p>Si dentro de un <code>case</code> hay veinte líneas, es que falta un método. Aparte de las opciones, hay dos tipos de método que casi siempre merece la pena sacar:</p>
         <ul>
           <li><b>Entrada robusta</b>: un <code>leerEntero</code> que no se rompa si el usuario teclea letras. Mira cómo usa <code>hasNextInt()</code> antes de leer, y el <code>sc.nextLine()</code> que consume el salto de línea pendiente, origen del clásico «se me salta la lectura del nombre».</li>
           <li><b>Comprobaciones repetidas</b>: un <code>hayDatos()</code> que avise si la colección está vacía. Lo vas a necesitar en casi todas las opciones.</li>
         </ul>
         <p class="note">Este esqueleto está a propósito con los cuerpos vacíos y un <code>TODO</code>. Cópialo, cámbiale las opciones por las que pida tu enunciado y ve rellenando de uno en uno: con cada método terminado tienes un programa que compila y se puede probar.</p>` }
  ]}
]},

/* ============================ 9. LOS EJERCICIOS ============================ */
{ id:"c9", title:"9. Los ejercicios de la unidad", sections:[
  { id:"s91", title:"Qué se pide y con qué se hace", steps:[

    { t:"Los cuatro boletines", view:"split", panel:"tabla", tabla:"entrega4", tree:8,
      n:"Un mapa de qué técnica de la unidad toca en cada boletín. El enunciado manda: esto es solo la orientación.",
      h:`<p>Los boletines de la unidad son cuatro y van de menos a más. Los dos primeros son de puntería: cada ejercicio practica <b>una</b> operación de las tablas del capítulo 7. Los dos últimos ya son programas completos, con menú, y ahí es donde entran las estructuras paralelas del capítulo 8.</p>
         <p>Dos indicaciones que aparecen en los enunciados y conviene tomarse en serio:</p>
         <ul>
           <li><b>«Trata de utilizar siempre que puedas Iterator»</b>. No es un capricho: es la única forma correcta de eliminar mientras recorres, y es lo que te ahorra la <code>ConcurrentModificationException</code> del capítulo 6.</li>
           <li><b>«Debes modularizar todo lo que puedas el programa»</b>. Una opción, un método, como en la pantalla anterior.</li>
         </ul>
         <p class="warn">Antes de escribir nada, decide <b>qué estructura</b> usas y por qué. La mitad de las dificultades de estos ejercicios vienen de elegir una lista donde pedía un mapa, o al revés. Vuelve a la tabla «Cómo elegir» del capítulo 2 si tienes dudas.</p>` },

    { t:"Combinar una colección con una matriz", view:"teoria", tree:8,
      n:"El boletín avanzado mezcla un ArrayList con una matriz de dos dimensiones. Son dos cosas de unidades distintas trabajando juntas.",
      h:`<p>Uno de los ejercicios avanzados pide algo que no habías visto hasta ahora: usar a la vez una <b>colección</b> y una <b>matriz</b>. Los datos numéricos van en un <code>ArrayList&lt;Integer&gt;</code> y los nombres en una matriz <code>String[12][3]</code>, con una fila por mes y una columna por idioma.</p>
         <p>No hay ninguna técnica nueva, solo hay que tener clara la correspondencia:</p>
         <table class="grid">
           <tr><th>Estructura</th><th>Qué guarda</th><th>Cómo se accede</th></tr>
           <tr><td>ArrayList&lt;Integer&gt;</td><td>un valor por mes</td><td>lista.get(i)</td></tr>
           <tr><td>String[12][3]</td><td>el nombre del mes i en el idioma j</td><td>meses[i][j]</td></tr>
         </table>
         <p>Es otra vez el emparejamiento por índice del capítulo 8: la fila <code>i</code> de la matriz describe el mismo mes que la posición <code>i</code> de la lista. La diferencia es que la matriz tiene <b>tamaño fijo</b> (12 meses son 12 meses) mientras que la lista puede crecer, y por eso se eligen estructuras distintas para cada cosa.</p>
         <p>Para la parte de dibujar en consola, lo que necesitas está en el anexo de formato decimal y en el <code>printf</code>:</p>
         <ul>
           <li><code>%-10s</code> alinea texto a la izquierda en un ancho fijo; <code>%3d</code> alinea números a la derecha. Eso es lo que mantiene las columnas rectas.</li>
           <li>Para una barra proporcional, <code>"*".repeat(n)</code> construye la cadena de golpe; también vale <code>Collections.nCopies</code> y un bucle.</li>
           <li>Para la versión vertical hay que recorrer por <b>filas de altura</b>, no por meses: se pinta la línea de arriba del todo, luego la siguiente, y en cada una se mira qué meses llegan hasta ahí.</li>
           <li><code>substring(0, 3)</code> te da las tres primeras letras de cada mes para la cabecera.</li>
         </ul>
         <p class="note">Empieza por la versión horizontal, que es un bucle sencillo, y solo cuando funcione pasa a la vertical. La vertical obliga a darle la vuelta a los bucles, y es mucho más fácil de pensar cuando ya tienes los datos bien cargados y comprobados.</p>` }
  ]}
]},

{ id:"c10", title:"Anexos", sections:[

  { id:"sA1", title:"Anexo I · Excepciones", steps:[

    { t:"Qué es una excepción", file:"Excepciones@0", lines:[7,8,10,12,14], view:"split", panel:"console", run:true, tree:8,
      log:["ANTES DE HACER LA DIVISIÓN",
           "err|Exception in thread \"main\" java.lang.ArithmeticException: / by zero",
           "err|    at com.ies.dinamicas.anexos.Excepciones.main(Excepciones.java:12)",
           "",
           "inf|Process finished with exit code 1"],
      n:"En Java, los errores en tiempo de ejecución se denominan excepciones. Mira la consola: la primera instrucción se ejecuta perfectamente, pero al llegar a la segunda se produce una ArithmeticException y se detiene la ejecución del programa. La tercera no llega a ejecutarse nunca.",
      h:`<p>Los errores en tiempo de ejecución se denominan <b>excepciones</b>, y ocurren cuando se produce un error en alguna de las instrucciones: una división entre cero, un objeto que es <code>null</code> y no puede serlo, un fichero que no se abre correctamente…</p>
         <p>Cuando se produce una excepción, Java <b>crea un objeto</b> de una determinada clase según el tipo de error, que mantiene la información sobre lo ocurrido y proporciona los métodos necesarios para obtenerla.</p>
         <p>Tenemos tres instrucciones. La primera se ejecuta, la segunda lanza la excepción y la tercera <b>no llega nunca</b>.</p>
         <p class="note">En lo referente a las excepciones hay que decir que <b>se aprenden a base de experiencia</b>, de encontrártelas y de saber solucionarlas. Es casi imposible aprenderse todas las que hay.</p>` },

    { t:"La jerarquía de Throwable", view:"jer", panel:"jer", jer:"excepciones", tree:8,
      n:"Las clases de las excepciones tienen como clase padre la clase Throwable, por tanto se mantiene una jerarquía. Hay muchísimas más de las que se muestran aquí.",
      q:{q:"¿Por qué el compilador te obliga a capturar ParseException y no NullPointerException?",
         a:"Porque ParseException es checked: hereda de Exception pero no de RuntimeException, y Java entiende que es un fallo previsible que debes gestionar. Un NullPointerException puede saltar en casi cualquier línea; obligarte a capturarlo en todas sería inviable."},
      h:`<p>La distinción que de verdad importa en el día a día:</p>
         <div class="cols">
           <div class="box"><h4>Checked</h4><p>El compilador <b>te obliga</b> a gestionarlas, con <code>try-catch</code> o declarando <code>throws</code>.</p><p class="s">IOException, ParseException, SQLException.</p></div>
           <div class="box"><h4>Unchecked</h4><p>Heredan de <code>RuntimeException</code>. El compilador no dice nada; saltan en ejecución.</p><p class="s">NullPointerException, ArithmeticException, IndexOutOfBoundsException.</p></div>
         </div>
         <p>Las <i>unchecked</i> suelen ser <b>errores de programación</b>: lo correcto casi nunca es capturarlas, sino arreglar el código que las provoca. Las <i>checked</i> son situaciones previsibles del mundo real: el fichero no está, la fecha viene mal escrita.</p>` },

    { t:"try, catch y finally", file:"Excepciones@1", lines:[12,13,14,16,17,18,20,21,22,24,25,26,27], view:"split", panel:"console", run:true, tree:8,
      log:["ANTES DE HACER LA DIVISIÓN",
           "Error aritmético: / by zero",
           "Fin del intento de división",
           "DESPUÉS DE HACER LA DIVISIÓN",
           "",
           "inf|Process finished with exit code 0"],
      n:"Java nos permite hacer un control de las excepciones para que el programa no se pare inesperadamente. Para ello tenemos la estructura try, catch y finally. Mira la consola: ahora sí se ejecutan las tres instrucciones.",
      h:`<p>Primero se ejecuta el bloque <code>try</code>; si se produce una excepción se ejecuta el <code>catch</code>, y por último el <code>finally</code>. Se puede omitir el <code>catch</code> o el <code>finally</code>, <b>pero no ambos</b>.</p>
         <p>Dentro de una misma estructura podemos definir <b>todas las excepciones que queramos</b>, encadenando bloques <code>catch</code>. Aquí se capturan dos: la aritmética y la de referencia nula.</p>
         <p>El objeto <code>ex</code> que recibe el <code>catch</code> trae la información del error. <code>ex.getMessage()</code> devuelve el mensaje, y <code>ex.printStackTrace()</code> imprime la traza completa.</p>
         <p class="warn">Un <code>catch</code> vacío es de las peores cosas que se pueden escribir: el programa sigue como si nada mientras el error se pierde en silencio. Si no sabes qué hacer con la excepción, al menos imprímela.</p>
         <p class="note">Ojo con el orden de los <code>catch</code>: van de la excepción <b>más concreta a la más general</b>. Si pones <code>catch (Exception e)</code> el primero, se lo traga todo y los demás ni se compilan.</p>` }
  ]},

  { id:"sA2", title:"Anexo II · Fechas", steps:[

    { t:"Date y Calendar", file:"Fechas", lines:[12,13,14,16,17,18,19,20,21], view:"split", panel:"console", run:true, tree:8,
      log:["Thu Dec 17 18:56:09 CET 2026",
           "Formato 1: 06:56:09 p. m.",
           "Formato 2: 17 de diciembre de 2026. 18:56:09 CET",
           "Formato 3: jueves 12 17 2026",
           "La fecha introducida es anterior",
           "Fecha introducida: 20-08-2017",
           "",
           "inf|Process finished with exit code 0"],
      n:"Para trabajar con fechas usamos la clase Date. Si queremos crear un objeto Date con una fecha distinta a la actual, debemos usar la clase Calendar, ya que los métodos de Date que hacían eso están obsoletos.",
      q:{q:"fechaCalendar.set(2019, 2, 5) ¿qué fecha crea?",
         a:"El 5 de marzo de 2019, no el 5 de febrero. En Calendar los meses empiezan en 0, así que el 2 es el tercer mes. Es una de las rarezas más conocidas de esta API."},
      h:`<p>Un objeto <code>Date</code> recién creado guarda la fecha y la hora actuales, y al imprimirlo sale en el formato predeterminado.</p>
         <pre class="mini">Calendar fechaCalendar = Calendar.getInstance();
fechaCalendar.set(2019, 2, 5);
Date fecha = fechaCalendar.getTime();</pre>
         <p class="warn">En <code>Calendar</code>, <b>los meses empiezan en 0</b>: enero es 0 y diciembre es 11. Es origen de errores constantes.</p>
         <p class="note">Nota de actualidad: <code>Date</code> y <code>Calendar</code> son la API antigua. Desde Java 8 existe <code>java.time</code> (<code>LocalDate</code>, <code>LocalDateTime</code>, <code>DateTimeFormatter</code>), que es más clara y donde los meses sí van del 1 al 12. Conviene conocer <code>Date</code> porque está en todo el código existente, pero en proyectos nuevos se usa <code>java.time</code>.</p>` },

    { t:"Formatear y comparar", view:"split", panel:"tabla", tabla:"fechas", file:"Fechas", lines:[23,24,25,26,27,29,30,31,33,34,35,36,37,38,39,40], tree:8,
      n:"Si queremos mostrar la fecha de otra forma hay que definir el formato con la clase SimpleDateFormat. Y para comparar fechas, el método compareTo devuelve un número negativo si la fecha es anterior, positivo si es posterior y cero si son iguales.",
      h:`<p>Para incluir <b>texto literal</b> dentro del formato hay que ponerlo entre comillas simples: <code>'de'</code>.</p>
         <p class="warn">Presta especial atención a cómo formateas las horas. No es lo mismo <code>hh:mm:ss</code> que <code>HH:mm:ss</code>: con la <b>h minúscula</b> las horas van de 1 a 12, y con la <b>H mayúscula</b> van de 0 a 23. Con minúscula y sin la <code>a</code> del AM/PM, las seis de la tarde y las seis de la mañana salen idénticas.</p>
         <h4>compareTo</h4>
         <table class="tbl">
           <tr><th>Resultado</th><th>Significa</th></tr>
           <tr><td>negativo</td><td>La fecha es <b>anterior</b> (más antigua) a la del parámetro.</td></tr>
           <tr><td>positivo</td><td>La fecha es <b>posterior</b> (más reciente).</td></tr>
           <tr><td>cero</td><td>Son iguales.</td></tr>
         </table>
         <p>Este convenio —negativo, cero, positivo— no es de <code>Date</code>: es el de la interfaz <code>Comparable</code>, y lo comparten <code>String</code>, los números y cualquier clase tuya que la implemente. Es también lo que usa <code>Collections.sort</code> para ordenar.</p>` },

    { t:"parse: de texto a fecha", file:"Fechas", lines:[42,43,44,45,46,47,48,49], view:"split", panel:"teoria", tree:8,
      n:"SimpleDateFormat permite también el proceso contrario: crear un objeto Date a partir de una cadena de caracteres, siempre que cumpla con el formato definido. El método es parse y genera una excepción de tipo checked, así que hay que gestionarla.",
      h:`<p>Si el formato es <code>"dd-MM-yyyy"</code>, cualquier cadena del estilo <code>"24-01-2019"</code> permitirá crear objetos <code>Date</code>.</p>
         <p>El método <code>parse</code> genera una <code>ParseException</code> de tipo <b>checked</b>. Por ello, para que el programa compile, se deberá gestionar mediante <code>try-catch</code> o lanzarse usando <code>throws</code>. Aquí se juntan los dos anexos: el de fechas necesita el de excepciones.</p>
         <p class="warn">Hay una errata muy repetida en este punto, y conviene que la detectes: el patrón <code>"dd-mm-yyyy"</code> con <b>eme minúscula</b> no significa mes, significa <b>minutos</b>. Al formatear una fecha saldría el número de minutos donde esperabas el mes, y no da ningún error. El mes es <code>MM</code>.</p>` }
  ]},

  { id:"sA3", title:"Anexo III · Formato decimal", steps:[

    { t:"DecimalFormat", file:"Decimales", lines:[12,13,14,16,17,19,20,21,23,24,25,26], view:"split", panel:"tabla", tabla:"decimal", tree:8,
      n:"La clase DecimalFormat permite mostrar los números con el formato que queramos. Que quede claro: usar dos decimales no es algo que se haga con las variables. En el código se usa double con todos sus decimales, y lo único que se hace es darle formato a la hora de presentarlo.",
      q:{q:"Con la máscara \"#.##\", ¿qué imprime el número 1.2356?",
         a:"1,24. DecimalFormat es lo bastante listo como para redondear: mira la cifra siguiente a la última visible y, si es 5 o más, incrementa."},
      h:`<p>Antes de nada, que quede claro: usar dos decimales <b>no es algo que se haga con las variables o el código</b>. En el código se usa <code>double</code> o <code>float</code> con todos sus decimales, y lo único que se hace es darle formato a la hora de presentarlo en pantalla.</p>
         <div class="cols">
           <div class="box"><h4>#</h4><p>Representa una cifra <b>que puede faltar</b>. <code>####.##</code> con 3.43242 da <code>3,43</code>.</p></div>
           <div class="box"><h4>0</h4><p>Representa una cifra <b>que se rellena</b>. <code>0000.00</code> con 3.4 da <code>0003,40</code>.</p></div>
         </div>
         <p>Se pueden combinar: <code>#</code> en la parte entera y <code>0</code> en la decimal, para que salgan dos decimales aunque sean ceros pero sin rellenar por delante.</p>
         <p class="note">Una característica curiosa: si usas <code>%</code> en la máscara, el número <b>se multiplica automáticamente por 100</b> al presentarlo. Útil y sorprendente la primera vez.</p>` },

    { t:"Símbolos y reconstrucción", file:"Decimales", lines:[28,29,30,31,32,34,35,36,37,38,40,41,42,43], view:"split", panel:"console", run:true, tree:8,
      log:["3,43","0003,40","34,44%","1,23","1,24","3.4324","3.4324",
           "Reconstruido: 1234.5678",
           "",
           "inf|Process finished with exit code 0"],
      n:"DecimalFormat usa por defecto el formato del idioma que tengamos instalado: si el sistema está en español, la coma para los decimales y el punto para los miles. Con DecimalFormatSymbols se puede cambiar cada símbolo, o tomarlos prestados de otro idioma.",
      h:`<p>Dos formas de cambiar los símbolos:</p>
         <pre class="mini">// 1. Cambiar solo el que te interesa
DecimalFormatSymbols simbolos = new DecimalFormatSymbols();
simbolos.setDecimalSeparator('.');

// 2. Tomar prestados los de otro idioma
DecimalFormatSymbols ingles = DecimalFormatSymbols.getInstance(Locale.ENGLISH);</pre>
         <p class="warn">Ojo con la segunda: cambia <b>todo</b>, también cosas como la moneda (libras esterlinas en lugar de euros).</p>
         <p>El camino de vuelta es <code>parse</code>, que lanza <code>ParseException</code> igual que el de las fechas. Devuelve un <code>Number</code>, del que luego se saca el <code>doubleValue()</code>:</p>
         <pre class="mini">double valor = formateador.parse(texto).doubleValue();</pre>
         <p class="note">Esto es útil para leer lo que escribe un usuario «en formato humano»: <code>1.234,56</code> con separadores de miles no se lo traga <code>Double.parseDouble</code>, pero <code>DecimalFormat.parse</code> sí.</p>` }
  ]},

  { id:"sA4", title:"Anexo IV · Expresiones regulares", steps:[

    { t:"Describir un patrón", view:"split", panel:"tabla", tabla:"regex", file:"Regex", lines:[10,11,12], tree:8,
      n:"¿Tienen algo en común todos los números de DNI y de NIE? Los dos siguen un patrón que podría describirse como: una letra inicial opcional, seguida de una secuencia numérica y finalizando con otra letra. Pues esta es la función de las expresiones regulares: comprobar si una cadena sigue o no un patrón preestablecido.",
      h:`<p>Los DNI y los NIE tienen una estructura fija: <code>X1234567Z</code> en el caso del NIE y <code>1234567Z</code> en el del DNI. Ambos siguen un patrón: <b>una letra inicial opcional, una secuencia numérica y una letra final</b>.</p>
         <p>Las expresiones regulares son un mecanismo para describir esos patrones. Existen muchas librerías diferentes para trabajar con ellas y casi todas siguen una sintaxis similar, con ligeras variaciones.</p>
         <p>Las reglas se dividen en dos grupos, que tienes en la tabla de la derecha:</p>
         <ol>
           <li><b>Qué símbolos</b> se admiten en cada posición: literales, <code>[abc]</code>, <code>[a-z]</code>, <code>[^abc]</code>, <code>.</code>, <code>\\d</code>, <code>\\w</code>…</li>
           <li><b>Cuántas veces</b> se repiten: <code>?</code>, <code>*</code>, <code>+</code>, <code>{1,4}</code>, <code>{2,}</code>, <code>{5}</code>.</li>
         </ol>
         <p class="note">Es importante que sepas que <b>se diferencia entre mayúsculas y minúsculas</b>: <code>[a-z]</code> y <code>[A-Z]</code> no son lo mismo.</p>` },

    { t:"Pattern y Matcher", file:"Regex", lines:[10,11,12,14,15,16,17,18], view:"split", panel:"tabla", tabla:"matcher", tree:8,
      n:"Java ofrece las clases Pattern y Matcher. Pattern se usa para procesar la expresión regular y compilarla, lo cual significa verificar que es correcta y dejarla lista para su utilización. Matcher sirve para comprobar si una cadena cualquiera sigue o no ese patrón.",
      q:{q:"¿Cuál es la diferencia entre matches() y find()?",
         a:"matches() exige que TODA la cadena encaje, de principio a fin. find() busca el patrón en cualquier parte de la cadena, y cada llamada salta a la siguiente coincidencia. Confundirlos es el error número uno con expresiones regulares."},
      h:`<pre class="mini">Pattern p = Pattern.compile("[01]+");
Matcher m = p.matcher("00001010");
if (m.matches()) { ... }</pre>
         <p>El método estático <code>compile</code> crea el patrón una sola vez y se puede reutilizar tantas veces como haga falta. <code>matcher</code> combina ese patrón con una cadena concreta y devuelve un <code>Matcher</code> con el resultado.</p>
         <p class="warn">Compilar un patrón cuesta. Si lo vas a usar dentro de un bucle, <b>compílalo fuera</b>: crear el <code>Pattern</code> en cada vuelta es un desperdicio que se nota.</p>
         <p>Existe también el atajo <code>"texto".matches("patrón")</code>, que es lo mismo que <code>matches()</code> pero sin crear nada. Cómodo para una comprobación suelta, caro dentro de un bucle.</p>` },

    { t:"Grupos: trocear la cadena", file:"Regex", lines:[20,21,22,24,25,26,27,28,29], view:"split", panel:"console", run:true, tree:8,
      log:["Si, contiene el patrón",
           "Letra inicial (opcional):X","Número:123456789","Letra NIF:Z","Coincidencia entera: X123456789Z",
           "Letra inicial (opcional):","Número:00110011","Letra NIF:M","Coincidencia entera: Y00110011M",
           "Letra inicial (opcional):","Número:999999","Letra NIF:T","Coincidencia entera: 999999T",
           "correo:   true","teléfono: true","hora:     true",
           "",
           "inf|Process finished with exit code 0"],
      n:"Los paréntesis tienen una función adicional: permiten definir grupos. Al ponerlo en grupos, usando el método group, podemos extraer la información de cada parte y usarla a nuestra conveniencia. Ten en cuenta que el primer grupo es el uno, y no el cero.",
      h:`<p>El patrón <code>([XY]?)([0-9]{1,9})([A-Za-z])</code> tiene tres grupos: la letra inicial, el número y la letra final. Con <code>group(1)</code>, <code>group(2)</code> y <code>group(3)</code> se extrae cada parte.</p>
         <p class="warn">El primer grupo es el <b>1</b>, no el 0. Si pones <code>m.group(0)</code> obtendrás la coincidencia entera, la secuencia completa de símbolos que encajó con el patrón.</p>
         <p>El bucle <code>while (m.find())</code> va buscando una a una cada aparición del patrón en la cadena, y devuelve <code>false</code> cuando no quedan más. Es una construcción muy típica, y es la misma forma que tienen los iteradores del capítulo anterior.</p>
         <h4>Secuencias de escape</h4>
         <p>Cuando lo que tiene que haber en la cadena es un paréntesis, una llave o un punto, hay que anteponerle <code>\\\\</code>, porque esos símbolos tienen significado especial: <code>\\\\(</code>, <code>\\\\[</code>, <code>\\\\.</code> La excepción son las comillas, que van con una sola barra.</p>
         <p class="note">Y el consejo más práctico de todo el anexo, que ya daban los apuntes: <b>consulta si ya existe la expresión que quieres antes de diseñarla</b>. Las de correo, DNI, teléfono o matrícula están escritas y probadas desde hace años.</p>` }
  ]},

  { id:"sA5", title:"Cierre", steps:[

    { t:"Lo que te llevas de la unidad", view:"teoria", tree:8,
      n:"Y hasta aquí la unidad cuatro. Has pasado de los arrays de tamaño fijo a las colecciones, que crecen y se encogen solas. Lo que viene después es llenarlas con objetos de tus propias clases, y eso es justo la unidad cinco.",
      h:`<h4>El mapa de la unidad</h4>
         <table class="tbl">
           <tr><th>Concepto</th><th>En una frase</th></tr>
           <tr><td>Colección</td><td>Una estructura que crece y se encoge sola, sin que gestiones el tamaño.</td></tr>
           <tr><td>List</td><td>Orden, posiciones y duplicados. <code>ArrayList</code> para casi todo.</td></tr>
           <tr><td>Set</td><td>Sin duplicados y sin posiciones. <code>HashSet</code> para casi todo.</td></tr>
           <tr><td>Map</td><td>Parejas clave-valor, claves únicas. <code>HashMap</code> para casi todo.</td></tr>
           <tr><td>Genéricos</td><td>El <code>&lt;Tipo&gt;</code> que evita conversiones y errores en ejecución.</td></tr>
           <tr><td>Envoltorio</td><td>El objeto que permite meter un primitivo en una colección.</td></tr>
           <tr><td>for-each</td><td>Recorre cualquier colección. No puede modificarla.</td></tr>
           <tr><td>Iterator</td><td>Recorre y borra con seguridad. <code>ListIterator</code>, además, retrocede y añade.</td></tr>
         </table>
         <h4>Los cinco errores que vas a cometer</h4>
         <ol>
           <li>Borrar de la colección dentro de un <code>for-each</code>: <code>ConcurrentModificationException</code>.</li>
           <li><code>lista.remove(2)</code> cuando querías borrar el <b>número</b> 2 y no la <b>posición</b> 2.</li>
           <li>Meter en un <code>int</code> lo que devuelve un <code>get</code> de mapa que no existe: <code>NullPointerException</code>.</li>
           <li>Confundir <code>add(i, x)</code>, que inserta, con <code>set(i, x)</code>, que sustituye.</li>
           <li>Esperar que un <code>HashMap</code> o un <code>HashSet</code> respeten el orden en que metiste las cosas.</li>
         </ol>
         <h4>Qué viene después</h4>
         <p>En todos los ejemplos de esta unidad has guardado cadenas y números. En la <b>unidad 5</b> aprenderás a escribir tus propias clases, y entonces estas mismas colecciones pasarán a guardar <code>Libro</code>, <code>Producto</code> o <code>Empleado</code>. Allí buscarás dentro de la colección <b>recorriéndola y comparando un atributo a mano</b>, que es lo que se puede hacer con lo que sabes.</p>
         <p>Y en la <b>unidad 6</b> llegan <code>equals</code> y <code>hashCode</code>: los dos métodos que le enseñan a la colección cuándo dos objetos tuyos son «el mismo», y que hacen que <code>contains</code>, <code>indexOf</code> y <code>remove</code> funcionen por contenido. Ahí verás por qué hemos insistido tanto en ellos.</p>
         <p class="note">Antes de pasar de pantalla, escribe un programa pequeño con un menú que mantenga una lista de cadenas: añadir, listar, buscar, borrar y vaciar. Tienes el esqueleto en el capítulo 8 y los enunciados en el 9.</p>` }
  ]}
]}

];
