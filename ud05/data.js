/* ===========================================================
   Unidad 5 · Estados auxiliares: memoria, UML y tablas
   =========================================================== */

/* ---------- Estados de la memoria -----------------------------------
   stack: variables del método main (la pila)
   heap:  objetos realmente creados (el montón)
   stat:  la zona de la clase, donde viven los miembros static
   ------------------------------------------------------------------- */
window.MEM = {

 "declara": {
   label:"Punto p1;",
   note:"La variable existe y ocupa su hueco en la pila, pero no apunta a nada. Es una <b>referencia nula</b>.",
   stack:[{n:"p1", t:"Punto", ref:null}],
   heap:[]
 },

 "crea": {
   label:"p1 = new Punto();",
   note:"<code>new</code> reserva memoria en el montón, el constructor inicializa los atributos y la variable recibe la dirección de ese hueco.",
   stack:[{n:"p1", t:"Punto", ref:"#1"}],
   heap:[{id:"#1", cls:"Punto", f:[["x","0"],["y","0"]]}]
 },

 "manipula": {
   label:"p1.establecerX(5); p1.establecerY(6);",
   note:"El operador punto viaja por la referencia hasta el objeto y cambia su estado. La variable no ha cambiado: sigue apuntando al mismo sitio.",
   stack:[{n:"p1", t:"Punto", ref:"#1"}],
   heap:[{id:"#1", cls:"Punto", f:[["x","5",1],["y","6",1]]}]
 },

 "tres": {
   label:"Rectangulo r1, r2, r3; + tres new",
   note:"Tres variables, tres objetos distintos. Aunque su estado sea idéntico, son objetos diferentes: cada uno tiene su propia identidad.",
   stack:[{n:"r1", t:"Rectangulo", ref:"#1"},
          {n:"r2", t:"Rectangulo", ref:"#2"},
          {n:"r3", t:"Rectangulo", ref:"#3"}],
   heap:[{id:"#1", cls:"Rectangulo", f:[["x1","0.0"],["y1","0.0"],["x2","10.0"],["y2","10.0"]]},
         {id:"#2", cls:"Rectangulo", f:[["x1","0.0"],["y1","0.0"],["x2","0.0"],["y2","0.0"]]},
         {id:"#3", cls:"Rectangulo", f:[["x1","0.0"],["y1","0.0"],["x2","0.0"],["y2","0.0"]]}]
 },

 "estatico": {
   label:"Los miembros static no están en el objeto",
   note:"<code>numRectangulos</code> y <code>NOMBRE_FIGURA</code> viven una sola vez, en la zona de la clase. Existirían aunque no hubiera ni un solo objeto.",
   stat:{cls:"Rectangulo", f:[["numRectangulos","3"],["NOMBRE_FIGURA","\"Rectángulo\""]]},
   stack:[{n:"r1", t:"Rectangulo", ref:"#1"},
          {n:"r2", t:"Rectangulo", ref:"#2"}],
   heap:[{id:"#1", cls:"Rectangulo", f:[["x1","0.0"],["y1","0.0"],["x2","2.0"],["y2","2.0"],["nombre","\"Rectángulo 1\""]]},
         {id:"#2", cls:"Rectangulo", f:[["x1","0.0"],["y1","0.0"],["x2","1.0"],["y2","1.0"],["nombre","\"Rectángulo 2\""]]}]
 },

 "alias": {
   label:"Punto p2 = p1;",
   note:"<b>No hay objeto nuevo.</b> Se ha copiado la dirección, así que las dos variables apuntan al mismo objeto. Tocar <code>p2</code> es tocar <code>p1</code>.",
   stack:[{n:"p1", t:"Punto", ref:"#1"},
          {n:"p2", t:"Punto", ref:"#1", warn:true}],
   heap:[{id:"#1", cls:"Punto", f:[["x","99",1],["y","7"]]}]
 },

 "copia": {
   label:"Punto p3 = new Punto(p1);",
   note:"Ahora sí: el constructor copia crea un objeto nuevo y le vuelca, uno a uno, los valores del objeto recibido. Dos objetos independientes.",
   stack:[{n:"p1", t:"Punto", ref:"#1"},
          {n:"p2", t:"Punto", ref:"#1"},
          {n:"p3", t:"Punto", ref:"#3", ok:true}],
   heap:[{id:"#1", cls:"Punto", f:[["x","99"],["y","7"]]},
         {id:"#3", cls:"Punto", f:[["x","0",1],["y","7"]]}]
 },

 "basura": {
   label:"p3 = null;",
   note:"El objeto <code>#3</code> ya no tiene quien lo referencie. El <b>recolector de basura</b> lo marcará y lo eliminará cuando le venga bien: no sabemos cuándo.",
   stack:[{n:"p1", t:"Punto", ref:"#1"},
          {n:"p2", t:"Punto", ref:"#1"},
          {n:"p3", t:"Punto", ref:null}],
   heap:[{id:"#1", cls:"Punto", f:[["x","99"],["y","7"]]},
         {id:"#3", cls:"Punto", f:[["x","0"],["y","7"]], dead:true}]
 },

 "cuatro": {
   label:"Los cuatro rectángulos de Main",
   note:"Cada constructor deja el objeto en un estado inicial distinto, pero el contador de la zona de clase es uno solo para los cuatro.",
   stat:{cls:"Rectangulo", f:[["numRectangulos","4"],["NOMBRE_FIGURA","\"Rectángulo\""]]},
   stack:[{n:"r1", t:"Rectangulo", ref:"#1"},
          {n:"r2", t:"Rectangulo", ref:"#2"},
          {n:"r3", t:"Rectangulo", ref:"#3"},
          {n:"r4", t:"Rectangulo", ref:"#4"}],
   heap:[{id:"#1", cls:"Rectangulo", f:[["x1","0.0"],["y1","0.0"],["x2","2.0"],["y2","2.0"],["nombre","\"Rectángulo 1\""]]},
         {id:"#2", cls:"Rectangulo", f:[["x1","5.0"],["y1","5.0"],["x2","7.0"],["y2","7.0"],["nombre","\"La copia de r1\""]]},
         {id:"#3", cls:"Rectangulo", f:[["x1","0.0"],["y1","0.0"],["x2","1.0"],["y2","1.0"],["nombre","\"Rectángulo 3\""]]},
         {id:"#4", cls:"Rectangulo", f:[["x1","0.0"],["y1","0.0"],["x2","8.0"],["y2","3.0"],["nombre","\"Rectángulo 4\""]]}]
 }
};

