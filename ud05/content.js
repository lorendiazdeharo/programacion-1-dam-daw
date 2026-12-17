/* ===========================================================
   Unidad 5 · POO: Clases y Objetos — guion del tutorial
   Cada paso: t=título, n=narración (voz), h=explicación,
   q=pregunta, file=id en CODE, lines=líneas a resaltar,
   view/panel, mem, uml, tabla, log, tree
   =========================================================== */

window.UNIT = [

/* =========================================================
   1. CLASES Y OBJETOS
   ========================================================= */
{ id:"c1", title:"1. Clases y objetos", sections:[

  { id:"s11", title:"Del mundo real al programa", steps:[

    { t:"Qué es un objeto", view:"teoria", tree:0,
      n:"Un objeto es la representación de cualquier entidad, concreta o abstracta, que puedas percibir o imaginar y que te resulte útil para modelar el problema que quieres resolver. Lleva usándolos desde el primer día, aunque no los hayas construido tú.",
      q:{q:"Llevas semanas escribiendo System.out.println. ¿Cuál es el objeto ahí y cuál el método?",
         a:"System.out es el objeto (la salida estándar) y println es uno de sus métodos. Ya estabas programando con objetos sin haber declarado ninguna clase propia."},
      h:`<p>Hasta ahora has descrito un objeto como <b>una entidad que contiene información y que es capaz de realizar ciertas operaciones con esa información</b>.</p>
         <p>Según los valores que tenga esa información, el objeto estará en un <b>estado</b> determinado; según las operaciones que pueda llevar a cabo, será responsable de un <b>comportamiento</b> concreto.</p>
         <p class="note">Un objeto no es más que la representación de cualquier entidad —concreta o abstracta— que puedas percibir o imaginar y que pueda resultar de utilidad para modelar los elementos del entorno del problema que deseas resolver.</p>
         <h4>Algunos ejemplos</h4>
         <ul>
           <li>Un coche de color rojo, marca SEAT, modelo Toledo, del año 2003.</li>
           <li>Un coche de color amarillo, marca Opel, modelo Astra, del año 2002.</li>
           <li><b>Otro</b> coche amarillo, Opel Astra, también de 2002: mismas propiedades que el anterior, pero es un segundo objeto.</li>
           <li>Un cocodrilo de cuatro metros de longitud y veinte años de edad.</li>
           <li>Un círculo de radio 2 cm, con centro en (0,0) y relleno amarillo.</li>
         </ul>
         <p>Un objeto puede ser <b>cualquier cosa que puedas describir en términos de atributos y acciones</b>.</p>` },

    { t:"Identidad, estado y comportamiento", view:"teoria", tree:0,
      n:"Todo objeto tiene tres características fundamentales: identidad, estado y comportamiento. La identidad es lo que hace que dos objetos iguales sigan siendo dos objetos distintos.",
      h:`<p>Las tres características fundamentales de cualquier objeto:</p>
         <div class="cols3">
           <div class="box"><h4>Identidad</h4><p>Los objetos son únicos y por tanto distinguibles entre sí, <b>aunque pueda haber objetos exactamente iguales</b>.</p><p class="s">Los dos Opel Astra amarillos de 2002.</p></div>
           <div class="box"><h4>Estado</h4><p>Los atributos que describen al objeto y los valores que tienen <b>en cada momento</b>.</p><p class="s">color, marca, modelo, combustible, kilómetros.</p></div>
           <div class="box"><h4>Comportamiento</h4><p>Las acciones que se pueden realizar sobre el objeto.</p><p class="s">arrancar, frenar, acelerar, cambiar de marcha.</p></div>
         </div>
         <p>Fíjate en que algunos atributos van <b>cambiando según las acciones</b> que se realicen sobre el objeto: la ubicación del coche, su velocidad instantánea, los kilómetros recorridos, el combustible del depósito. En el cocodrilo serían el peso actual, el número de dientes que le quedan o las presas que ha cazado.</p>
         <p class="warn">Identidad no es igualdad. Más adelante verás que <code>==</code> compara identidades (si son el mismo objeto), no estados.</p>` },

    { t:"Familias de objetos: la clase", view:"teoria", tree:0,
      n:"Si miras los ejemplos anteriores verás tres familias de objetos que no tienen nada que ver una con otra: los coches, los círculos y los cocodrilos. Cada familia es lo que llamamos una clase.",
      q:{q:"¿Por qué no basta con describir cada objeto cuando lo necesitas?",
         a:"Porque en un programa puede haber cientos o miles de objetos parecidos, que solo se diferencian en el valor de algunos atributos. Describirlos uno a uno sería una tarea interminable y redundante."},
      h:`<p>En los ejemplos del paso anterior se distinguen sin dificultad <b>tres familias de objetos</b>: los coches, los círculos y los cocodrilos. Dentro de un mismo programa encontrarás decenas, cientos o miles de objetos; muchos se parecerán mucho entre sí, compartiendo comportamiento y atributos, y <b>solo se diferenciarán por los valores que toman esos atributos</b>.</p>
         <p>Aquí entra en escena el concepto de clase. La idea es disponer de una <b>plantilla o modelo</b> para cada conjunto de objetos del mismo tipo.</p>
         <p class="note">Una clase consiste en la definición de un tipo de objeto: una descripción detallada de cómo van a ser los objetos que pertenezcan a ella, indicando qué información contendrán (<b>atributos</b>) y cómo se podrá interactuar con ellos (<b>comportamiento</b>).</p>
         <table class="tbl">
           <tr><th>La clase es…</th><th>El objeto es…</th></tr>
           <tr><td>el plano del arquitecto</td><td>cada casa construida con ese plano</td></tr>
           <tr><td>el molde del flan</td><td>cada flan que sale del molde</td></tr>
           <tr><td>el formulario en blanco</td><td>cada formulario relleno</td></tr>
           <tr><td>una abstracción, una definición</td><td>una <b>instancia</b> concreta, con memoria reservada</td></tr>
         </table>` },

    { t:"Clase y objeto no son lo mismo", view:"teoria", tree:0,
      n:"Cuidado con el lenguaje cotidiano. Muchos programadores confunden los términos clase y objeto. Normalmente el contexto deja claro a qué se refieren, pero durante el aprendizaje conviene ser estricto.",
      h:`<p>Los objetos son <b>instancias concretas</b> de las clases, que no son más que una abstracción o definición. Una clase especifica:</p>
         <ul>
           <li>Los <b>atributos</b> comunes a todos los objetos que pertenezcan a esa clase (información).</li>
           <li>Los <b>métodos</b> que permiten interactuar con esos objetos (comportamiento).</li>
         </ul>
         <p class="warn">En el lenguaje cotidiano de muchos programadores es habitual la confusión entre los términos <b>clase</b> y <b>objeto</b>. Aunque el contexto suele permitir distinguir si se habla de una clase (definición abstracta) o de un objeto (instancia concreta), hay que tener cuidado para no dar lugar a interpretaciones erróneas, especialmente durante el proceso de aprendizaje.</p>
         <p>A partir de ahora, además, las clases nos van a permitir <b>organizar los programas de otra manera</b>. Es lo que llamamos <b>programación orientada a objetos (POO)</b>: los mismos elementos que venías usando, pero organizados en torno a clases.</p>` }
  ]},

  { id:"s12", title:"El proyecto en IntelliJ IDEA", steps:[

    { t:"Crear el proyecto", view:"teoria", tree:0,
      n:"Vamos a trabajar en IntelliJ IDEA. Creamos un proyecto nuevo de tipo Java, con el sistema de construcción IntelliJ, que es el más sencillo, y un JDK reciente.",
      h:`<p>En IntelliJ IDEA, <b>File → New → Project…</b> y rellenamos la ventana:</p>
         <table class="tbl">
           <tr><th>Campo</th><th>Valor</th></tr>
           <tr><td>Name</td><td><code>ud05-poo</code></td></tr>
           <tr><td>Language</td><td>Java</td></tr>
           <tr><td>Build system</td><td>IntelliJ <span style="opacity:.7">(para empezar; Maven y Gradle vendrán en unidades posteriores)</span></td></tr>
           <tr><td>JDK</td><td>Un JDK 17 o superior. Si no hay ninguno, <b>Download JDK…</b></td></tr>
           <tr><td>Add sample code</td><td>marcado: nos genera el <code>Main.java</code> de partida</td></tr>
         </table>
         <h4>Atajos de IntelliJ que vas a usar en toda la unidad</h4>
         <dl>
           <dt>Alt+Insert &nbsp;<span style="opacity:.6">(⌘N en macOS)</span></dt><dd><b>Generate…</b>: constructores, <i>getters</i>, <i>setters</i>, <code>toString()</code>. El atajo estrella de esta unidad.</dd>
           <dt>Shift+F10 &nbsp;<span style="opacity:.6">(⌃R)</span></dt><dd>Ejecutar la última configuración.</dd>
           <dt>Ctrl+Alt+L</dt><dd>Reformatear el código según el estilo del proyecto.</dd>
           <dt>Ctrl+B</dt><dd>Ir a la declaración del elemento sobre el que está el cursor.</dd>
           <dt>Shift Shift</dt><dd><b>Search Everywhere</b>: buscar cualquier cosa del proyecto o del IDE.</dd>
         </dl>` },

    { t:"El árbol del proyecto", file:"Main@0", lines:[1], view:"split", panel:"teoria", tree:0,
      n:"A la izquierda tienes la ventana de herramientas Project. Debajo de la carpeta src van los paquetes, y dentro de cada paquete las clases. Un paquete es, en el disco, simplemente una carpeta.",
      h:`<p>La ventana <b>Project</b> (Alt+1) muestra el proyecto. Lo que nos importa:</p>
         <ul>
           <li><code>src/main/java</code> — el código fuente.</li>
           <li>Dentro, los <b>paquetes</b>: <code>com.ies.poo</code>, <code>com.ies.poo.geometria</code>… En el disco son carpetas anidadas (<code>com/ies/poo/geometria</code>).</li>
           <li>Dentro de cada paquete, los ficheros <code>.java</code>: uno por clase pública.</li>
         </ul>
         <p>La primera línea de todo fichero declara a qué paquete pertenece. Si una clase usa otra de <b>otro</b> paquete, hay que importarla; dentro del mismo paquete no hace falta.</p>
         <p class="note">Para crear un paquete: botón derecho sobre <code>src</code> → <b>New → Package</b>. Para crear una clase: botón derecho sobre el paquete → <b>New → Java Class</b>.</p>` },

    { t:"Escribimos la clase Punto", file:"Punto@0", lines:[3,4,5,6,7,8], view:"split", panel:"uml", uml:"punto0", tree:1,
      n:"Esta es la clase de ejemplo de los apuntes. Una clase muy sencilla: dos atributos enteros, equis e i griega, y cuatro métodos para obtenerlos y establecerlos. Fíjate en que el cuerpo de la clase, el área entre llaves, contiene todo lo necesario para que los objetos construidos a partir de ella funcionen en un programa.",
      q:{q:"¿Cuántos objetos hay en memoria en este momento?",
         a:"Ninguno. Hemos escrito la plantilla, no hemos construido nada todavía. La clase existe en el fichero; los objetos aparecerán cuando alguien llame a new."},
      h:`<p>Para declarar una clase en Java se usa la palabra reservada <code>class</code>. En la declaración vas a encontrar:</p>
         <ul>
           <li><b>Cabecera</b>: modificadores de acceso, la palabra <code>class</code> y el nombre de la clase.</li>
           <li><b>Cuerpo</b>: los miembros de la clase, es decir, atributos y métodos.</li>
         </ul>
         <p>El cuerpo es donde se declaran los atributos que caracterizarán a los objetos creados a partir de la clase y donde se define e implementa el comportamiento de dichos objetos.</p>
         <p class="note">Si te fijas en los programas que has desarrollado hasta ahora, cada uno de ellos era <b>en sí mismo una clase Java</b>: se declaraban con <code>class</code> y contenían algunos atributos (variables) y algunos métodos (como mínimo, <code>main</code>).</p>` }
  ]}
]},

/* =========================================================
   2. ESTRUCTURA Y MIEMBROS DE UNA CLASE
   ========================================================= */
{ id:"c2", title:"2. Estructura y miembros de una clase", sections:[

  { id:"s21", title:"Declaración de una clase", steps:[

    { t:"Cabecera y cuerpo", file:"Punto@0", lines:[3,24], view:"split", panel:"teoria", tree:1,
      n:"La estructura general de la declaración de una clase son unos modificadores opcionales, la palabra class, el nombre, la herencia y los interfaces, y entre llaves el cuerpo con los atributos y los métodos.",
      h:`<p>La declaración de una clase en Java tiene esta estructura general:</p>
         <pre class="mini">[modificadores] class &lt;NombreClase&gt; [herencia] [interfaces] {   // Cabecera

    // Cuerpo de la clase
    Declaración de los atributos
    Declaración de los métodos
}</pre>
         <p>En la clase <code>Punto</code> tenemos lo mínimo que puede haber en una cabecera: la palabra reservada <code>class</code> y el nombre. Sin modificadores, sin herencia y sin interfaces.</p>
         <p>Se puede proporcionar bastante más información: el nombre de su superclase si hereda de otra, los interfaces que implementa y algunas cosas más que iremos aprendiendo poco a poco.</p>` },

    { t:"La sintaxis completa de la cabecera", view:"teoria", tree:1,
      n:"En general, la declaración de una clase puede incluir, en este orden: los modificadores, el nombre de la clase, el nombre de su clase padre precedido de extends, y una lista de interfaces separada por comas precedida de implements.",
      h:`<p>En general, la declaración de una clase puede incluir los siguientes elementos <b>y en este orden</b>:</p>
         <ol>
           <li>Modificadores tales como <code>public</code>, <code>abstract</code> o <code>final</code>.</li>
           <li>El nombre de la clase, con la primera letra de cada palabra en mayúsculas, por convenio.</li>
           <li>El nombre de su clase padre (superclase), si se especifica, precedido por <code>extends</code> («extiende» o «hereda de»).</li>
           <li>Una lista separada por comas de los interfaces que implementa la clase, precedida por <code>implements</code>.</li>
           <li>A continuación, el cuerpo de la clase, encerrado entre llaves.</li>
         </ol>
         <pre class="mini">[modificadores]
class &lt;NombreClase&gt; [extends &lt;NombreSuperClase&gt;]
                     [implements &lt;Interface1&gt;, &lt;Interface2&gt; ...] {
    ...
}</pre>
         <p class="note">La herencia y los interfaces los verás más adelante. De momento nos quedamos con los modificadores.</p>` },

    { t:"Los modificadores de la clase", view:"split", panel:"tabla", tabla:"modclase", file:"Punto@0", lines:[3], tree:1,
      n:"Los modificadores de clase son public, y luego final o abstract, que son excluyentes entre sí. Si no pones public, la clase solo será visible desde las clases que estén en el mismo paquete.",
      q:{q:"La clase Punto, tal como está escrita, ¿se puede usar desde el paquete com.ies.poo?",
         a:"No. Sin el modificador public solo es visible dentro de com.ies.poo.geometria. Para usarla desde Main habrá que escribir public class Punto."},
      h:`<pre class="mini">[public] [final | abstract]
class &lt;NombreClase&gt; ...</pre>
         <p>En el ejemplo, <code>Punto</code> tendría el <b>modificador de acceso por omisión</b> (o de paquete, <code>package</code>): sería visible solo desde el mismo paquete en el que se encuentra. Desde fuera no sería accesible. Para poder utilizarla desde cualquier parte del programa bastaría con añadir <code>public</code>:</p>
         <pre class="mini">public class Punto {</pre>
         <p class="warn">Los modificadores <code>final</code> y <code>abstract</code> son <b>excluyentes</b>: solo se puede utilizar uno de ellos. Tiene sentido: <code>abstract</code> obliga a heredar y <code>final</code> lo prohíbe.</p>` },

    { t:"Convenios de nombres y el fichero .java", view:"teoria", tree:1,
      n:"Por convenio, en Java los nombres de las clases empiezan por mayúscula, y si el nombre está formado por varias palabras, cada una lleva también su primera letra en mayúscula. Además, el archivo debe llamarse igual que la clase.",
      h:`<p>A la hora de implementar una clase Java debes tener en cuenta:</p>
         <ul>
           <li>Por convenio, los nombres de las clases <b>empiezan por mayúscula</b>. Así, cada vez que veas en el código una palabra con la primera letra en mayúscula sabrás que es una clase sin necesidad de buscar su declaración. Si el nombre se compone de varias palabras, cada una lleva también su inicial en mayúscula: <code>Recta</code>, <code>Circulo</code>, <code>Coche</code>, <code>CocheDeportivo</code>, <code>JugadorFutbol</code>, <code>AnimalMarino</code>.</li>
           <li>Tanto la definición como la implementación de la clase van en <b>el mismo archivo</b> <code>.java</code>. En otros lenguajes, como C++, definición e implementación podrían ir separadas en sendos archivos <code>.h</code> y <code>.cpp</code>.</li>
           <li>El archivo <b>debe tener el mismo nombre que la clase</b> si queremos poder utilizarla desde clases que estén fuera de ese archivo.</li>
         </ul>
         <p class="note">IntelliJ te lo pone fácil: si renombras la clase con <b>Shift+F6</b> (Refactor → Rename), renombra también el fichero y actualiza todas las referencias del proyecto.</p>
         <p>Si quieres ampliar, los tutoriales de iniciación de Java de Oracle tienen un apartado dedicado a las clases (en inglés).</p>` },

    { t:"Ejercicio: la clase Rectangulo", file:"Rectangulo@0", lines:[8,9,10,11,12,13,14,15], view:"split", panel:"uml", uml:"rect0", tree:2,
      n:"Primer ejercicio. Queremos una clase que represente un rectángulo en el plano, con las coordenadas del vértice inferior izquierdo y del superior derecho, los cuatro de tipo double. Debe ser visible desde cualquier parte del programa y sus atributos también.",
      h:`<p><b>Enunciado.</b> Imagina que quieres escribir una clase que represente un rectángulo en el plano. Has pensado en estos atributos:</p>
         <ul>
           <li><code>x1</code>, <code>y1</code>: coordenadas del <b>vértice inferior izquierdo</b>, de tipo <code>double</code>.</li>
           <li><code>x2</code>, <code>y2</code>: coordenadas del <b>vértice superior derecho</b>, también <code>double</code>.</li>
         </ul>
         <p>Con esos dos puntos queda perfectamente definida la ubicación del rectángulo en el plano. Escribe una clase que contenga todos esos atributos teniendo en cuenta que queremos que sea <b>visible desde cualquier parte del programa</b> y que sus atributos sean <b>también accesibles desde cualquier parte del código</b>.</p>
         <p class="warn">Esta solución es la que pide el enunciado, pero <b>no está encapsulada</b>: con los atributos públicos cualquiera puede dejar el rectángulo en un estado imposible, por ejemplo con <code>x2</code> a la izquierda de <code>x1</code>. En el apartado 4 lo arreglaremos.</p>` }
  ]},

  { id:"s22", title:"Atributos: el estado", steps:[

    { t:"Los atributos de instancia", file:"Punto@0", lines:[5,6], view:"split", panel:"teoria", tree:2,
      n:"El cuerpo de una clase contiene la declaración e implementación de sus miembros: atributos, que especifican los datos que podrá contener un objeto, y métodos, que implementan las acciones. Una clase puede no tener atributos o no tener métodos, pero no puede estar vacía: debe contener al menos uno de los dos.",
      h:`<p>Los miembros de una clase pueden ser:</p>
         <ul>
           <li><b>Atributos</b>, que especifican los datos que podrá contener un objeto de la clase.</li>
           <li><b>Métodos</b>, que implementan las acciones que se podrán realizar con un objeto de la clase.</li>
         </ul>
         <p class="warn">Una clase puede no contener en su declaración atributos o métodos, <b>pero debe contener al menos uno de los dos</b>: la clase no puede estar vacía.</p>
         <p>En <code>Punto</code> tenemos el atributo <code>x</code> de tipo <code>int</code> y el atributo <code>y</code> de tipo <code>int</code>. Cualquier objeto de la clase <code>Punto</code> que sea creado almacenará en su interior dos números enteros.</p>
         <pre class="mini">Punto p1, p2, p3;</pre>
         <p>Cada uno de esos objetos contendrá <b>su propio</b> par de coordenadas (x, y), que define su estado. Puede que coincidan con los de otro <code>Punto</code> o puede que no, pero en cualquier caso serán objetos diferentes creados a partir del mismo molde.</p>` },

    { t:"Cada objeto, su propio estado", view:"mem", panel:"mem", mem:"tres", file:"Rectangulo@0", lines:[11,12,13,14], tree:2,
      n:"Mira la memoria. Tres variables en la pila, tres objetos distintos en el montón. Aunque dos de ellos tengan exactamente los mismos valores, son objetos diferentes: cada uno con su propia identidad y su propio espacio.",
      h:`<p>Cada vez que se instancia una clase se desencadena la <b>construcción del objeto</b>, que da lugar a la creación en memoria de un espacio físico. De esta manera cada objeto tendrá <b>sus propios miembros</b>, a imagen y semejanza de la plantilla propuesta por la clase.</p>
         <p>En el panel de la derecha tienes esa memoria dibujada:</p>
         <ul>
           <li><b>La pila</b> guarda las variables del método: su nombre, su tipo y la <b>dirección</b> del objeto al que apuntan.</li>
           <li><b>El montón</b> guarda los objetos de verdad, con sus atributos y sus valores.</li>
         </ul>
         <p>Por eso <code>r2</code> y <code>r3</code>, con idéntico estado, siguen siendo dos objetos: tienen direcciones distintas.</p>` }
  ]},

  { id:"s23", title:"Miembros estáticos o de clase", steps:[

    { t:"Cuándo un miembro es de la clase", view:"teoria", tree:2,
      n:"Hay miembros que no tienen demasiado sentido como partes del objeto, sino como partes de la clase en sí. Si creamos una clase Coche y queremos un atributo con el nombre de la clase, no tiene sentido replicar esa cadena en todos los coches: para todos valdría siempre lo mismo.",
      q:{q:"Has usado Math.sqrt y Arrays.sort sin crear ningún objeto Math ni Arrays. ¿Por qué podías?",
         a:"Porque son métodos estáticos: pertenecen a la clase, no a sus instancias. Por eso se invocan sobre el nombre de la clase y no hace falta construir nada."},
      h:`<p>Podrás encontrarte con ocasiones en las que determinados miembros de la clase —atributos o métodos— no tienen demasiado sentido como partes del objeto, <b>sino más bien como partes de la clase en sí</b>: partes de la plantilla, pero no de cada instancia de esa plantilla.</p>
         <p>Por ejemplo, si creamos una clase <code>Coche</code> y quisiéramos disponer de un atributo con el nombre de la clase (un <code>String</code> con la cadena <code>"Coche"</code>), no tiene mucho sentido replicar ese atributo para todos los objetos: para todos va a valer siempre lo mismo. Es más, ese atributo puede tener sentido <b>al margen de la existencia de cualquier objeto</b>: podría no haberse creado ningún <code>Coche</code> y seguiría teniendo sentido acceder a él.</p>
         <p class="note">Si te fijas en las clases que has utilizado hasta ahora, tanto <code>Math</code> como <code>Arrays</code> te permitían usar métodos sin crear ningún objeto antes. Todos esos métodos eran <b>métodos estáticos</b>.</p>` },

    { t:"El modificador static", file:"Rectangulo@1", lines:[16,17,18,19,20,21], view:"split", panel:"uml", uml:"rect1", tree:2,
      n:"Para definir miembros estáticos en Java se usa el modificador static. Los miembros declarados con este modificador, tanto atributos como métodos, se conocen como miembros estáticos o miembros de clase.",
      h:`<p><b>Ejercicio.</b> Ampliamos el rectángulo con estos atributos:</p>
         <ul>
           <li><code>numRectangulos</code>: el número de objetos de tipo rectángulo creados hasta el momento.</li>
           <li><code>nombre</code>: el nombre que se le quiera dar a cada rectángulo.</li>
           <li><code>nombreFigura</code>: el nombre de la clase, es decir, <code>"Rectángulo"</code>.</li>
           <li><code>PI</code>: la constante PI con una precisión de cuatro cifras decimales.</li>
         </ul>
         <p>Además, <code>nombre</code> y <code>numRectangulos</code> <b>no deben ser visibles desde fuera</b> de la clase, y la clase debe ser accesible <b>solo desde su propio paquete</b> (por eso le quitamos el <code>public</code>).</p>
         <h4>Quién es de quién</h4>
         <table class="tbl">
           <tr><th>Atributo</th><th>¿De la clase o del objeto?</th></tr>
           <tr><td>x1, y1, x2, y2</td><td>Del objeto: cada rectángulo está en un sitio distinto.</td></tr>
           <tr><td>nombre</td><td>Del objeto: cada rectángulo puede llamarse de una forma.</td></tr>
           <tr><td>numRectangulos</td><td>De la clase: hay un único contador para todos.</td></tr>
           <tr><td>nombreFigura</td><td>De la clase: para todos vale "Rectángulo".</td></tr>
           <tr><td>PI</td><td>De la clase, y además <code>final</code>: es una constante.</td></tr>
         </table>
         <p class="note">Convenio: las constantes (<code>static final</code>) se escriben en MAYÚSCULAS con guiones bajos: <code>NOMBRE_FIGURA</code>, <code>PI</code>. Y en un proyecto real usarías <code>Math.PI</code>, que es mucho más preciso.</p>` },

    { t:"Dónde vive lo estático", view:"mem", panel:"mem", mem:"estatico", file:"Rectangulo@1", lines:[17,19,21], tree:2,
      n:"En el panel de memoria verás que los miembros estáticos no están dentro de ninguno de los objetos: viven una sola vez, en la zona de la clase. Si un objeto incrementa el contador, lo ven todos los demás.",
      h:`<p>Tres zonas, tres responsabilidades:</p>
         <dl>
           <dt>Zona de la clase</dt><dd>Una copia única de cada miembro <code>static</code>. Se crea al cargar la clase, antes de que exista ningún objeto.</dd>
           <dt>El montón</dt><dd>Un bloque por objeto, con sus atributos de instancia.</dd>
           <dt>La pila</dt><dd>Las variables locales y los parámetros de cada método en ejecución.</dd>
         </dl>
         <p class="warn">Un método estático <b>no puede acceder a atributos de instancia</b>: se ejecuta sin que haya ningún objeto, así que no sabría de qué objeto leerlos. Al revés sí: un método de instancia puede usar los miembros estáticos sin problema.</p>` }
  ]},

  { id:"s24", title:"Métodos: el comportamiento", steps:[

    { t:"Los métodos de acceso", file:"Rectangulo@2", lines:[16,17,18,19,20,21,22,23], view:"split", panel:"teoria", tree:2,
      n:"Seguimos ampliando la clase Rectangulo con métodos públicos. Los primeros, obtener nombre y establecer nombre, permiten el acceso y la modificación del atributo nombre, que es privado.",
      h:`<p><b>Ejercicio.</b> Añadimos a <code>Rectangulo</code> estos métodos públicos:</p>
         <table class="tbl">
           <tr><th>Método</th><th>Qué hace</th></tr>
           <tr><td>obtenerNombre / establecerNombre</td><td>Acceso y modificación del atributo <code>nombre</code>.</td></tr>
           <tr><td>calcularSuperficie</td><td>El área encerrada por el rectángulo.</td></tr>
           <tr><td>calcularPerimetro</td><td>La longitud del perímetro.</td></tr>
           <tr><td>desplazar(X, Y)</td><td>Mueve el rectángulo sumando X a x1 y x2, e Y a y1 e y2.</td></tr>
           <tr><td>obtenerNumRectangulos</td><td>El número de rectángulos creados hasta el momento.</td></tr>
         </table>
         <p>Como <code>nombre</code> es privado, la <b>única</b> manera de leerlo o cambiarlo desde fuera es a través de esta pareja de métodos. A eso lo llamaremos, en el apartado siguiente, <b>encapsulación</b>.</p>` },

    { t:"El comportamiento propio de la figura", file:"Rectangulo@2", lines:[25,26,27,28,29,30,31,32,33,34,35,36,37,38,39], view:"split", panel:"teoria", tree:2,
      n:"Estos métodos son operaciones que manipulan los datos contenidos en el objeto: unas para calcular otros datos, como la superficie y el perímetro, y otras para modificar los propios atributos, como desplazar.",
      q:{q:"¿Por qué calcularSuperficie usa Math.abs en lugar de restar sin más?",
         a:"Porque nada impide que alguien deje el rectángulo con x2 menor que x1, y entonces la resta saldría negativa y el área también. Con Math.abs el método aguanta ese estado inconsistente; encapsulando bien, ese estado ni siquiera sería posible."},
      h:`<p>Cada uno de estos métodos puede ser llamado desde cualquier objeto que sea una instancia de la clase. Se trata de operaciones que permiten manipular los datos (atributos) contenidos en el objeto, <b>bien para calcular otros datos, bien para modificar los propios atributos</b>.</p>
         <div class="cols">
           <div class="box"><h4>Consultan el estado</h4><p><code>calcularSuperficie()</code> y <code>calcularPerimetro()</code> leen los atributos y devuelven un valor. No cambian nada.</p></div>
           <div class="box"><h4>Modifican el estado</h4><p><code>desplazar(X, Y)</code> no devuelve nada (<code>void</code>): su trabajo es cambiar los cuatro atributos del objeto.</p></div>
         </div>
         <p>Observa que <code>desplazar</code> recibe sus parámetros en mayúsculas (<code>X</code>, <code>Y</code>) precisamente para no chocar con los atributos. En el apartado 5 veremos la forma elegante de resolver ese choque: la referencia <code>this</code>.</p>` },

    { t:"Los métodos de clase", file:"Rectangulo@2", lines:[41,42,43,44], view:"split", panel:"teoria", tree:2,
      n:"Y este es un método estático. Devuelve el contador de rectángulos, que es un atributo de la clase. No necesita ningún objeto para ejecutarse, así que se invoca sobre el nombre de la clase: Rectangulo punto obtener num rectangulos.",
      h:`<p><code>obtenerNumRectangulos()</code> no mira ningún atributo de instancia: solo lee <code>numRectangulos</code>, que es de la clase. Por eso puede —y debe— ser <code>static</code>.</p>
         <pre class="mini">// Así se llama a un método estático:
int cuantos = Rectangulo.obtenerNumRectangulos();

// Así se llama a un método de instancia:
double area = r1.calcularSuperficie();</pre>
         <p class="note">IntelliJ te avisa de esto: si escribes <code>r1.obtenerNumRectangulos()</code> te subrayará la llamada con el aviso <i>"Static member accessed via instance reference"</i>. Compila, pero confunde a quien lea el código.</p>` }
  ]}
]},

/* =========================================================
   3. UTILIZACIÓN DE LOS MÉTODOS Y ATRIBUTOS
   ========================================================= */
{ id:"c3", title:"3. Utilización de métodos y atributos", sections:[

  { id:"s31", title:"El ciclo de vida de un objeto", steps:[

    { t:"Declaración de un objeto", file:"Main@0", lines:[9,10,11,12,13], view:"split", panel:"mem", mem:"declara", tree:2,
      n:"La declaración de un objeto se hace exactamente igual que la de una variable de cualquier tipo: el tipo y el nombre. Pero cuidado: la variable existe, el objeto todavía no.",
      h:`<pre class="mini">&lt;tipo&gt; nombreVariable;</pre>
         <p>El tipo será alguna clase que ya hayas implementado, alguna de la biblioteca de Java o alguna escrita por terceros:</p>
         <pre class="mini">Punto p1;
Rectangulo r1, r2;
Coche cocheAntonio;
String palabra;</pre>
         <p>Esas variables <b>en realidad son referencias</b> (también conocidas como punteros o direcciones de memoria) que apuntan a un objeto —una zona de memoria— de la clase indicada en la declaración.</p>
         <p class="warn">Un objeto recién declarado <b>no apunta a nada</b>. Se dice que la referencia está vacía o que es una <b>referencia nula</b>: la variable contiene el valor <code>null</code>. La variable existe y está preparada para guardar una dirección de memoria, pero el objeto aún no ha sido creado o instanciado.</p>` },

    { t:"Creación con el operador new", file:"Main@0", lines:[15,16], view:"split", panel:"mem", mem:"crea", tree:2,
      n:"Para que esa variable apunte realmente a un objeto es necesario crearlo o instanciarlo, y para eso se utiliza el operador new, seguido del constructor de la clase y su lista de parámetros entre paréntesis.",
      h:`<pre class="mini">nombreObjeto = new &lt;ConstructorClase&gt;([listaParametros]);</pre>
         <p>El <b>constructor</b> de una clase es un método especial que tiene toda clase y cuyo nombre coincide con el de la clase. Es quien se encarga de crear o construir el objeto, solicitando la reserva de memoria necesaria para los atributos e inicializándolos a algún valor si fuera necesario. Dado que es un método más de la clase, podrá tener también su lista de parámetros.</p>
         <p>De reservar memoria para la estructura del objeto se encarga el <b>propio entorno de ejecución de Java</b>: por el hecho de ejecutar un constructor, el entorno sabe que tiene que solicitar una zona de memoria disponible, reservar espacio para los atributos y enlazar la variable objeto a esa zona.</p>
         <pre class="mini">p1 = new Punto();
r1 = new Rectangulo();
cocheAntonio = new Coche();</pre>
         <p class="note">Lo habitual es juntar declaración y creación en una sola línea: <code>Punto p1 = new Punto();</code></p>` },

    { t:"El constructor por defecto", view:"teoria", tree:2,
      n:"Cuando escribas el código de una clase no es necesario que implementes el constructor si no quieres. Java se encarga de dotar de un constructor por omisión a toda clase, que se ocupa exclusivamente de las tareas de reserva de memoria y no tiene parámetros.",
      q:{q:"¿Por qué funcionaba new Punto() si en Punto.java no hay escrito ningún constructor?",
         a:"Porque el compilador, al ver que la clase no tiene ninguno, le añade uno por defecto sin parámetros. No aparece en el código fuente: lo pone el compilador al compilar."},
      h:`<p>Cuando escribas el código de una clase <b>no es necesario que implementes el método constructor</b> si no quieres hacerlo. Java dota de un <b>constructor por omisión</b> (también llamado constructor por defecto) a toda clase. Ese constructor se ocupa exclusivamente de las tareas de reserva de memoria e inicializa los atributos a sus valores por defecto.</p>
         <table class="tbl">
           <tr><th>Tipo del atributo</th><th>Valor inicial</th></tr>
           <tr><td>byte, short, int, long</td><td>0</td></tr>
           <tr><td>float, double</td><td>0.0</td></tr>
           <tr><td>char</td><td>'\\u0000'</td></tr>
           <tr><td>boolean</td><td>false</td></tr>
           <tr><td>Cualquier referencia (String, Punto…)</td><td>null</td></tr>
         </table>
         <p class="note">El constructor por defecto <b>no se ve en el código</b> de la clase. Lo incluirá el compilador de Java al compilar la clase si descubre que no se ha creado ningún método constructor para esa clase. Y <b>no tiene parámetros</b>.</p>
         <p class="warn">Ojo con esto, porque en el apartado 5 veremos la otra cara: en cuanto escribas tú un constructor, el compilador deja de regalarte el que no tiene parámetros.</p>` },

    { t:"Manipulación: el operador punto", file:"Main@0", lines:[18,19,20,21,22,23], view:"split", panel:"mem", mem:"manipula", tree:2,
      n:"Una vez que el objeto ha sido declarado y creado, ya existe en el entorno de ejecución y puede ser manipulado haciendo uso de sus atributos y de sus métodos. Para acceder a un miembro se utiliza el operador punto.",
      h:`<pre class="mini">&lt;nombreObjeto&gt;.&lt;nombreMiembro&gt;</pre>
         <p>Donde <code>&lt;nombreMiembro&gt;</code> será el nombre de algún miembro del objeto —atributo o método— <b>al cual se tenga acceso</b>. Con los miembros declarados como públicos, en <code>Punto</code> podríamos hacer:</p>
         <pre class="mini">p1.x = 5;                       // acceso directo al atributo
p1.y = 6;
System.out.printf("p1.x: %d%np1.y: %d%n", p1.x, p1.y);

p1.establecerX(25);             // acceso a través de un método
System.out.printf("p1.x: %d%n", p1.obtenerX());</pre>
         <p class="warn">Si la referencia vale <code>null</code> y usas el operador punto, el programa lanza <code>NullPointerException</code> en tiempo de ejecución. Es, con diferencia, el error más frecuente al empezar con objetos.</p>` },

    { t:"Ejecutar el programa en IntelliJ", file:"Main@0", lines:[22,23], view:"split", panel:"console", run:true, tree:2,
      log:["inf|Compilando el módulo 'ud05-poo'…",
           "",
           "p1.x: 5",
           "p1.y: 6",
           "",
           "inf|Process finished with exit code 0"],
      n:"Ejecutamos. En IntelliJ basta con pulsar la flecha verde que aparece en el margen, junto al método main, o usar mayúsculas más efe diez. Abajo se abre la ventana Run con la salida del programa.",
      h:`<p>Tres formas de lanzarlo:</p>
         <ul>
           <li>La <b>flecha verde</b> del margen izquierdo, junto a <code>public static void main</code> → <i>Run 'Main.main()'</i>.</li>
           <li><b>Shift+F10</b> (⌃R en macOS): repite la última configuración de ejecución.</li>
           <li><b>Ctrl+Shift+F10</b>: crea la configuración y ejecuta el fichero actual.</li>
         </ul>
         <p>La salida aparece abajo, en la ventana de herramientas <b>Run</b> (Alt+4). El <code>exit code 0</code> significa que el programa terminó sin errores.</p>
         <p class="note">Si la salida saliera con caracteres raros en lugar de acentos, el problema es la codificación de la consola: <b>Help → Edit Custom VM Options…</b> y añade <code>-Dfile.encoding=UTF-8</code>.</p>` }
  ]},

  { id:"s32", title:"Referencias: lo que más confunde", steps:[

    { t:"La variable no es el objeto", file:"Main@2", lines:[11,12,13,14], view:"split", panel:"mem", mem:"alias", tree:2,
      n:"Aquí viene el error clásico. Al escribir Punto p dos igual a p uno no estamos copiando el objeto: estamos copiando la dirección. Las dos variables apuntan al mismo objeto, así que si cambias el estado por una, lo ves por la otra.",
      q:{q:"Tras p2.establecerX(99), ¿cuánto vale p1.obtenerX()?",
         a:"99. No hay dos objetos: hay un objeto con dos nombres. A eso se le llama alias, y es la fuente de errores más común al trabajar con referencias."},
      h:`<p>Mira el panel de memoria: hay <b>dos variables</b> en la pila y <b>un solo objeto</b> en el montón. La asignación entre variables de tipo objeto copia la <b>referencia</b>, no el contenido.</p>
         <div class="cols">
           <div class="box bad"><h4>Lo que mucha gente cree</h4><p>Que <code>p2 = p1</code> duplica el objeto, como pasaría con un <code>int</code>.</p></div>
           <div class="box ok"><h4>Lo que de verdad ocurre</h4><p>Que <code>p2</code> recibe la misma dirección que <code>p1</code>. Un objeto, dos nombres.</p></div>
         </div>
         <p>Lo mismo pasa al <b>pasar un objeto a un método</b>: el método recibe una copia de la referencia, así que puede modificar el objeto del llamante. Y al <b>devolverlo</b>: devuelves la dirección, no una copia.</p>` },

    { t:"Copiar de verdad", file:"Main@2", lines:[16,17,18,19,20], view:"split", panel:"mem", mem:"copia", tree:2,
      n:"Para tener de verdad dos objetos independientes hay que construir uno nuevo. El constructor copia recibe como parámetro una referencia al objeto que queremos duplicar y vuelca sus valores, uno a uno, en el objeto que se está creando.",
      h:`<p>Ahora sí hay dos bloques en el montón. <code>p3</code> nace con el mismo estado que <code>p1</code>, pero en su propio espacio: cambiar uno ya no afecta al otro.</p>
         <p>Veremos cómo se escribe ese constructor en el apartado 5.4. De momento quédate con la idea:</p>
         <table class="tbl">
           <tr><th>Expresión</th><th>Objetos resultantes</th></tr>
           <tr><td>Punto p2 = p1;</td><td>Uno solo: dos referencias al mismo objeto.</td></tr>
           <tr><td>Punto p3 = new Punto(p1);</td><td>Dos: el original y una copia independiente.</td></tr>
         </table>` },

    { t:"== no compara contenidos", file:"Main@2", lines:[22,23,24,26], view:"split", panel:"console", run:true, tree:2,
      log:["p1 = (99, 7)",
           "p1 = (99, 7)",
           "p3 = (0, 7)",
           "p1 == p2 : true",
           "p1 == p3 : false",
           "Puntos creados: 2",
           "",
           "inf|Process finished with exit code 0"],
      n:"Y esta es la consecuencia práctica. El operador doble igual compara referencias, es decir, identidades: pregunta si son el mismo objeto, no si tienen el mismo contenido. Para comparar contenidos hay que escribir el método equals.",
      h:`<p>Ejecuta y fíjate en la salida:</p>
         <ul>
           <li><code>p1 == p2</code> → <b>true</b>: son la misma dirección.</li>
           <li><code>p1 == p3</code> → <b>false</b>: aunque el estado fuese idéntico, son objetos distintos. Es la <b>identidad</b> del primer apartado.</li>
           <li><code>Puntos creados: 2</code> → el contador estático solo se incrementó dos veces, porque solo hubo dos llamadas a <code>new</code>.</li>
         </ul>
         <p class="warn">Esto explica el error típico con cadenas: <code>cad1 == cad2</code> puede dar <code>false</code> aunque las dos contengan <code>"hola"</code>. Para comparar contenidos se usa <code>equals()</code>, nunca <code>==</code>.</p>
         <p class="note">Sobrescribir <code>equals()</code> (y con él <code>hashCode()</code>) en tus propias clases es el paso natural que viene después de esta unidad. IntelliJ los genera con Alt+Insert → <i>equals() and hashCode()</i>.</p>` }
  ]},

  { id:"s33", title:"El ejercicio del rectángulo", steps:[

    { t:"Tres rectángulos y un área", file:"Main@1", lines:[9,10,11,12,13,14,15,16,17,18,19,20,21], view:"split", panel:"teoria", tree:2,
      n:"Juntamos todo lo visto. Declaramos tres rectángulos, los instanciamos con el constructor por defecto, asignamos a r uno los valores cero, cero, diez y diez, y calculamos su área y su perímetro.",
      h:`<p><b>Enunciado.</b> Utilizar el ejemplo de los rectángulos para crear un rectángulo <code>r1</code>, asignarle los valores <code>x1 = 0</code>, <code>y1 = 0</code>, <code>x2 = 10</code>, <code>y2 = 10</code>, calcular su área y su perímetro y mostrarlos en pantalla.</p>
         <p>El código recorre las tres fases del ciclo de vida que acabas de ver:</p>
         <ol>
           <li><b>Declaración</b>: <code>Rectangulo r1, r2, r3;</code> — tres referencias nulas.</li>
           <li><b>Creación</b>: tres llamadas a <code>new Rectangulo()</code> — tres objetos con todo a cero.</li>
           <li><b>Manipulación</b>: el operador punto, primero sobre los atributos y luego sobre los métodos.</li>
         </ol>
         <p>Comprueba el resultado a mano antes de ejecutar: un cuadrado de lado 10 tiene área 100 y perímetro 40.</p>` },

    { t:"El contador que no cuenta", file:"Main@1", lines:[23,24,26,27,28], view:"split", panel:"console", run:true, tree:2,
      log:["Área:      100,00",
           "Perímetro: 40,00",
           "Rectángulos creados: 0",
           "",
           "inf|Process finished with exit code 0"],
      n:"El área y el perímetro salen bien, pero mira la última línea: cero rectángulos creados, cuando acabamos de crear tres. El contador está declarado, pero nadie lo incrementa nunca, porque el constructor por defecto no sabe nada de él.",
      q:{q:"¿Dónde habría que escribir numRectangulos++ para que el contador funcione?",
         a:"Dentro de un constructor escrito por nosotros. Mientras usemos el constructor por defecto, el contador no se tocará jamás: ese constructor solo reserva memoria. Es justo lo que arreglaremos en el apartado 5."},
      h:`<p>Área y perímetro son correctos, pero <code>Rectángulos creados: 0</code> no lo es. Y sin embargo el programa es correcto: el contador <b>existe y vale 0</b> porque nadie lo ha incrementado.</p>
         <p>El constructor por defecto se ocupa <b>exclusivamente</b> de reservar memoria e inicializar los atributos a sus valores por defecto. No puede saber que queríamos llevar la cuenta.</p>
         <p class="note">Esta es exactamente la razón por la que existe el apartado 5: cuando queremos que la construcción de un objeto haga algo más que reservar memoria, <b>tenemos que escribir nosotros el constructor</b>.</p>
         <p>Fíjate también en la coma decimal de <code>100,00</code>: <code>%f</code> y <code>%.2f</code> usan el separador decimal del <b>idioma del sistema</b>. En un sistema en español sale coma; en uno en inglés saldría punto.</p>` }
  ]}
]},

/* =========================================================
   4. ENCAPSULACIÓN, CONTROL DE ACCESO Y VISIBILIDAD
   ========================================================= */
{ id:"c4", title:"4. Encapsulación y visibilidad", sections:[

  { id:"s41", title:"Por qué ocultar", steps:[

    { t:"La caja negra", view:"teoria", tree:2,
      n:"Dentro de la programación orientada a objetos es muy importante el concepto de ocultación, que se logra gracias a la encapsulación de la información dentro de las clases. Una clase puede ocultar parte de su contenido o restringir el acceso a él para evitar que sea manipulado de manera inadecuada.",
      q:{q:"Con los atributos públicos, ¿qué impide escribir r1.x2 = -50 y dejar el rectángulo del revés?",
         a:"Absolutamente nada. Y ese es el problema: la clase ya no puede garantizar que su propio estado tenga sentido. Encapsular consiste en recuperar ese control."},
      h:`<p>Una clase puede ocultar parte de su contenido o restringir el acceso a él <b>para evitar que sea manipulado de manera inadecuada</b>. Los modificadores de acceso en Java permiten especificar el ámbito de visibilidad de los miembros de una clase, proporcionando un mecanismo de accesibilidad a varios niveles.</p>
         <div class="cols">
           <div class="box bad"><h4>Sin encapsular</h4><p>Cualquiera toca cualquier atributo desde cualquier sitio.</p><p class="s">Nadie puede garantizar que el objeto esté en un estado válido, y si mañana cambia un atributo, se rompe todo el código que lo usaba.</p></div>
           <div class="box ok"><h4>Encapsulado</h4><p>El estado es privado; se entra y se sale por métodos públicos.</p><p class="s">La clase controla lo que entra, puede validar, puede calcular, y puede cambiar por dentro sin romper a nadie.</p></div>
         </div>
         <p>La idea es la de una <b>caja negra</b>: desde fuera se ve qué botones tiene (la interfaz pública) y no cómo está hecha por dentro (la implementación).</p>` },

    { t:"Los dos niveles de control", view:"teoria", tree:2,
      n:"Existen dos niveles de control de acceso: a nivel general, es decir, la visibilidad de la propia clase, y a nivel de miembros, especificando miembro por miembro su nivel de visibilidad.",
      h:`<p>Los modificadores de acceso determinan si una clase puede utilizar determinados miembros de otra clase. Existen <b>dos niveles</b>:</p>
         <ol>
           <li><b>A nivel general (nivel de clase)</b>: la visibilidad de la propia clase. Aquí solo hay dos opciones:
             <ul>
               <li><b>Público</b> (<code>public</code>): la clase es visible a cualquier otra clase, a cualquier otro fragmento de código del programa.</li>
               <li><b>Privada al paquete</b> (sin modificador, o «por omisión»): la clase solo será visible a las demás clases del mismo paquete, pero no al resto del programa.</li>
             </ul>
           </li>
           <li><b>A nivel de miembros</b>: especificación, miembro por miembro, de su nivel de visibilidad. Aquí hay <b>cuatro</b> opciones, porque se añaden <code>private</code> y <code>protected</code>.</li>
         </ol>` },

    { t:"Los cuatro modificadores", view:"split", panel:"tabla", tabla:"visibilidad", file:"Rectangulo@2", lines:[8,9,10,12], tree:2,
      n:"Estos son los cuatro niveles de accesibilidad de un miembro: público, protegido, privado al paquete cuando no se pone nada, y privado. Fíjate en que el nivel de paquete no es visible ni siquiera desde una subclase, salvo que esa subclase esté en el mismo paquete.",
      h:`<dl>
           <dt>public</dt><dd>Miembro visible desde cualquier parte del código. Igual que en el caso global de la clase y con el mismo significado.</dd>
           <dt>protected</dt><dd>Visible desde el mismo paquete <b>y además</b> desde las subclases, aunque estén en otro paquete. Lo entenderás del todo al estudiar la herencia.</dd>
           <dt>(sin modificador)</dt><dd>Privado al paquete: visible solo desde clases del mismo paquete. <b>Ni siquiera será visible desde una subclase</b>, salvo si ésta está en el mismo paquete.</dd>
           <dt>private</dt><dd>Solo la propia clase tiene acceso al miembro.</dd>
         </dl>
         <p class="note">Regla práctica para esta unidad: <b>atributos privados, métodos públicos</b>, y los métodos auxiliares, privados. A partir de ahí se afina.</p>` }
  ]},

  { id:"s42", title:"Ocultación de atributos: métodos de acceso", steps:[

    { t:"De público a privado", file:"Punto@1", lines:[5,6,7,8,9], view:"split", panel:"uml", uml:"punto1", tree:2,
      n:"Los atributos de una clase suelen declararse como privados a la clase o, como mucho, protegidos, pero no como públicos. De esta manera evitas que sean manipulados inadecuadamente desde el exterior del objeto.",
      h:`<p>Los atributos de una clase <b>suelen ser declarados como privados</b> a la clase o, como mucho, <code>protected</code> (accesibles también por clases heredadas), <b>pero no como <code>public</code></b>. De esta manera puedes evitar que sean manipulados inadecuadamente —por ejemplo, modificándolos sin ningún tipo de control— desde el exterior del objeto.</p>
         <p>En estos casos lo que se suele hacer es declarar esos atributos como privados o protegidos y <b>crear métodos públicos que permitan acceder a ellos</b>.</p>
         <p>En el diagrama de la derecha verás la notación habitual: <code>−</code> para lo privado, <code>+</code> para lo público, <code>#</code> para lo protegido y <code>~</code> para el nivel de paquete.</p>` },

    { t:"Los métodos get y set", file:"Punto@1", lines:[11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28], view:"split", panel:"teoria", tree:2,
      n:"Si el atributo puede ser observado pero no modificado directamente, se implementa un método de obtención, que en inglés se llama método de tipo get. Y si además puede ser modificado, se implementa otro de establecimiento, de tipo set.",
      q:{q:"Si un atributo solo debe poder leerse pero nunca cambiarse desde fuera, ¿qué escribes?",
         a:"Solo el get. No existe ninguna obligación de escribir siempre la pareja: el conjunto de métodos públicos que escribas es, literalmente, lo que decides permitir."},
      h:`<p>Si se trata de un atributo cuyo contenido puede ser <b>observado pero no modificado</b> directamente, puede implementarse un método de «obtención» del atributo (en inglés, método de tipo <i>get</i>). Si el atributo <b>puede ser modificado</b>, se implementa también otro método de «establecimiento» del valor (de tipo <i>set</i>).</p>
         <p>Así, para obtener el valor del atributo <code>x</code> de un objeto <code>Punto</code> será necesario utilizar el método <code>obtenerX()</code>, y no se podrá acceder directamente al atributo.</p>
         <p>En algunos casos los programadores utilizan directamente nombres en inglés: <code>getX()</code>, <code>setX()</code>, <code>getNombre()</code>, <code>setColor()</code>. Es el convenio más extendido y el que generan las herramientas.</p>
         <table class="tbl">
           <tr><th>Nombres en español</th><th>Nombres en inglés (convenio JavaBeans)</th></tr>
           <tr><td>obtenerX() / establecerX(int x)</td><td>getX() / setX(int x)</td></tr>
           <tr><td>obtenerNombre() / establecerNombre(String n)</td><td>getNombre() / setNombre(String n)</td></tr>
         </table>
         <p class="note">En estos apuntes usamos los nombres en español porque así lo hace el material de la unidad, pero en cualquier proyecto real —y en todas las bibliotecas de Java— encontrarás <code>get</code> y <code>set</code>.</p>` },

    { t:"Generarlos con Alt+Insert", view:"teoria", tree:2,
      n:"Escribir getters y setters a mano es trabajo mecánico, así que no lo hagas. Coloca el cursor dentro de la clase, pulsa alt más insert, elige Getter and Setter, selecciona los atributos y el IDE los escribe por ti.",
      h:`<p>En IntelliJ IDEA:</p>
         <ol>
           <li>Coloca el cursor dentro del cuerpo de la clase.</li>
           <li><b>Alt+Insert</b> (⌘N en macOS), o menú <b>Code → Generate…</b></li>
           <li>Elige <b>Getter and Setter</b> (o solo uno de los dos).</li>
           <li>Selecciona los atributos con Ctrl+clic y acepta.</li>
         </ol>
         <p>Del mismo menú salen también el <b>Constructor</b>, <code>toString()</code>, y <code>equals()</code> y <code>hashCode()</code>. Lo usaremos en el apartado siguiente.</p>
         <p class="warn">Que el IDE los genere no significa que haya que generarlos <b>todos</b>. Un <i>setter</i> público para cada atributo privado deja la clase tan abierta como si los atributos fueran públicos: has escrito más código para no ganar nada. Genera solo los que la clase necesita ofrecer.</p>
         <p class="note">Atajo útil mientras escribes: si has puesto los atributos públicos y quieres encapsularlos de golpe, Refactor → <b>Encapsulate Fields…</b> los hace privados, genera la pareja de métodos y cambia todas las llamadas del proyecto.</p>` },

    { t:"El set que piensa", file:"Rectangulo@3", lines:[28,29,30,31,32,33,34,35], view:"split", panel:"teoria", tree:2,
      n:"Y aquí está la verdadera razón de ser de los métodos de acceso. Puede interesar disponer de métodos de modificación que hagan un procesamiento previo, por ejemplo para controlar errores o valores inadecuados.",
      h:`<p>En otros casos puede interesar disponer de métodos de modificación de un atributo <b>pero a través de un determinado procesamiento previo</b>, por ejemplo para poder controlar errores o valores inadecuados.</p>
         <p>Volviendo al ejemplo del NIF: un método <code>setDNI</code> podría recibir el NIF completo con la letra, comprobar que número y letra coinciden y, si no, <b>producir un error de validación</b> lanzando una excepción. En tal caso se almacenaría solo el número.</p>
         <p>Con el rectángulo pasa lo mismo: el <i>setter</i> rechaza dejar <code>x1</code> a la derecha de <code>x2</code>, porque eso sería un rectángulo imposible. Un atributo público no puede hacer eso.</p>
         <p class="note">Tres cosas que puede hacer un <i>setter</i> y una asignación directa no:<br>
            validar el valor · normalizarlo (recortar espacios, pasar a mayúsculas) · avisar a otras partes del objeto de que algo ha cambiado.</p>` },

    { t:"El get que calcula", view:"teoria", tree:2,
      n:"También puede darse el caso contrario: que no interese que se observe directamente el valor de un atributo, sino un determinado procesamiento o cálculo hecho con él.",
      q:{q:"Si la letra del NIF se puede calcular a partir del número, ¿merece la pena guardarla?",
         a:"No. Sería información duplicada, y la duplicación siempre acaba desincronizándose: alguien cambia el número y se olvida de la letra. Lo que se puede calcular, se calcula."},
      h:`<p>Pueden darse casos en los que no interesa que pueda observarse directamente el valor de un atributo, <b>sino un determinado procesamiento o cálculo que se haga con él</b>.</p>
         <p>Por ejemplo, podrías tener un atributo <code>DNI</code> que almacene los 8 dígitos pero <b>no la letra del NIF</b>, puesto que se puede calcular a partir de los dígitos. El método <code>getDNI</code> podría proporcionar el DNI completo —el NIF, incluyendo la letra— mientras que la letra no se almacena realmente en el atributo del objeto.</p>
         <p>Algo similar sucede con el <b>dígito de control de una cuenta bancaria</b>: puede no estar almacenado en el objeto, pero sí ser calculado y devuelto cuando se pide el número de cuenta completo.</p>
         <p class="note">Un <i>getter</i> no tiene por qué corresponderse con un atributo. <code>calcularSuperficie()</code> es, en el fondo, el <i>getter</i> de algo que la clase sabe calcular pero no necesita guardar.</p>` }
  ]},

  { id:"s43", title:"Ocultación de métodos", steps:[

    { t:"Métodos privados de apoyo", file:"Rectangulo@3", lines:[50,51,52,53], view:"split", panel:"uml", uml:"rect3", tree:2,
      n:"Normalmente los métodos de una clase pertenecen a su interfaz y por eso parece lógico que sean públicos. Pero pueden darse casos en los que haga falta algún método privado: métodos que realizan operaciones intermedias o auxiliares y que son utilizados por los métodos que sí forman parte de la interfaz.",
      h:`<p>Normalmente los métodos de una clase pertenecen a su <b>interfaz</b> y por tanto parece lógico que sean declarados como públicos. Pero también es cierto que pueden darse casos en los que exista la necesidad de disponer de algunos <b>métodos privados</b>.</p>
         <p>Se trata de métodos que realizan <b>operaciones intermedias o auxiliares</b> y que son utilizados por los métodos que sí forman parte de la interfaz: métodos de comprobación, de adaptación de formatos, de cálculos intermedios… Suelen declararse como privados porque no son de interés —o no es apropiado que sean visibles— fuera del contexto del interior del objeto.</p>
         <p>En el ejemplo de los objetos que contienen un DNI será necesario calcular la letra correspondiente a un número o comprobar si una combinación de número y letra forman un DNI válido. Ese tipo de cálculos y comprobaciones se implementan en métodos privados de la clase, o al menos protegidos.</p>
         <p class="note">Ventaja práctica: lo que es privado se puede cambiar, renombrar o borrar sin miedo, porque nadie de fuera lo está llamando. Lo que es público es un compromiso con todo el programa.</p>` }
  ]},

  { id:"s44", title:"Ejercicio: la clase Dni", steps:[

    { t:"El enunciado completo", file:"Dni", lines:[7,8,9,10,11], view:"split", panel:"uml", uml:"dni", tree:3,
      n:"Vamos a implementar una clase que incluya todo lo visto hasta ahora. Representa un DNI español: almacena el número en un entero, sin guardar la letra, porque se puede calcular a partir del número. Y ese atributo será privado a la clase.",
      h:`<p><b>Enunciado.</b> Se desea crear una clase que represente un DNI español con estas características:</p>
         <ul>
           <li>Almacenará el número de DNI en un <code>int</code>, <b>sin guardar la letra</b>, pues se puede calcular a partir del número. Atributo privado: <code>private int numDNI</code>.</li>
           <li>Dos métodos <i>get</i>: uno que proporcione el número de DNI (solo las cifras) y otro que devuelva el NIF completo, incluida la letra:
             <pre class="mini">public int obtenerDNI()
public String obtenerNIF()</pre></li>
           <li>Dos métodos <i>set</i> <b>sobrecargados</b>: uno al que se le pasa el NIF completo (número y letra) y otro al que solo se le pasa el DNI. Si el DNI/NIF es incorrecto se debería lanzar algún tipo de excepción:
             <pre class="mini">public void establecer(String nif) throws ...
public void establecer(int dni) throws ...</pre></li>
           <li>Algunos <b>métodos internos privados</b> para calcular la letra, comprobar si un DNI con su letra es válido, extraer la letra de un NIF, etc. Aquellos que no utilicen ninguna variable de objeto podrían declararse como <b>estáticos</b>:
             <pre class="mini">private static char calcularLetraNIF(int dni)
private boolean validarNIF(String nif)
private static char extraerLetraNIF(String nif)
private static int extraerNumeroNIF(String nif)</pre></li>
         </ul>` },

    { t:"Cómo se calcula la letra", file:"Dni", lines:[9,45,46,47,48], view:"split", panel:"teoria", tree:3,
      n:"La letra del NIF se obtiene dividiendo el número entre veintitrés y quedándose con el resto. Ese resto, entre cero y veintidós, es la posición de la letra dentro de una cadena fija de veintitrés letras.",
      q:{q:"¿Por qué calcularLetraNIF puede ser static y validarNIF no lo es en esta implementación?",
         a:"calcularLetraNIF solo necesita el parámetro que recibe: no toca ningún atributo del objeto. validarNIF podría serlo también, pero el enunciado la pide como método de instancia; es un buen ejemplo de que la decisión es de diseño, no obligatoria."},
      h:`<p>El algoritmo oficial es sencillo:</p>
         <pre class="mini">letra = "TRWAGMYFPDXBNJZSQVHLCKE".charAt(numero % 23);</pre>
         <p>La cadena de 23 letras es una constante que no cambia nunca y que no pertenece a ningún DNI concreto: es <code>private static final</code>. Privada porque es un detalle de implementación, estática porque es de la clase, y <code>final</code> porque es una constante.</p>
         <p>Compruébalo con un ejemplo: <code>12345678 % 23 = 14</code>, y la letra en la posición 14 de la cadena (contando desde 0) es la <b>Z</b>. El NIF sería <code>12345678Z</code>.</p>
         <p class="note">Este cálculo lo hiciste ya en la unidad de funciones. La diferencia es que ahora no es una función suelta: <b>vive dentro de la clase que la necesita</b>, oculta, y nadie de fuera sabe siquiera que existe. Eso es encapsular.</p>` },

    { t:"La validación y las excepciones", file:"Dni", lines:[30,31,32,33,34,35,36,37,38,39,40,41,42,43], view:"split", panel:"teoria", tree:3,
      n:"Los dos métodos establecer están sobrecargados: tienen el mismo nombre pero distinta lista de parámetros. Uno recibe un entero y comprueba que esté en rango; el otro recibe una cadena y comprueba que la letra se corresponda con el número.",
      h:`<p>Aquí se junta todo lo de la unidad:</p>
         <ul>
           <li><b>Sobrecarga</b>: dos métodos <code>establecer</code> que se distinguen por el tipo del parámetro (<code>int</code> frente a <code>String</code>).</li>
           <li><b>Validación en el <i>setter</i></b>: si el dato no es válido, se lanza una excepción y el objeto <b>no</b> queda en un estado inconsistente.</li>
           <li><b>Métodos privados de apoyo</b>: <code>validarNIF</code> hace el trabajo sucio, apoyándose a su vez en <code>extraerNumeroNIF</code>, <code>extraerLetraNIF</code> y <code>calcularLetraNIF</code>.</li>
           <li><b>Reutilización desde el constructor</b>: los constructores no repiten la validación, llaman a <code>establecer</code>.</li>
         </ul>
         <p class="warn">Detalle importante de diseño: si el constructor valida, <b>es imposible</b> construir un <code>Dni</code> inválido. La clase garantiza su propia corrección desde el primer instante de vida del objeto. A esa garantía se la llama <b>invariante de clase</b>.</p>` }
  ]}
]},

/* =========================================================
   5. CONSTRUCTORES
   ========================================================= */
{ id:"c5", title:"5. Constructores", sections:[

  { id:"s51", title:"El concepto de constructor", steps:[

    { t:"Qué es un constructor", view:"teoria", tree:3,
      n:"En el ciclo de vida de un objeto se distinguen tres fases: construcción, manipulación y destrucción. Un constructor es un método que tiene el mismo nombre que la clase a la que pertenece y que no devuelve ningún valor. Su función es proporcionar el mecanismo de creación de instancias de la clase.",
      h:`<p>En el ciclo de vida de un objeto se distinguen las fases de:</p>
         <ol><li><b>Construcción</b> del objeto.</li><li><b>Manipulación y utilización</b>, accediendo a sus miembros.</li><li><b>Destrucción</b> del objeto.</li></ol>
         <p class="note">Un constructor es un método que tiene el <b>mismo nombre que la clase</b> a la que pertenece y que <b>no devuelve ningún valor</b> tras su ejecución. Su función es la de proporcionar el mecanismo de creación de instancias (objetos) de la clase.</p>
         <p>Cuando un objeto es declarado, en realidad <b>aún no existe</b>: tan solo es un nombre simbólico que en el futuro hará referencia a una zona de memoria. Para que esa variable «vacía» apunte a una instancia existente es necesario «construir» el objeto, y eso se hace a través del constructor, invocado mediante el operador <code>new</code>.</p>
         <h4>Algunas analogías</h4>
         <ul>
           <li>Los moldes de cocina para flanes, galletas o pastas.</li>
           <li>Un cubo de playa para crear castillos de arena.</li>
           <li>El molde de un lingote de oro.</li>
           <li>Una bolsa para hacer cubitos de hielo.</li>
         </ul>` },

    { t:"El constructor por defecto desaparece", view:"teoria", tree:3,
      n:"Atención a esto, porque es la causa de muchos errores de compilación. Una vez que incluyas un constructor personalizado en una clase, el compilador ya no incluirá el constructor por defecto, y si intentas usarlo se producirá un error.",
      q:{q:"Escribes Punto(int x, int y) y después, en Main, llamas a new Punto(). ¿Qué pasa?",
         a:"Error de compilación: 'constructor Punto in class Punto cannot be applied to given types'. El constructor sin parámetros ya no existe, porque el compilador deja de generarlo en cuanto tú escribes uno."},
      h:`<p>Es necesario que <b>toda clase tenga al menos un constructor</b>. Si no se define ninguno, el compilador crea por nosotros un constructor por defecto vacío que inicializa todos los atributos a sus valores por defecto.</p>
         <p class="warn">Una vez que incluyas un constructor personalizado en una clase, <b>el compilador ya no incluirá el constructor por defecto</b> (el que no tiene parámetros) y por tanto, si intentas usarlo, se producirá un error de compilación. Si quieres que tu clase tenga también un constructor sin parámetros, <b>tendrás que escribir su código</b>: ya no lo hará por ti el compilador.</p>
         <p>Por eso en <code>Punto.java</code> y en <code>Rectangulo.java</code> escribimos siempre el constructor sin parámetros: para no perderlo.</p>
         <p class="note">Una misma clase puede disponer de <b>varios constructores</b>: los constructores soportan la sobrecarga. De hecho, si un constructor es al fin y al cabo una especie de método y Java soporta la sobrecarga de métodos, la respuesta a «¿puede una clase tener más de un constructor?» es afirmativa.</p>` },

    { t:"Sobrecarga de métodos", view:"teoria", tree:3,
      n:"La sobrecarga permite declarar en una misma clase varias versiones del mismo método con el mismo nombre. La forma que tiene el compilador de distinguirlos es la lista de parámetros: si la lista es diferente, se considera un método diferente.",
      h:`<p>En principio podrías pensar que un método puede aparecer una sola vez en la declaración de una clase. Pero es posible tener <b>varias versiones de un mismo método</b> gracias a la <b>sobrecarga</b>.</p>
         <p>Imagina una clase para escribir sobre un lienzo con distintas tipografías. Harían falta métodos distintos según se pinte un entero, un real o una cadena. Una primera opción sería un nombre por caso:</p>
         <pre class="mini">pintarEntero(int entero)
pintarReal(double real)
pintarCadena(String cadena)
pintarEnteroCadena(int entero, String cadena)</pre>
         <p>La sobrecarga te permite usar <b>un mismo nombre</b> para todos ellos, porque en el fondo hacen lo mismo: pintar.</p>
         <pre class="mini">pintar(int entero)
pintar(double real)
pintar(String cadena)
pintar(int entero, String cadena)</pre>
         <p>El compilador los distingue porque sus listas de parámetros difieren, <b>bien en el número, bien en el tipo</b>.</p>
         <p class="warn">Lo que <b>sí</b> daría error de compilación sería añadir otro <code>pintar(int entero)</code>: es imposible distinguirlo del que ya existe. Y ojo: <b>el tipo devuelto no cuenta</b>. No puedes definir dos métodos iguales en nombre y parámetros e intentar distinguirlos por el tipo de retorno; el compilador produce un error de duplicidad.</p>
         <p class="note">Conviene <b>no abusar</b> de la sobrecarga y utilizarla con cierta moderación, cuando realmente beneficie, dado que puede hacer el código menos legible.</p>` }
  ]},

  { id:"s52", title:"Creación de constructores", steps:[

    { t:"Escribir un constructor", file:"Punto@2", lines:[13,14,15,16,17,18], view:"split", panel:"teoria", tree:3,
      n:"En la definición de un constructor se indican: el tipo de acceso, el nombre de la clase, la lista de parámetros, si lanza o no excepciones, y el cuerpo. La estructura es la de cualquier método, con dos excepciones: no tiene tipo de dato devuelto y su nombre debe ser obligatoriamente el de la clase.",
      h:`<p>En la definición de un constructor se indican:</p>
         <ul>
           <li>El tipo de acceso.</li>
           <li>El nombre de la clase (el nombre de un constructor es <b>siempre</b> el nombre de la propia clase).</li>
           <li>La lista de parámetros que puede aceptar.</li>
           <li>Si lanza o no excepciones.</li>
           <li>El cuerpo del constructor, un bloque de código como el de cualquier método.</li>
         </ul>
         <p>La estructura es similar a la de cualquier método, <b>con dos excepciones</b>: no tiene tipo de dato devuelto —no devuelve ningún valor, y no se escribe ni siquiera <code>void</code>— y el nombre debe ser obligatoriamente el de la clase.</p>
         <p>Este constructor de <code>Punto</code> recibe dos parámetros. Además de reservar espacio para los atributos —de lo cual se encarga automáticamente Java—, asigna sendos valores iniciales a <code>x</code> e <code>y</code> y, por último, incrementa el atributo estático <code>cantidadPuntos</code>.</p>
         <p class="warn">Si por descuido escribes <code>public void Punto(int x, int y)</code>, eso <b>ya no es un constructor</b>: es un método normal que casualmente se llama como la clase. Compila sin quejarse, y <code>new Punto(1,2)</code> dejará de funcionar. Es un error difícil de ver.</p>` },

    { t:"La referencia this", file:"Punto@2", lines:[14,15,16,33,34], view:"split", panel:"teoria", tree:3,
      n:"La palabra reservada this consiste en una referencia al objeto actual. Es muy útil para evitar la ambigüedad entre el nombre de un parámetro y el nombre de un atributo cuando ambos tienen el mismo identificador. En esos casos el parámetro oculta al atributo.",
      q:{q:"Si dentro de establecerX(int x) escribes x = x; ¿qué ocurre?",
         a:"Que el parámetro se asigna a sí mismo y el atributo no se entera de nada. Compila, no da error, y el método no hace absolutamente nada. Por eso hace falta this.x = x."},
      h:`<p><code>this</code> es una referencia al <b>objeto actual</b>, al objeto sobre el que se está ejecutando el método. Su uso resulta muy útil para evitar la ambigüedad que puede producirse entre el nombre de un parámetro y el nombre de un atributo cuando ambos tienen el mismo identificador.</p>
         <p>En tales casos <b>el parámetro «oculta» al atributo</b> y no tendríamos acceso directo a él: al escribir el identificador estaríamos haciendo referencia al parámetro, no al atributo. Como <code>this</code> es una referencia a la propia clase en la que te encuentras, puedes acceder a sus atributos con el operador punto:</p>
         <pre class="mini">public void establecerX(int x) {
    this.x = x;      // atributo = parámetro
}</pre>
         <p>En este caso <b>ha sido indispensable</b> el uso de <code>this</code>: si no, sería imposible saber cuándo te refieres al parámetro y cuándo al atributo. Para el compilador, el identificador <code>x</code> a secas será <b>siempre el parámetro</b>, porque ha ocultado al atributo.</p>
         <p class="note">En algunos casos puede resultar útil usar <code>this</code> aunque no sea necesario, pues ayuda a mejorar la legibilidad del código: deja claro de un vistazo que estás tocando el estado del objeto y no una variable local.</p>` },

    { t:"this(...) para encadenar constructores", file:"Punto@2", lines:[8,9,10,11,20,21,22,23], view:"split", panel:"uml", uml:"punto2", tree:3,
      n:"Un constructor puede llamar a otro constructor de la misma clase usando this con paréntesis y la lista de parámetros. Tiene que ser obligatoriamente la primera instrucción del constructor. Así evitas repetir el mismo código en todos ellos.",
      h:`<p>Además de referirse al objeto actual, <code>this</code> tiene un segundo uso: <b>llamar a otro constructor de la misma clase</b>.</p>
         <pre class="mini">public Punto() {
    this(0, 0);      // delega en el constructor de dos parámetros
}

public Punto(Punto p) {
    this(p.obtenerX(), p.obtenerY());
}</pre>
         <p>Así, la inicialización de verdad está escrita <b>una sola vez</b>, en el constructor más completo, y todos los demás pasan por él. Si mañana añades un atributo nuevo, solo tienes que tocar un sitio.</p>
         <p class="warn">Dos reglas estrictas: la llamada <code>this(...)</code> debe ser <b>la primera instrucción</b> del constructor, y un constructor no puede llamarse a sí mismo ni formar un ciclo (<code>A</code> llama a <code>B</code> y <code>B</code> a <code>A</code>): el compilador lo detecta y da error.</p>
         <p class="note">Si en lugar de delegar copiases el mismo código en los tres constructores, el contador <code>cantidadPuntos</code> se te acabaría descuadrando el día que te olvidases de incrementarlo en uno de ellos. Delegar es, sobre todo, no tener que acordarse.</p>` }
  ]},

  { id:"s53", title:"Utilización de constructores", steps:[

    { t:"Llamar al constructor", file:"Main@2", lines:[9], view:"split", panel:"teoria", tree:3,
      n:"La forma de utilizar tus constructores personalizados es igual que con el constructor por defecto, mediante la palabra reservada new, pero teniendo en cuenta que si has declarado parámetros tendrás que llamarlo con algún valor para esos parámetros.",
      h:`<pre class="mini">Punto p1;
p1 = new Punto(10, 7);</pre>
         <p>En este caso <b>no</b> se está utilizando el constructor por defecto, sino el que acabamos de implementar, en el cual además de reservar memoria se asigna un valor a algunos de los atributos.</p>
         <p>Si quieres ampliar, los manuales de Oracle tienen un artículo sobre los constructores de una clase Java (en inglés): <i>Providing Constructors for Your Classes</i>.</p>
         <p class="note">Atajo de IntelliJ: escribe <code>new Punto(</code> y pulsa <b>Ctrl+P</b> para ver la lista de constructores disponibles y los parámetros que espera cada uno. Con <b>Ctrl+Shift+Espacio</b> el IDE incluso te sugiere los argumentos que mejor encajan.</p>` },

    { t:"Los cuatro constructores de Rectangulo", file:"Rectangulo@4", lines:[15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33], view:"split", panel:"teoria", tree:4,
      n:"Ampliamos el ejercicio del rectángulo con tres constructores: uno sin parámetros que haga que los valores iniciales sean cero cero y uno uno; otro con cuatro parámetros que rellene los vértices con los valores proporcionados; y otro con dos parámetros, base y altura, apoyado en el origen.",
      q:{q:"¿Por qué el constructor de base y altura puede convivir con el de cuatro vértices si los dos reciben doubles?",
         a:"Porque la sobrecarga mira el número de parámetros además del tipo: dos frente a cuatro. Si en cambio quisieras uno de dos doubles para «base y altura» y otro de dos doubles para «esquina inferior izquierda», sería imposible distinguirlos."},
      h:`<p><b>Enunciado.</b> Ampliar el ejercicio de la clase <code>Rectangulo</code> añadiéndole tres constructores:</p>
         <ol>
           <li>Un constructor <b>sin parámetros</b> (para sustituir al constructor por defecto) que haga que los valores iniciales de las esquinas sean (0,0) y (1,1).</li>
           <li>Un constructor con <b>cuatro parámetros</b>, <code>x1, y1, x2, y2</code>, que rellene los valores iniciales con los proporcionados.</li>
           <li>Un constructor con <b>dos parámetros</b>, base y altura, que cree un rectángulo apoyado en el origen con esa base y esa altura.</li>
         </ol>
         <p>Fíjate en que el segundo es el que hace el trabajo de verdad: incrementa el contador y pone el nombre. Los otros dos delegan en él con <code>this(...)</code>.</p>
         <p class="note">Ahora sí: el contador <code>numRectangulos</code> por fin se incrementa, porque hay un constructor nuestro que lo hace. El «contador que no contaba» del apartado 3 queda arreglado.</p>` },

    { t:"El constructor copia", file:"Rectangulo@4", lines:[35,36,37,38,39,40,41,42,43], view:"split", panel:"mem", mem:"copia", tree:4,
      n:"Un constructor copia es un constructor como los demás, pero con la particularidad de que recibe como parámetro una referencia al objeto cuyo contenido se desea copiar. Revisa cada uno de los atributos del objeto recibido y copia sus valores en los atributos del objeto que se está creando.",
      h:`<p>Una forma de iniciar un objeto es <b>copiando los valores de los atributos de otro objeto ya existente</b>. Imagina que necesitas varios objetos iguales y que ya tienes uno perfectamente configurado: estaría bien disponer de un constructor que hiciera copias idénticas de él. Algo así como poder <b>clonar</b> el objeto tantas veces como haga falta.</p>
         <p>Un constructor copia recibe como parámetro una referencia al objeto cuyo contenido se desea copiar, revisa cada uno de sus atributos y los reproduce en los atributos del objeto que se está creando en ese momento (<code>this</code>).</p>
         <pre class="mini">public Punto(Punto p) {
    this.x = p.obtenerX();
    this.y = p.obtenerY();
}

// Para usarlo basta con tener ya otro objeto creado:
Punto p1 = new Punto(10, 7);
Punto p2 = new Punto(p1);</pre>
         <p class="warn">Detalle que sorprende: dentro de <code>Rectangulo(Rectangulo r)</code> se escribe <code>r.x1</code> directamente, aunque <code>x1</code> sea privado. Y es correcto: <b>lo privado es privado para las otras clases, no para las otras instancias de la misma clase</b>. Un rectángulo puede mirar dentro de otro rectángulo.</p>
         <p class="note">Esto que copiamos aquí se llama <b>copia superficial</b>: si un atributo fuese a su vez un objeto, copiaríamos su referencia, no su contenido, y los dos objetos acabarían compartiéndolo. Para una copia profunda habría que construir también una copia de ese atributo.</p>` },

    { t:"Ejecutamos los cuatro", file:"Main@3", lines:[9,10,11,12,17,18,19,20], view:"split", panel:"console", run:true, tree:4,
      log:["Rectángulo 1 [(0,0, 0,0) - (2,0, 2,0)]",
           "La copia de r1 [(5,0, 5,0) - (7,0, 7,0)]",
           "Rectángulo 3 [(0,0, 0,0) - (1,0, 1,0)]",
           "Rectángulo 4 [(0,0, 0,0) - (8,0, 3,0)]",
           "Rectángulo: 4 objetos creados en total",
           "",
           "inf|Process finished with exit code 0"],
      n:"Cuatro objetos construidos de cuatro maneras distintas. Fíjate en que al desplazar la copia, el original no se mueve: son objetos independientes. Y el contador, por fin, cuenta cuatro.",
      h:`<p>Analiza la salida línea a línea:</p>
         <ul>
           <li><code>r1</code>, construido con los cuatro vértices, recibió el nombre automático «Rectángulo 1».</li>
           <li><code>r2</code> es la copia de <code>r1</code>. Le cambiamos el nombre y lo desplazamos 5 unidades: <b>y <code>r1</code> sigue donde estaba</b>. Eso es lo que distingue un constructor copia de una simple asignación.</li>
           <li><code>r3</code> salió del constructor sin parámetros: (0,0) a (1,1), tal como pedía el enunciado.</li>
           <li><code>r4</code> salió del de base y altura: apoyado en el origen, 8 de base y 3 de altura.</li>
           <li>El contador vale <b>4</b>, porque los cuatro han pasado por el constructor que lo incrementa.</li>
         </ul>
         <p class="note">El método <code>toString()</code> es el que hace que <code>System.out.println(r1)</code> imprima algo legible en lugar de <code>com.ies.poo.geometria.Rectangulo@1b6d3586</code>. Es el primer método heredado de <code>Object</code> que conviene sobrescribir siempre. Alt+Insert → <i>toString()</i>.</p>` }
  ]},

  { id:"s54", title:"Destrucción de objetos", steps:[

    { t:"El recolector de basura", view:"mem", panel:"mem", mem:"basura", tree:4,
      n:"Cuando un objeto deja de ser utilizado, los recursos que usaba deberían liberarse. De la destrucción se encarga un proceso del entorno de ejecución conocido como recolector de basura, que va buscando periódicamente objetos que ya no son referenciados y los marca para ser eliminados.",
      q:{q:"¿Cuándo se elimina exactamente de la memoria el objeto al que ya nadie apunta?",
         a:"No se puede saber. El recolector lo marca, y lo borrará cuando lo considere oportuno, en función de la carga del sistema y los recursos disponibles. Que una variable deje de referenciarlo no implica que se borre inmediatamente."},
      h:`<p>Cuando un objeto deja de ser utilizado, los recursos usados por él —memoria, acceso a archivos, conexiones con bases de datos— deberían liberarse para que puedan volver a ser utilizados por otros procesos.</p>
         <p>Mientras que de la construcción se encargan los constructores, de la destrucción se encarga un proceso del entorno de ejecución conocido como <b>recolector de basura</b> (<i>garbage collector</i>). Este proceso va buscando periódicamente objetos que <b>ya no son referenciados</b> —no hay ninguna variable que apunte a ellos— y los marca para ser eliminados. Posteriormente los irá eliminando de la memoria cuando lo considere oportuno, en función de la carga del sistema y los recursos disponibles.</p>
         <p class="warn">Esta forma de funcionar implica que <b>no puedas saber exactamente cuándo un objeto va a ser definitivamente destruido</b>: si una variable deja de referenciarlo no implica necesariamente que sea borrado de inmediato, sino que simplemente queda marcado para que el recolector lo borre cuando pueda.</p>
         <p>Un objeto queda sin referencias cuando se le asigna <code>null</code>, cuando la variable que lo apuntaba pasa a apuntar a otro objeto, o cuando se cierra el ámbito en el que fue creada esa variable.</p>` },

    { t:"El método finalize()", view:"teoria", tree:4,
      n:"Normalmente se dice que en Java no hay método destructor. En realidad sí es posible implementarlo: se trata del método finalize, al que llama el recolector de basura cuando va a destruir el objeto.",
      h:`<p>Normalmente se suele decir que en Java no hay método destructor y que en otros lenguajes orientados a objetos, como C++, sí se implementa explícitamente. En realidad en Java también es posible: se trata del método <code>finalize()</code>.</p>
         <p>Este método es llamado por el recolector de basura cuando va a destruir el objeto —<b>lo cual nunca se sabe cuándo va a suceder</b>, pues una cosa es que el objeto sea marcado para ser borrado y otra que sea borrado efectivamente—. Si no existe, se ejecuta el <code>finalize</code> por defecto, el de la clase <code>Object</code>, de la cual heredan todas las clases en Java.</p>
         <p>Se recomienda que, si un objeto utiliza recursos de los cuales no tienes garantía de que el entorno los vaya a liberar —cerrar archivos, conexiones de red, conexiones con bases de datos—, implementes explícitamente un <code>finalize</code>. Si el único recurso que usa tu clase es la memoria de sus atributos, eso se liberará sin problemas.</p>
         <p>Si hiciera falta garantizar que el proceso de finalización se invoca, existe:</p>
         <pre class="mini">System.runFinalization();</pre>
         <p>que llama a los <code>finalize</code> de todos los objetos marcados por el recolector para ser destruidos.</p>
         <h4>Si necesitas implementar un destructor</h4>
         <ul>
           <li>El nombre debe ser <code>finalize()</code>.</li>
           <li>No puede recibir parámetros.</li>
           <li>Solo puede haber uno por clase: <b>no es posible la sobrecarga</b>, dado que no tiene parámetros.</li>
           <li>No puede devolver ningún valor: debe ser de tipo <code>void</code>.</li>
         </ul>
         <p class="warn">Nota de actualidad, porque los apuntes son de 2021: <code>finalize()</code> está <b>obsoleto (<i>deprecated</i>) desde Java 9</b> y marcado para su eliminación desde Java 18. IntelliJ te lo tachará en el editor. En código nuevo, los recursos se liberan con <code>try-with-resources</code> y la interfaz <code>AutoCloseable</code>. Conviene conocer <code>finalize</code> porque aparece en los exámenes y en el código antiguo, pero no lo escribas en tus proyectos.</p>` }
  ]},

  { id:"s55", title:"Momento de práctica", steps:[

    { t:"Tu turno: la clase Coche", file:"Coche", lines:[9,10,11,12,13,14,15,16,17,18,19,20,21,22,23], view:"split", panel:"uml", uml:"coche", tree:4,
      n:"Y ahora te toca a ti. Aquí tienes el esqueleto de una clase Coche con sus atributos ya escritos y seis tareas pendientes. Aplica todo lo de la unidad: constructores sobrecargados, constructor copia, métodos con control de valores y un contador estático.",
      h:`<p>Completa la clase <code>Coche</code> siguiendo los <code>TODO</code> del código. El diagrama de la derecha es el objetivo.</p>
         <ol>
           <li><b>Constructor sin parámetros</b>: marca y modelo a <code>"desconocido"</code>, color <code>"blanco"</code>, año el actual, velocidad 0.</li>
           <li><b>Constructor con marca, modelo, color y año</b>. Que sea el que hace el trabajo: incrementa <code>cochesFabricados</code>.</li>
           <li><b>Constructor copia</b>, que reciba un <code>Coche</code> y reproduzca su estado.</li>
           <li><b>acelerar(double incremento)</b>: suma a la velocidad, pero sin pasar nunca de 180.</li>
           <li><b>frenar(double decremento)</b>: resta, pero sin bajar nunca de 0.</li>
           <li><b>obtenerCochesFabricados()</b>: estático, devuelve el contador.</li>
         </ol>
         <h4>Para subir nota</h4>
         <ul>
           <li>Genera los <i>getters</i> y <i>setters</i> con Alt+Insert, pero <b>solo los que tengan sentido</b>: ¿debería existir <code>establecerVelocidad</code> pudiendo acelerar y frenar? ¿Y <code>establecerAnyo</code>?</li>
           <li>Haz que el <i>setter</i> del año rechace años futuros o anteriores a 1900, lanzando <code>IllegalArgumentException</code>.</li>
           <li>Escribe <code>toString()</code> con <code>String.format</code> —lo tienes en el anexo— para que imprima «SEAT Toledo rojo (2003), 0,0 km/h».</li>
           <li>Escribe un <code>Main</code> que cree tres coches, acelere uno hasta pasarse de 180 para comprobar el tope, haga una copia y muestre el contador.</li>
         </ul>
         <p class="note">Comprobación: si <code>acelerar</code> está bien escrito, llamarlo veinte veces con incremento 20 debe dejar la velocidad en 180 exactos, no en 400.</p>` }
  ]}
]},

/* =========================================================
   6. ANEXO: FORMATEADO DE CADENAS
   ========================================================= */
{ id:"c6", title:"Anexo · Formateado de cadenas", sections:[

  { id:"s61", title:"String.format", steps:[

    { t:"El método format", file:"Formato", lines:[7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23], view:"split", panel:"teoria", tree:4,
      n:"En Java, el método estático format de la clase String permite formatear los datos que se muestran al usuario. Recibe una cadena de formato, en la que se mezcla texto normal con especificadores de formato, y una lista de argumentos con los datos a formatear.",
      h:`<p>El método <code>format</code> tiene los siguientes argumentos:</p>
         <ul>
           <li><b>Cadena de formato</b>: especifica cómo será el formato de salida. En ella se mezcla texto normal con <b>especificadores de formato</b>, que indican cómo se debe formatear cada dato.</li>
           <li><b>Lista de argumentos</b>: las variables que contienen los datos a formatear. Tiene que haber <b>tantos argumentos como especificadores</b> haya en la cadena de formato.</li>
         </ul>
         <p>Los especificadores comienzan siempre por <code>%</code>, que es un <b>carácter de escape</b>: sirve para indicar que lo que viene a continuación no es texto normal, sino algo especial. Como mínimo llevan el símbolo <code>%</code> y un carácter que indica la conversión a realizar, por ejemplo <code>%d</code>.</p>
         <p class="note">Lo mismo vale para <code>System.out.printf(...)</code>, que es exactamente <code>System.out.print(String.format(...))</code>. Por eso en los ejemplos de la unidad aparecen los dos indistintamente.</p>` },

    { t:"Las conversiones más utilizadas", view:"split", panel:"tabla", tabla:"conversiones", file:"Formato", lines:[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23], tree:4,
      n:"La conversión se indica con un simple carácter y señala al método format cómo debe formatearse el argumento. Dependiendo del tipo de dato podemos usar unas conversiones u otras.",
      q:{q:"¿Qué imprime String.format(\"%b\", \"hola\") ?",
         a:"true. La conversión %b solo da false con el valor false o con null: con cualquier otro objeto escribe siempre true. Es una trampa clásica."},
      h:`<p>La conversión se indica con un simple carácter y señala al método <code>format</code> cómo debe ser formateado el argumento. Dependiendo del tipo de dato podemos usar unas conversiones u otras.</p>
         <p>Tienes la tabla completa en el panel de la derecha. Un par de advertencias:</p>
         <ul>
           <li><code>%s</code> funciona con <b>cualquier</b> tipo, porque convierte el objeto a cadena invocando su método <code>toString()</code>. Por eso merecía la pena escribir <code>toString()</code> en <code>Rectangulo</code>.</li>
           <li>El <b>separador decimal</b> depende del idioma del sistema: en español sale coma, en inglés sale punto. Si necesitas un resultado fijo, se le pasa el idioma como primer argumento: <code>String.format(Locale.US, "%.2f", 10.5)</code>.</li>
         </ul>` },

    { t:"Ancho y precisión", file:"Formato", lines:[25,26,27,28,29,30,31], view:"split", panel:"tabla", tabla:"modificadores", tree:4,
      n:"Los modificadores se sitúan entre el carácter de escape y la letra que indica el tipo de conversión. Podemos especificar el número de caracteres que tendrá como mínimo la salida, y para los tipos con decimales también la precisión, que es el número de decimales mínimos que se mostrarán.",
      h:`<p>Los modificadores se sitúan <b>entre el <code>%</code> y la letra de la conversión</b>:</p>
         <pre class="mini">%[Ancho]Conversión
%[Ancho][.Precisión]Conversión</pre>
         <p>El hecho de que algo esté entre corchetes significa que es <b>opcional</b>: los corchetes no se escriben.</p>
         <ul>
           <li><code>String.format("%5d", 10)</code> muestra el <code>10</code> pero añade 3 espacios delante para rellenar hasta 5 caracteres. Funciona con cualquier conversión.</li>
           <li><code>String.format("%.3f", 4.2f)</code> genera 3 decimales como mínimo. Como el número solo tiene uno, se completa con ceros por la derecha: <code>4,200</code>.</li>
         </ul>
         <p class="note">El ancho es la herramienta para <b>sacar tablas alineadas por consola</b> sin pelearse con los tabuladores: <code>System.out.printf("%-15s %8.2f%n", nombre, importe)</code> alinea el nombre a la izquierda en 15 caracteres y el importe a la derecha en 8, con dos decimales.</p>` },

    { t:"Varios especificadores y los índices", file:"Formato", lines:[29,30,31,32,33,34,35,37,38,39,40], view:"split", panel:"console", run:true, tree:4,
      log:["Resultado: true",
           "Resultado: hola mundo",
           "Resultado: 10",
           "Resultado: 1,050000E+01",
           "Resultado: 10,500000",
           "Resultado: 10,5000",
           "[   10]",
           "4,200",
           "Producto: Lavadora; Unidades: 10; Precio: 302,40 €; Total: 3024,00 €",
           "10 multiplicado por 20 (10 x 20) es 200",
           "",
           "inf|Process finished with exit code 0"],
      n:"Una cadena de formato puede contener varios especificadores y varios argumentos. Y cuando el orden se complica, porque se reutilizan varias veces los mismos argumentos, se puede recurrir a los índices de argumento: la posición del argumento seguida del símbolo del dólar, teniendo en cuenta que el primero es el uno y no el cero.",
      h:`<p>Una cadena de formato puede contener <b>varios especificadores y varios argumentos</b>, que se emparejan por orden:</p>
         <pre class="mini">String.format("Producto: %s; Unidades: %d; Precio: %.2f €; Total: %.2f €",
              producto, cantidad, precio, total);</pre>
         <p>Cuando el orden se complica, porque se reutilizan varias veces los mismos argumentos, se puede recurrir a los <b>índices de argumento</b>: se indica la posición del argumento a utilizar seguida del símbolo del dólar. <b>El primer argumento es el 1, no el 0.</b> El índice va al comienzo del especificador, justo después del porcentaje:</p>
         <pre class="mini">String.format("%1$d multiplicado por %2$d (%1$d x %2$d) es %3$d", i, j, i * j);</pre>
         <p>Con <code>i = 10</code> y <code>j = 20</code>, la salida es <code>10 multiplicado por 20 (10 x 20) es 200</code>. Los índices se pueden usar con todas las conversiones y son compatibles con los demás modificadores, precisión incluida.</p>
         <p class="warn">El error más frecuente con <code>format</code> no es de compilación sino de ejecución: si el número de argumentos no coincide con el de especificadores, o si el tipo no encaja con la conversión, salta una <code>IllegalFormatException</code> o una <code>MissingFormatArgumentException</code> al ejecutar.</p>` }
  ]},

  { id:"s62", title:"Cierre", steps:[

    { t:"Lo que te llevas de la unidad", view:"teoria", tree:4,
      n:"Y hasta aquí la unidad cinco. Has pasado de escribir programas como una sucesión de instrucciones a organizarlos en clases que guardan su propio estado y lo protegen. Repasa el resumen y, sobre todo, termina la clase Coche.",
      h:`<h4>El mapa de la unidad</h4>
         <table class="tbl">
           <tr><th>Concepto</th><th>En una frase</th></tr>
           <tr><td>Objeto</td><td>Identidad, estado y comportamiento. Una instancia concreta en memoria.</td></tr>
           <tr><td>Clase</td><td>La plantilla: qué atributos tendrán los objetos y qué se podrá hacer con ellos.</td></tr>
           <tr><td>Atributo</td><td>El estado. De instancia si describe al objeto; <code>static</code> si describe a la clase.</td></tr>
           <tr><td>Método</td><td>El comportamiento. Público si forma parte de la interfaz, privado si es de apoyo.</td></tr>
           <tr><td>Encapsulación</td><td>Estado privado, acceso por métodos que pueden validar y calcular.</td></tr>
           <tr><td>Constructor</td><td>Mismo nombre que la clase, sin tipo de retorno. Deja el objeto en un estado inicial válido.</td></tr>
           <tr><td>Sobrecarga</td><td>Mismo nombre, distinta lista de parámetros. El tipo de retorno no cuenta.</td></tr>
           <tr><td>this</td><td>El objeto actual. También sirve para encadenar constructores.</td></tr>
           <tr><td>Referencia</td><td>La variable guarda una dirección, no el objeto. Asignar no copia.</td></tr>
         </table>
         <h4>Los cinco errores que vas a cometer</h4>
         <ol>
           <li>Escribir <code>x = x</code> en un <i>setter</i> en lugar de <code>this.x = x</code>.</li>
           <li>Llamar a <code>new Clase()</code> después de haber escrito un constructor con parámetros.</li>
           <li>Creer que <code>b = a</code> duplica el objeto.</li>
           <li>Comparar objetos o cadenas con <code>==</code> en vez de <code>equals()</code>.</li>
           <li>Usar el operador punto sobre una referencia que vale <code>null</code>.</li>
         </ol>
         <h4>Qué viene después</h4>
         <p>Los métodos heredados de <code>Object</code> (<code>toString</code>, <code>equals</code>, <code>hashCode</code>), las <b>colecciones</b> de objetos (<code>ArrayList</code>), y después <b>herencia</b>, <b>polimorfismo</b> e <b>interfaces</b>, que son los otros dos pilares de la orientación a objetos.</p>
         <p class="note">Si has llegado hasta aquí leyendo pero sin tocar el teclado, vuelve al momento de práctica y escribe la clase <code>Coche</code>. Esta unidad no se aprende leyendo.</p>` }
  ]}
]}

];