/* ---------- Diagramas de clases ---------- */
window.UML = {

 "punto0": { title:"La clase Punto tal como sale de los apuntes",
   classes:[{name:"Punto",
     attrs:["~ x : int","~ y : int"],
     methods:["~ obtenerX() : int","~ obtenerY() : int",
              "~ establecerX(valor : int) : void","~ establecerY(valor : int) : void"],
     note:"Sin modificadores: todo es visible dentro del paquete."}]
 },

 "punto1": { title:"Punto encapsulado",
   classes:[{name:"Punto",
     attrs:["- x : int","- y : int","- cantidadPuntos : int {static}"],
     methods:["+ obtenerX() : int","+ obtenerY() : int",
              "+ establecerX(x : int) : void","+ establecerY(y : int) : void",
              "+ obtenerCantidadPuntos() : int {static}"],
     note:"El estado es privado (−) y la interfaz pública (+). Los miembros estáticos se subrayan o se marcan {static}."}]
 },

 "punto2": { title:"Punto con sus tres constructores",
   classes:[{name:"Punto",
     attrs:["- x : int","- y : int","- cantidadPuntos : int {static}"],
     methods:["«constructor» + Punto()","«constructor» + Punto(x : int, y : int)",
              "«constructor» + Punto(p : Punto)",
              "+ obtenerX() : int","+ obtenerY() : int",
              "+ establecerX(x : int) : void","+ establecerY(y : int) : void",
              "+ obtenerCantidadPuntos() : int {static}","+ toString() : String"],
     note:"Los tres constructores comparten nombre: los distingue su lista de parámetros."}]
 },

 "rect0": { title:"Primer boceto de Rectangulo",
   classes:[{name:"Rectangulo",
     attrs:["+ x1 : double","+ y1 : double","+ x2 : double","+ y2 : double"],
     methods:[],
     note:"Solo estado, y además público. Funciona, pero no está encapsulado."}]
 },

 "rect1": { title:"Rectangulo con miembros de clase",
   classes:[{name:"Rectangulo",
     attrs:["+ x1 : double","+ y1 : double","+ x2 : double","+ y2 : double",
            "- nombre : String","- numRectangulos : int {static}",
            "+ nombreFigura : String {static}","+ PI : double {static, final}"],
     methods:[],
     note:"Los cuatro últimos no describen un rectángulo concreto: describen a la clase."}]
 },

 "rect3": { title:"Rectangulo encapsulado",
   classes:[{name:"Rectangulo",
     attrs:["- x1 : double","- y1 : double","- x2 : double","- y2 : double","- nombre : String",
            "- numRectangulos : int {static}","+ NOMBRE_FIGURA : String {static, final}"],
     methods:["+ obtenerNombre() : String","+ establecerNombre(nombre : String) : void",
              "+ obtenerX1() : double","+ establecerX1(x1 : double) : void",
              "+ calcularSuperficie() : double","+ calcularPerimetro() : double",
              "+ desplazar(X : double, Y : double) : void",
              "- esValido() : boolean",
              "+ obtenerNumRectangulos() : int {static}"],
     note:"Todo el estado en privado. Fíjate en esValido(): es un método auxiliar y por eso también es privado."}]
 },

 "dni": { title:"La clase Dni: la letra no se guarda, se calcula",
   classes:[{name:"Dni",
     attrs:["- LETRAS : String {static, final}","- numDNI : int"],
     methods:["«constructor» + Dni(dni : int)","«constructor» + Dni(nif : String)",
              "+ obtenerDNI() : int","+ obtenerNIF() : String",
              "+ establecer(dni : int) : void","+ establecer(nif : String) : void",
              "- calcularLetraNIF(dni : int) : char {static}",
              "- validarNIF(nif : String) : boolean",
              "- extraerLetraNIF(nif : String) : char {static}",
              "- extraerNumeroNIF(nif : String) : int {static}"],
     note:"Cuatro métodos privados de apoyo y dos parejas de métodos sobrecargados."}]
 },

 "bicicleta": { title:"Bicicleta: tu turno",
   classes:[{name:"Bicicleta",
     attrs:["+ RUEDAS : int {static, final}","+ VELOCIDAD_MAXIMA : double {static, final}",
            "- bicicletasFabricadas : int {static}",
            "- marca : String","- modelo : String","- color : String",
            "- anyo : int","- velocidad : double"],
     methods:["«constructor» + Bicicleta()","«constructor» + Bicicleta(marca, modelo, color, anyo)",
              "«constructor» + Bicicleta(b : Bicicleta)",
              "+ pedalear(incremento : double) : void","+ frenar(decremento : double) : void",
              "+ obtenerBicicletasFabricadas() : int {static}","+ toString() : String"],
     note:"Este es el diagrama al que tienes que llegar en el momento de práctica."}]
 },

 "segmento": { title:"Composición: Segmento está hecho de Puntos",
   classes:[{name:"Segmento",
     attrs:["- origen : Punto","- destino : Punto"],
     methods:["«constructor» + Segmento(origen : Punto, destino : Punto)",
              "«constructor» + Segmento(x1, y1, x2, y2 : int)",
              "+ obtenerOrigen() : Punto",
              "+ calcularLongitud() : double",
              "+ calcularPuntoMedio() : Punto",
              "+ toString() : String"],
     note:"Los dos atributos no son números: son objetos de una clase que ya teníamos. A esta relación se la llama composición, y se lee «un Segmento TIENE dos Puntos»."},
    {name:"Punto",
     attrs:["- x : int","- y : int"],
     methods:["+ obtenerX() : int","+ obtenerY() : int","+ toString() : String"],
     note:"Punto no se entera de nada: no sabe que alguien lo está usando como pieza. Esa independencia es lo que permite reutilizarlo."}]
 },

 "pantalla": { title:"Pantalla: una matriz como estado",
   classes:[{name:"Pantalla",
     attrs:["+ ENCENDIDO : char {static, final}","+ APAGADO : char {static, final}",
            "- pixeles : char[][]","- filas : int","- columnas : int"],
     methods:["«constructor» + Pantalla(filas : int, columnas : int)",
              "+ apagarTodo() : void",
              "- esValida(f : int, c : int) : boolean",
              "+ encender(f : int, c : int) : boolean",
              "+ estaEncendido(f : int, c : int) : boolean",
              "+ contarEncendidos() : int",
              "+ mostrar() : void"],
     note:"El array es privado y nadie de fuera lo toca: todas las operaciones pasan por métodos que comprueban los límites con esValida."}]
 },

 "producto": { title:"Producto: una clase pensada para una colección",
   classes:[{name:"Producto",
     attrs:["+ MAS_BARATO : int {static, final}","+ IGUAL : int {static, final}",
            "+ MAS_CARO : int {static, final}","- productosCreados : int {static}",
            "- codigo : String","- nombre : String","- precio : double","- stock : int"],
     methods:["«constructor» + Producto(codigo, nombre, precio, stock)",
              "«constructor» + Producto(codigo, nombre)",
              "«constructor» + Producto(otro : Producto)",
              "+ obtenerCodigo() : String","+ obtenerNombre() : String",
              "+ obtenerPrecio() : double","+ obtenerStock() : int",
              "+ establecerNombre(nombre : String) : void",
              "+ establecerPrecio(precio : double) : void",
              "+ establecerPrecio(precio : String) : void",
              "+ establecerStock(stock : int) : void",
              "+ aplicarDescuento(porcentaje : double) : void",
              "+ compararPrecioCon(otro : Producto) : int",
              "+ obtenerProductosCreados() : int {static}",
              "+ toString() : String"],
     note:"Tres cosas la hacen apta para una colección: un identificador que no se puede cambiar (codigo, sin setter), un toString legible, y métodos que comparan por contenido."}]
 }
};

/* ---------- Tablas de consulta ---------- */
window.TABLAS = {

 "visibilidad": {
   label:"Modificadores de acceso",
   hint:"Cuatro niveles para los miembros; para la clase en sí solo valen <b>public</b> y el de paquete.",
   cols:["Modificador","La propia clase","Mismo paquete","Subclase (otro paquete)","Cualquier clase"],
   rows:[["public","Sí","Sí","Sí","Sí"],
         ["protected","Sí","Sí","Sí","No"],
         ["(sin modificador)","Sí","Sí","No","No"],
         ["private","Sí","No","No","No"]]
 },

 "modclase": {
   label:"Modificadores de la clase",
   hint:"Se escriben delante de <code>class</code>. <b>final</b> y <b>abstract</b> son excluyentes.",
   cols:["Modificador","Qué significa"],
   rows:[["public","Visible desde cualquier otra clase del programa. Solo puede haber una clase public por fichero .java, y debe llamarse igual que el fichero."],
         ["(sin modificador)","Visible solo desde las clases del mismo paquete."],
         ["abstract","La clase no es instanciable: no se pueden crear objetos de ella, hay que heredar."],
         ["final","No se pueden crear clases que hereden de ella."]]
 },

 "conversiones": {
   label:"Conversiones de String.format",
   hint:"El especificador empieza siempre por <code>%</code>. Los resultados con coma decimal son los del idioma español.",
   cols:["Conversión","Para qué tipos","Ejemplo","Resultado"],
   rows:[["%b  %B","boolean (con otros tipos escribe siempre true)","String.format(\"%b\", true)","true"],
         ["%s  %S","cualquiera: convierte el objeto a cadena con toString()","String.format(\"%s\", \"hola mundo\")","hola mundo"],
         ["%d","tipos enteros","String.format(\"%d\", 10)","10"],
         ["%e  %E","float y double, en notación científica","String.format(\"%E\", 10.5)","1,050000E+01"],
         ["%f","float y double, en decimal","String.format(\"%f\", 10.5)","10,500000"],
         ["%g  %G","float y double: elige la forma más corta","String.format(\"%g\", 10.5)","10,5000"],
         ["%n","salto de línea del sistema","String.format(\"a%nb\")","a + salto + b"],
         ["%%","un porcentaje literal","String.format(\"100%%\")","100%"]]
 },

 "modificadores": {
   label:"Modificadores de formato",
   hint:"Se colocan entre el <code>%</code> y la letra de conversión: <code>%[ancho][.precisión]conversión</code>. Los corchetes indican que son opcionales, no se escriben.",
   cols:["Especificador","Qué hace","Resultado"],
   rows:[["%5d","Ancho mínimo 5: rellena con espacios por la izquierda","«   10»"],
         ["%-5d","Ancho mínimo 5, alineado a la izquierda","«10   »"],
         ["%05d","Ancho mínimo 5, rellenando con ceros","00010"],
         ["%.3f","Tres decimales como mínimo, rellenando con ceros por la derecha","4,200"],
         ["%,d","Separador de millares del idioma","1.234.567"],
         ["%1$d","Índice de argumento: usa el primer argumento (el primero es el 1, no el 0)","se puede repetir las veces que haga falta"]]
 },

 "entrega": {
   label:"Ejercicios obligatorios",
   hint:"Los cuatro ejercicios de la entrega y su peso. <b>Aquí solo está el enunciado</b>; el detalle completo, en la explicación.",
   cols:["Ejercicio","Peso","Qué técnicas necesitas"],
   rows:[["1 · Cuentas","10 %","Encapsulación, setters que validan, constructores sobrecargados y toString. Capítulos 4 y 5."],
         ["2 · Personas","20 %","Lo anterior más métodos privados, constantes como valor de retorno, Scanner y Random. Capítulos 4, 5 y 7."],
         ["3 · Libros","40 %","Lo anterior más ArrayList de objetos, búsqueda por identificador y menú. Capítulos 6 y 7."],
         ["4 · Empleados","30 %","Lo anterior más recorrer para acumular, buscar el máximo, validar duplicados y ordenar. Capítulo 6."]]
 },

 "tecnicas": {
   label:"De la técnica al ejercicio",
   hint:"Cada cosa que piden los boletines y el paso de este tutorial donde se explica.",
   cols:["Lo que piden","Técnica","Capítulo"],
   rows:[["«No queremos que se accedan directamente a ellos»","Atributos privados y métodos de acceso","4"],
         ["«Si la cantidad es negativa, no se hará nada»","Setter que valida antes de asignar","4"],
         ["«No será visible al exterior»","Método privado de apoyo","4"],
         ["«Crea dos constructores que cumplan lo anterior»","Sobrecarga de constructores y this(...)","5"],
         ["«Usa una constante para ello»","static final como valor por defecto o de retorno","2 y 7"],
         ["«Devuelve toda la información del objeto»","toString() con String.format","5 y anexo"],
         ["«Un objeto que contiene otro objeto»","Composición","6"],
         ["«Representaremos el tablero como un array»","Un array o matriz como atributo privado","6"],
         ["«Mantén un ArrayList de objetos»","Colección de objetos propios","6"],
         ["«Buscar por ISBN / por ID»","Recorrer comparando un atributo y devolver el objeto o null","6"],
         ["«Validar que el ID no esté repetido»","La misma búsqueda, usada antes de añadir","6"],
         ["«Ordenar por salario»","Comparar dos objetos por un atributo","6"],
         ["«public static void leerAlumno(Alumno a)»","Pasar un objeto a un método: se modifica el original","7"],
         ["«Pide por teclado…»","Scanner y validación antes de construir","7"],
         ["«Genera un número aleatorio de 8 cifras»","Random dentro de un método privado","7"],
         ["«El menú debe repetirse hasta salir»","do-while con switch","7"]]
 },

 "scanner": {
   label:"Leer datos con Scanner",
   hint:"El método que uses tiene que cuadrar con el tipo que esperas. Mezclarlos es la causa del fallo más típico.",
   cols:["Método","Lee","Cuidado"],
   rows:[["next()","Una palabra, hasta el primer espacio","Deja el salto de línea sin consumir."],
         ["nextLine()","La línea entera, espacios incluidos","Para nombres y direcciones."],
         ["nextInt()","Un entero","Si lo que viene no es un entero: InputMismatchException."],
         ["nextDouble()","Un decimal","En español espera coma, no punto."],
         ["hasNextInt()","No lee: pregunta si lo siguiente es un entero","La forma elegante de validar antes de leer."],
         ["nextInt() + nextLine()","El problema clásico","Tras un nextInt(), el primer nextLine() devuelve vacío: hay que consumir el salto con un nextLine() extra."]]
 }
};
