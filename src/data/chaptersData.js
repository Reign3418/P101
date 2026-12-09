// Bilingual Curriculum Dataset: English & Spanish with Deep Dive & Gaddis Book References
export const CHAPTERS_DATA = [
{
    "num": 1,
    "code_module": "Module 1",
    "title": "Variables, Data Types & Formatting",
    "icon": "🐍",
    "prof_source": "Prof. Jade Cao (CCCC) — 01_Variables_and_Data_Types.ipynb",
    "desc": "Variables as memory labels, string transformations (f-strings, whitespace stripping), integers, floats, and the Student Profile Card mini-project.",
    "sections": [
      {
        "id": "1-1",
        "num": "1.1",
        "title": "Variables: Names for Values in Memory",
        "why": "Computers need human-friendly labels to track data stored in RAM. Assigning `score = 95` puts 95 into a memory slot and labels that slot `score`.",
        "concept": "Variables reference objects in RAM. Python is dynamically typed with primitives: int, float, str, bool (inspect with `type(x)`). Explicit conversion (`int()`, `float()`, `str()`) casts data types. Naming: must start with a letter or underscore, no spaces, snake_case standard.",
        "code": "student_name = 'Maya'\nquiz_score = 9\nfavorite_snack = 'popcorn'\nprint(f'{student_name} scored {quiz_score}/10 and loves {favorite_snack}.')",
        "expected_output": "Maya scored 9/10 and loves popcorn.",
        "pitfall": "Forgetting that Python variable names are case-sensitive: `Score` and `score` are two completely different memory slots!",
        "rep": {
          "title": "Student Profile Card Rep",
          "prompt": "Create student='Alex', course='Intro to Python', and room=204. Combine into card = f'{student} is in {course} (Room {room})'.",
          "starter": "student = 'Alex'\ncourse = 'Intro to Python'\nroom = 204\n# TODO: create card using an f-string combining student, course, and room\ncard = \nprint(card)",
          "test_var": "card",
          "expected_val": "Alex is in Intro to Python (Room 204)",
          "title_es": "Repetición: Tarjeta de Perfil Estudiantil",
          "prompt_es": "Crea student='Alex', course='Intro to Python', y room=204. Combina en card = f'{student} is in {course} (Room {room})'."
        },
        "quiz": {
          "question": "Which of the following is a valid Python variable name following PEP 8 conventions?",
          "options": [
            "2nd_score",
            "quiz score",
            "total_score",
            "total-score"
          ],
          "answer": 2,
          "explanation": "In Python, variable names cannot start with numbers, cannot contain spaces, and cannot contain hyphens. `total_score` uses valid snake_case!",
          "question_es": "¿Cuál de los siguientes es un nombre de variable válido en Python según las convenciones PEP 8?",
          "options_es": [
            "2nd_score",
            "quiz score",
            "total_score",
            "total-score"
          ],
          "explanation_es": "En Python, los nombres de variables no pueden comenzar con números, contener espacios ni guiones. ¡`total_score` utiliza snake_case válido!"
        },
        "title_es": "Variables: Nombres para Valores en Memoria",
        "why_es": "Las computadoras necesitan etiquetas comprensibles para rastrear datos almacenados en la RAM. Asignar `score = 95` almacena 95 en una ranura de memoria y nombra esa ranura `score`.",
        "concept_es": "Las variables referencian objetos en RAM. Python tiene tipado dinámico con tipos primitivos: int, float, str, bool (inspeccionar con `type(x)`). La conversión explícita (`int()`, `float()`, `str()`) adapta datos. Nomenclatura: iniciar con letra o guion bajo, sin espacios, snake_case estándar.",
        "pitfall_es": "¡Olvidar que las variables en Python distinguen mayúsculas y minúsculas: `Score` y `score` son dos ranuras de memoria completamente diferentes!",
        "book_ref": {
          "gaddis_chapter": 2,
          "gaddis_section": "Sections 2.5 & 2.7",
          "title": "Variables and Assignment Statements",
          "explanation": "Gaddis explains that in Python, a variable is not a physical container—it is a name that references an object created in computer memory (RAM). When an assignment statement executes, Python evaluates the expression on the right-hand side first, allocates memory for the value, and binds the variable name on the left to that address.",
          "explanation_es": "Gaddis explica que en Python una variable no es un contenedor físico, sino un nombre que hace referencia a un objeto creado en la memoria RAM. Al ejecutarse una asignación, Python primero evalúa la expresión del lado derecho, reserva memoria para el valor y vincula el nombre de la variable de la izquierda a esa dirección."
        },
        "breakdown": {
          "analogy": "Think of RAM as a vast warehouse of numbered storage boxes. You do not write 'score' on the box; instead, '95' is placed inside a box, and you attach a luggage tag labeled 'score' with a string pointing directly to that box.",
          "analogy_es": "Imagina la memoria RAM como un almacén gigante con casilleros numerados. No escribes 'score' en el casillero; en su lugar, colocas '95' adentro y le atas una etiqueta con el nombre 'score' que apunta directamente a ese casillero.",
          "steps": [
            "1. Evaluation: The CPU reads 95 and builds an integer object in RAM (e.g. at memory address 0x104A).",
            "2. Tagging: Python writes the name 'score' in its internal variable table and points it to address 0x104A.",
            "3. Reassignment: If you later write score = 96, Python creates a brand-new object '96' elsewhere and moves the tag."
          ],
          "steps_es": [
            "1. Evaluación: La CPU lee 95 y construye un objeto entero en RAM (ej. dirección de memoria 0x104A).",
            "2. Etiquetado: Python registra el nombre 'score' en su tabla interna y lo vincula a la dirección 0x104A.",
            "3. Reasignación: Si luego ejecutas score = 96, Python crea un nuevo objeto '96' en otra dirección y traslada la etiqueta."
          ]
        },
        "deep_dive": {
          "concept": "Object References & Integer Interning",
          "detail": "In Python, everything is a first-class object. Unlike languages where variables hold raw binary in fixed memory slots, Python variables are pointer references. You can inspect an object's memory address using id(score). Furthermore, CPython pre-allocates and caches small integers from -5 to 256 ('interning'); any variable assigned to 95 shares the exact same memory address to conserve RAM.",
          "detail_es": "En Python, todo es un objeto de primera clase. A diferencia de lenguajes donde las variables guardan binario directo en ranuras fijas, en Python son punteros de referencia. Puedes ver la dirección de memoria usando id(score). Además, CPython precarga en caché los enteros pequeños de -5 a 256 ('interning'), compartiendo la misma dirección de memoria para ahorrar RAM."
        }
      },
      {
        "id": "1-2",
        "num": "1.2",
        "title": "Strings: Transformations, Whitespace & f-Strings",
        "why": "User text is messy (extra spaces, inconsistent capitalization). String methods sanitize inputs so 'yes ' and 'YES' both match 'yes'.",
        "concept": "Strings are immutable sequences. Cleaning methods: `.strip()`, `.rstrip()`, `.lstrip()` remove whitespace; `.lower()`, `.upper()`, `.title()` sanitize case. Modern f-strings inject variables cleanly. Traceback clues: `SyntaxError` (grammar broken), `NameError` (variable missing from memory table), `TypeError` (invalid operation on types).",
        "code": "raw_name = '   jordan smith   '\nclean_name = raw_name.strip().title()\nprint(f'Formatted: |{clean_name}|')",
        "expected_output": "Formatted: |Jordan Smith|",
        "pitfall": "Strings in Python are immutable! Calling `name.strip()` does NOT change `name` unless you reassign it: `name = name.strip()`.",
        "rep": {
          "title": "Clean and Format Name Rep",
          "prompt": "Given raw = '  ada lovelace  ', clean whitespace and title-case into 'clean_name'.",
          "starter": "raw = '  ada lovelace  '\n# TODO: strip whitespace and title-case raw, store in clean_name\nclean_name = \nprint(clean_name)",
          "test_var": "clean_name",
          "expected_val": "Ada Lovelace",
          "title_es": "Repetición: Limpieza y Formato de Nombre",
          "prompt_es": "Dado raw = '  ada lovelace  ', limpia espacios en blanco y aplica mayúsculas en 'clean_name'."
        },
        "quiz": {
          "question": "What does `user = '  chris  '; user.strip(); print(user)` output on screen?",
          "options": [
            "'chris'",
            "'  chris  '",
            "None",
            "SyntaxError"
          ],
          "answer": 1,
          "explanation": "Strings are immutable! Calling `user.strip()` returns a new clean string, but because we didn't reassign `user = user.strip()`, `user` still has its spaces!",
          "question_es": "¿Qué muestra en pantalla `user = '  chris  '; user.strip(); print(user)`?",
          "options_es": [
            "'chris'",
            "'  chris  '",
            "None",
            "SyntaxError"
          ],
          "explanation_es": "¡Las cadenas son inmutables! Llamar a `user.strip()` genera una nueva cadena limpia, pero como no reasignamos `user = user.strip()`, ¡`user` conserva sus espacios!"
        },
        "title_es": "Cadenas: Transformaciones, Espacios y f-Strings",
        "why_es": "El texto introducido por el usuario suele ser desordenado (espacios adicionales, mayúsculas inconsistentes). Los métodos de cadenas limpian entradas para que 'si ' y 'SI' coincidan con 'si'.",
        "concept_es": "Las cadenas son secuencias inmutables. Métodos de limpieza: `.strip()`, `.rstrip()`, `.lstrip()` eliminan espacios; `.lower()`, `.upper()`, `.title()` corrigen mayúsculas/minúsculas. Las f-strings inyectan variables. Pistas de errores: `SyntaxError` (gramática rota), `NameError` (variable no encontrada en memoria), `TypeError` (operación ilegal entre tipos).",
        "pitfall_es": "¡Las cadenas en Python son inmutables! Llamar a `name.strip()` NO modifica `name` a menos que lo reasignes: `name = name.strip()`.",
        "book_ref": {
          "gaddis_chapter": 2,
          "gaddis_section": "Sections 2.8, 2.10 & Ch 8 (Section 8.3)",
          "title": "String Literals, Formatting & Immutability",
          "explanation": "Gaddis emphasizes that strings are immutable sequences of characters. Methods like .strip(), .lower(), or .title() never alter the original string in place—they construct and return a brand-new string in memory. If you do not assign the returned string back to a variable, the cleaned version is immediately garbage-collected.",
          "explanation_es": "Gaddis enfatiza que las cadenas de texto son secuencias inmutables de caracteres. Métodos como .strip(), .lower() o .title() nunca modifican la cadena original; crean y devuelven una cadena totalmente nueva en RAM. Si no reasignas el resultado a una variable, la versión limpia se descarta inmediatamente."
        },
        "breakdown": {
          "analogy": "Imagine writing a sentence on a stone tablet with a chisel. You cannot erase spaces or fix capitalization on that tablet. To clean it, you must copy the polished letters onto a fresh tablet and hand that one to the reader.",
          "analogy_es": "Imagina escribir una frase en una lápida de piedra con cincel. No puedes borrar espacios ni corregir mayúsculas en esa piedra. Para corregirla, debes tallar las letras limpias en una piedra nueva y entregar esa nueva piedra.",
          "steps": [
            "1. Raw Input: raw_name = '  maya  ' stores the spaces and characters at memory address A.",
            "2. Method Call: raw_name.strip() calculates 'maya' and places it at new memory address B.",
            "3. Crucial Assignment: Writing name = raw_name.strip() moves the 'name' tag to address B. Without reassignment, address B is lost."
          ],
          "steps_es": [
            "1. Entrada Original: raw_name = '  maya  ' almacena los espacios y caracteres en la dirección A.",
            "2. Llamada al Método: raw_name.strip() calcula 'maya' y lo coloca en una nueva dirección B.",
            "3. Asignación Clave: Escribir name = raw_name.strip() mueve la etiqueta 'name' a la dirección B. Sin reasignar, la dirección B se pierde."
          ]
        },
        "deep_dive": {
          "concept": "String Immutability & f-String Bytecode",
          "detail": "Why are strings immutable in Python? Thread-safety and hashability! Because strings cannot change, Python can safely use them as dictionary keys and hash them once. When using f-strings (f'Hello {name}'), Python converts this directly into the BUILD_STRING bytecode instruction, which executes faster than the older % or .format() methods.",
          "detail_es": "¿Por qué las cadenas son inmutables en Python? ¡Por seguridad en hilos y capacidad de hash! Al no poder cambiar, Python las usa de forma segura como claves de diccionarios. Las f-strings (f'Hola {nombre}') se compilan directamente en la instrucción de bytecode BUILD_STRING, siendo mucho más rápidas que % o .format()."
        }
      }
    ],
    "title_es": "Variables, Tipos de Datos y Formato",
    "desc_es": "Variables como etiquetas de memoria, transformaciones de texto (f-strings, eliminación de espacios), enteros, flotantes y el mini-proyecto Tarjeta de Perfil Estudiantil."
  },
  {
    "num": 2,
    "code_module": "Module 2.1",
    "title": "Introducing Lists (Store, Access, & Organize)",
    "icon": "📋",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module2.1_Intro_to_Lists.ipynb",
    "desc": "Prof. Cao teaches lists early: 0-based and negative indexing, modifying elements, append(), insert(), del, pop(), remove(), sort() vs sorted().",
    "sections": [
      {
        "id": "2-1",
        "num": "2.1",
        "title": "List Indexing & Adding Items (append & insert)",
        "why": "A single variable holds only one value. A list holds an entire sequence in order. `append()` adds to the back of the line; `insert()` cuts into a specific slot.",
        "concept": "Lists use zero-based indexing (`[0]`). Negative indexes count from the end (`[-1]` is the last item). `append(x)` adds at the end; `insert(idx, x)` adds at position.",
        "code": "waitlist = ['Maya', 'Leo']\nwaitlist.append('Ava')\nwaitlist.insert(0, 'Chris')\nprint(f'Queue: {waitlist}')\nprint(f'First: {waitlist[0]}, Last: {waitlist[-1]}')",
        "expected_output": "Queue: ['Chris', 'Maya', 'Leo', 'Ava']\nFirst: Chris, Last: Ava",
        "pitfall": "IndexError: attempting to access index equal to len(list). For a list of 3 items, valid indexes are 0, 1, 2. Index 3 crashes!",
        "rep": {
          "title": "Coffee Order Queue Rep",
          "prompt": "Start with orders = ['latte', 'drip']. Append 'mocha' and insert 'espresso' at index 0. Store first item in 'next_order'.",
          "starter": "orders = ['latte', 'drip']\n# TODO: append 'mocha' to orders, then insert 'espresso' at index 0\n\n\nnext_order = \nprint(next_order)",
          "test_var": "next_order",
          "expected_val": "espresso",
          "title_es": "Repetición: Cola de Pedidos de Café",
          "prompt_es": "Comienza con orders = ['latte', 'drip']. Agrega 'mocha' con append e inserta 'espresso' en el índice 0. Guarda el primer elemento en 'next_order'."
        },
        "quiz": {
          "question": "Given `planets = ['Mercury', 'Venus', 'Earth', 'Mars']`, what does `planets[-2]` return?",
          "options": [
            "'Mercury'",
            "'Venus'",
            "'Earth'",
            "'Mars'"
          ],
          "answer": 2,
          "explanation": "Negative indexing counts backwards from the right: -1 is 'Mars', -2 is 'Earth'!",
          "question_es": "Dada la lista `planets = ['Mercury', 'Venus', 'Earth', 'Mars']`, ¿qué devuelve `planets[-2]`?",
          "options_es": [
            "'Mercury'",
            "'Venus'",
            "'Earth'",
            "'Mars'"
          ],
          "explanation_es": "La indexación negativa cuenta hacia atrás desde la derecha: -1 es 'Mars', ¡y -2 es 'Earth'!"
        },
        "title_es": "Indexación de Listas y Agregar Elementos (append e insert)",
        "why_es": "Una sola variable contiene un solo valor. Una lista contiene una secuencia completa en orden. `append()` agrega al final de la cola; `insert()` inserta en una posición específica.",
        "concept_es": "Las listas usan indexación en base cero (`[0]`). Los índices negativos cuentan desde el final (`[-1]` es el último). `append(x)` añade al final; `insert(idx, x)` añade en la posición.",
        "pitfall_es": "IndexError: intentar acceder a un índice igual a len(lista). Para una lista de 3 elementos, los índices válidos son 0, 1, 2. ¡El índice 3 provoca un error fatal!",
        "book_ref": {
          "gaddis_chapter": 7,
          "gaddis_section": "Sections 7.1, 7.2 & 7.5",
          "title": "Introduction to Lists & Indexing",
          "explanation": "Gaddis introduces lists as mutable, dynamic sequences. Unlike static arrays in other languages, Python lists automatically resize in RAM. Gaddis details zero-based indexing (0 to len-1) and negative indexing (-1 to -len), showing how Python computes the target element's memory offset.",
          "explanation_es": "Gaddis presenta las listas como secuencias dinámicas y mutables. A diferencia de los arreglos estáticos en otros lenguajes, las listas en Python se redimensionan automáticamente en la RAM. Detalla la indexación desde cero (0 a len-1) y la negativa (-1 a -len), mostrando cómo calcula el desplazamiento en memoria."
        },
        "breakdown": {
          "analogy": "Picture a train with linked freight cars. Index 0 is the engine cab, index 1 is the next car, and index -1 is the caboose at the very end. Calling .append() couples a new car to the back, while .insert(0) decouples the engine and pushes every existing car back by one slot.",
          "analogy_es": "Imagina un tren con vagones enlazados. El índice 0 es la locomotora, el 1 es el siguiente vagón y el -1 es el furgón de cola. Usar .append() engancha un vagón al final, mientras que .insert(0) desacopla la locomotora y empuja todos los vagones un espacio hacia atrás.",
          "steps": [
            "1. Zero-Based Indexing: The index represents the offset (distance) from the start. Offset 0 means 'right at the beginning'.",
            "2. Memory Overhead: .append() is blazing fast (O(1)) because it adds to the tail. .insert(0) is expensive (O(n)) because Python must shift every item one index right.",
            "3. Bounds Check: Attempting to read list[len(list)] triggers IndexError because indexing stops at length - 1."
          ],
          "steps_es": [
            "1. Indexación en Base 0: El índice representa el desplazamiento (distancia) desde el inicio. El desplazamiento 0 significa 'justo al comienzo'.",
            "2. Costo de Memoria: .append() es ultra rápido (O(1)) porque agrega al final. .insert(0) es costoso (O(n)) porque Python debe desplazar todos los elementos un lugar a la derecha.",
            "3. Límite de Rango: Intentar leer list[len(list)] genera IndexError porque la indexación termina en longitud - 1."
          ]
        },
        "deep_dive": {
          "concept": "Dynamic Array Over-Allocation",
          "detail": "Under the hood, a Python list is a C array of pointers. When a list runs out of room, CPython doesn't allocate just 1 extra slot—it over-allocates proportional extra capacity (approximately 1.125x + 3 slots). This over-allocation guarantees that .append() achieves amortized O(1) constant time performance in high-throughput applications.",
          "detail_es": "Internamente, una lista de Python es un arreglo en C de punteros. Cuando se queda sin espacio, CPython no asigna solo 1 espacio extra, sino que reserva capacidad proporcional adicional (aprox. 1.125x + 3 espacios). Esta sobreasignación garantiza que .append() logre un tiempo constante O(1) amortizado en sistemas de alto rendimiento."
        }
      },
      {
        "id": "2-2",
        "num": "2.2",
        "title": "Removing Items & Organizing (del, pop, remove, sort)",
        "why": "Different jobs require different tools: `del` removes by index; `pop()` removes and hands you the item; `remove()` searches by value; `sort()` organizes.",
        "concept": "`del list[idx]` deletes. `item = list.pop(idx)` removes and returns. `list.remove('value')` deletes first matching item. `list.sort()` changes in-place; `sorted(list)` returns a sorted copy.",
        "code": "tasks = ['email prof', 'lab homework', 'buy coffee']\ncompleted = tasks.pop(0)\nprint(f'Done: {completed}')\nprint(f'Remaining: {tasks}')",
        "expected_output": "Done: email prof\nRemaining: ['lab homework', 'buy coffee']",
        "pitfall": "Writing `my_list = my_list.sort()`. `sort()` modifies the list in place and returns `None`, so `my_list` becomes `None`!",
        "rep": {
          "title": "Streaming Watchlist Cleanup Rep",
          "prompt": "Given watchlist = ['Dune', 'Shrek', 'Arrival'], pop the last movie into 'watched'.",
          "starter": "watchlist = ['Dune', 'Shrek', 'Arrival']\n# TODO: pop the last movie from watchlist and store it in watched\nwatched = \nprint(watched)",
          "test_var": "watched",
          "expected_val": "Arrival",
          "title_es": "Repetición: Limpieza de Lista de Películas",
          "prompt_es": "Dada watchlist = ['Dune', 'Shrek', 'Arrival'], extrae con pop la última película en 'watched'."
        },
        "quiz": {
          "question": "Why does `print(['banana', 'apple'].sort())` output `None`?",
          "options": [
            "`sort()` does not work on strings",
            "Methods that modify lists in place in Python return `None` by design to prevent confusing copies",
            "It is a syntax error",
            "Because the list was empty"
          ],
          "answer": 1,
          "explanation": "In Python, in-place mutating methods like `.sort()` and `.reverse()` return `None` so you know they modified the existing list rather than creating a new one.",
          "question_es": "¿Por qué `print(['banana', 'apple'].sort())` produce `None`?",
          "options_es": [
            "`sort()` no funciona en cadenas de texto",
            "Los métodos que modifican listas in-situ en Python retornan `None` por diseño para evitar copias confusas",
            "Es un error de sintaxis",
            "Porque la lista estaba vacía"
          ],
          "explanation_es": "En Python, los métodos que mutan directamente como `.sort()` y `.reverse()` retornan `None` para confirmar que modificaron la lista existente en lugar de crear una nueva."
        },
        "title_es": "Eliminar Elementos y Organizar (del, pop, remove, sort)",
        "why_es": "Diferentes tareas requieren herramientas distintas: `del` elimina por índice; `pop()` elimina y te entrega el elemento; `remove()` busca por valor; `sort()` organiza.",
        "concept_es": "`del lista[idx]` elimina. `item = lista.pop(idx)` extrae y retorna. `lista.remove('valor')` elimina la primera coincidencia. `lista.sort()` ordena directamente; `sorted(lista)` retorna una copia ordenada.",
        "pitfall_es": "Escribir `mi_lista = mi_lista.sort()`. `sort()` modifica la lista directamente y retorna `None`, ¡por lo que `mi_lista` se convierte en `None`!",
        "book_ref": {
          "gaddis_chapter": 7,
          "gaddis_section": "Section 7.5",
          "title": "List Methods: del, pop, remove, and In-Place Sorting",
          "explanation": "Gaddis outlines the vital behavioral differences between removal operations: 'del list[i]' removes an element by index without returning it; 'list.pop(i)' removes and hands the value back to your program; 'list.remove(val)' searches for the first occurrence of a value. Furthermore, .sort() modifies the list in place and returns None.",
          "explanation_es": "Gaddis detalla las diferencias cruciales entre las operaciones de eliminación: 'del lista[i]' elimina por índice sin devolver nada; 'lista.pop(i)' extrae el elemento y te lo entrega; 'lista.remove(valor)' busca la primera coincidencia. Además, .sort() ordena la lista directamente y retorna None."
        },
        "breakdown": {
          "analogy": "Imagine an office inbox tray. 'del' is like shredding folder #2 without looking. 'pop()' is picking up folder #2 and placing it on your desk to read. 'remove()' is searching the stack for the folder titled 'Invoices' and discarding it.",
          "analogy_es": "Imagina una bandeja de oficina con carpetas. 'del' es como triturar la carpeta #2 sin mirarla. 'pop()' es tomar la carpeta #2 y ponerla en tu escritorio para trabajar con ella. 'remove()' es buscar en la pila la carpeta que dice 'Facturas' y tirarla.",
          "steps": [
            "1. Choose the Tool: Use .pop() when your program still needs the item (e.g. processing a queue). Use del when discarding by index.",
            "2. Searching by Value: .remove('item') scans from left to right. If the item isn't in the list, it raises a fatal ValueError.",
            "3. The None Trap: Writing my_list = my_list.sort() wipes your data because .sort() returns None to signify it worked in-place."
          ],
          "steps_es": [
            "1. Elige la Herramienta: Usa .pop() cuando el programa necesite procesar el elemento (ej. una cola). Usa del cuando solo quieras descartar por índice.",
            "2. Búsqueda por Valor: .remove('item') busca de izquierda a derecha. Si el valor no existe, produce un error fatal ValueError.",
            "3. La Trampa de None: Escribir mi_lista = mi_lista.sort() destruye tus datos porque .sort() retorna None para avisar que modificó la lista original."
          ]
        },
        "deep_dive": {
          "concept": "Timsort & The In-Place Mutation Contract",
          "detail": "Python's .sort() implements Timsort (developed by Tim Peters in 2002), an adaptive hybrid of merge sort and insertion sort that runs in O(n log n) time. Why does .sort() return None? It is a core Python API design principle: any method that modifies an existing object in-place returns None to prevent programmers from mistaking it for a function that created a new copy.",
          "detail_es": "El método .sort() implementa Timsort (creado por Tim Peters en 2002), un algoritmo híbrido de ordenamiento por fusión e inserción que corre en O(n log n). ¿Por qué retorna None? Es una regla de diseño central de Python: cualquier método que modifique un objeto existente in-situ devuelve None para evitar que el programador crea que generó una copia nueva."
        }
      }
    ],
    "title_es": "Introducción a las Listas (Almacenar, Acceder y Organizar)",
    "desc_es": "La profesora Cao enseña listas desde el inicio: indexación en base 0 y negativa, modificación de elementos, append(), insert(), del, pop(), remove(), sort() frente a sorted()."
  },
  {
    "num": 3,
    "code_module": "Module 2.2",
    "title": "Working with Lists, Slices, & Tuples",
    "icon": "🔄",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module2.2_Working_with_Lists.ipynb",
    "desc": "Looping through lists with for-loops, generating numbers with range(), slices [:], list copy vs assignment, and immutable tuples.",
    "sections": [
      {
        "id": "3-1",
        "num": "3.1",
        "title": "for Loops, range(), and Numerical Lists",
        "why": "Doing things by hand one item at a time is impossible with 10,000 items. A `for` loop automates repetitive tasks over every item in a sequence.",
        "concept": "`for item in collection:` executes the indented block once per item. The iteration variable automatically updates each cycle. `range(start, stop, step)` generates integers up to (non-inclusive) stop. Built-in accumulators: `min()`, `max()`, `sum()`.",
        "code": "daily_miles = [120, 245, 80, 310]\ntotal_miles = 0\nfor miles in daily_miles:\n    total_miles += miles\n    print(f'Logged leg: {miles} mi (Running total: {total_miles} mi)')\nprint(f'Final: {total_miles} mi total across {len(daily_miles)} legs. Longest: {max(daily_miles)} mi')",
        "expected_output": "Logged leg: 120 mi (Running total: 120 mi)\nLogged leg: 245 mi (Running total: 365 mi)\nLogged leg: 80 mi (Running total: 445 mi)\nLogged leg: 310 mi (Running total: 755 mi)\nFinal: 755 mi total across 4 legs. Longest: 310 mi",
        "pitfall": "Indentation errors: Python uses whitespace to know which lines are inside the loop and which line executes after the loop is finished.",
        "rep": {
          "title": "Road Trip Daily Miles Rep",
          "prompt": "Given miles = [150, 220, 85], calculate total = sum(miles) and average = round(total / len(miles), 1). Store average in 'avg_miles'.",
          "starter": "miles = [150, 220, 85]\n# TODO: calculate total = sum(miles), then avg_miles = round(total / len(miles), 1)\ntotal = \navg_miles = \nprint(avg_miles)",
          "test_var": "avg_miles",
          "expected_val": "151.7",
          "title_es": "Repetición: Millas Diarias de Viaje",
          "prompt_es": "Dadas miles = [150, 220, 85], calcula total = sum(miles) y promedio = round(total / len(miles), 1). Guarda en 'avg_miles'."
        },
        "quiz": {
          "question": "What numbers are generated by `list(range(2, 10, 3))`?",
          "options": [
            "[2, 5, 8]",
            "[2, 5, 8, 10]",
            "[3, 6, 9]",
            "[2, 3, 4]"
          ],
          "answer": 0,
          "explanation": "Start at 2, add step of 3: 2 + 3 = 5, 5 + 3 = 8. Adding 3 again reaches 11, which exceeds the stop limit of 10!",
          "question_es": "¿Qué números son generados por `list(range(2, 10, 3))`?",
          "options_es": [
            "[2, 5, 8]",
            "[2, 5, 8, 10]",
            "[3, 6, 9]",
            "[2, 3, 4]"
          ],
          "explanation_es": "Inicia en 2, suma paso de 3: 2 + 3 = 5, 5 + 3 = 8. Sumar 3 de nuevo daría 11, ¡lo cual excede el límite de parada de 10!"
        },
        "title_es": "Bucles for, range() y Listas Numéricas",
        "why_es": "Hacer cosas manualmente elemento por elemento es inviable con 10,000 datos. Un bucle `for` automatiza tareas repetitivas sobre cada elemento de una secuencia.",
        "concept_es": "`for item in coleccion:` ejecuta el bloque indentado una vez por elemento. La variable de iteración se actualiza automáticamente en cada ciclo. `range(inicio, fin, paso)` genera enteros hasta (sin incluir) fin. Funciones integradas: `min()`, `max()`, `sum()`.",
        "pitfall_es": "Errores de indentación: Python utiliza los espacios en blanco para saber qué líneas están dentro del bucle y cuál se ejecuta al terminar.",
        "book_ref": {
          "gaddis_chapter": 4,
          "gaddis_section": "Sections 4.3 & 4.4",
          "title": "The for Loop: A Count-Controlled Loop",
          "explanation": "Gaddis teaches the for loop as an iterative mechanism designed to traverse sequences. The range(start, stop, step) function generates a series of integer values on demand, stopping strictly *before* reaching the stop value.",
          "explanation_es": "Gaddis enseña el bucle for como un mecanismo de iteración diseñado para recorrer secuencias. La función range(inicio, fin, paso) genera una serie de enteros bajo demanda, deteniéndose estrictamente *antes* de alcanzar el valor final."
        },
        "breakdown": {
          "analogy": "Think of a factory assembly line. The 'for' loop is the robot arm. The collection is the conveyor belt. The loop reaches out, grabs the first item, runs your instructions, and automatically advances to the next item until the belt is empty.",
          "analogy_es": "Imagina la línea de ensamblaje de una fábrica. El bucle 'for' es el brazo robótico y la colección es la cinta transportadora. El bucle toma el primer producto, ejecuta tus instrucciones y avanza automáticamente al siguiente hasta terminar la cinta.",
          "steps": [
            "1. Target Variable: In 'for item in items:', Python assigns the current value to 'item' on each pass.",
            "2. Automatic Stepping: No manual index counter (i = i + 1) is needed. Python advances the iterator automatically.",
            "3. Range Boundary: range(1, 5) produces 1, 2, 3, 4. The stop value (5) acts as a wall that stops iteration."
          ],
          "steps_es": [
            "1. Variable de Control: En 'for item in items:', Python asigna el elemento actual a 'item' en cada ciclo.",
            "2. Avance Automático: No necesitas contadores manuales (i = i + 1). Python avanza el iterador por sí mismo.",
            "3. Límite de Range: range(1, 5) genera 1, 2, 3, 4. El valor final (5) actúa como un muro que detiene la repetición."
          ]
        },
        "deep_dive": {
          "concept": "The Python Iterator Protocol (iter & next)",
          "detail": "Under the hood, a for loop does not use indexing at all. It calls iter(collection) to obtain an iterator object, and then repeatedly calls next(iterator) inside a C-level loop. When the sequence is exhausted, the iterator raises a StopIteration exception, which the for loop catches internally to exit cleanly.",
          "detail_es": "Bajo el capó, un bucle for no usa índices en absoluto. Llama a iter(coleccion) para obtener un objeto iterador y luego invoca repetidamente next(iterador) a nivel de C. Al agotarse los datos, se genera la excepción StopIteration, que el bucle for captura en silencio para terminar limpiamente."
        }
      },
      {
        "id": "3-2",
        "num": "3.2",
        "title": "Slicing, Copying (.copy() vs =), and Tuples",
        "why": "`list_b = list_a` does NOT copy the items—it creates a second alias to the exact same list in RAM! To protect data, use `.copy()` or slices `[:]`.",
        "concept": "Slicing: `list[start:stop]`. Safe copy: `friend_route = my_route.copy()`. Tuples: defined with parentheses `(1920, 1080)` and are immutable (read-only).",
        "code": "my_route = ['Raleigh', 'Chicago', 'Denver']\nfriend_route = my_route.copy()\nfriend_route.append('Seattle')\nprint(f'My route: {my_route}')\nprint(f'Friend: {friend_route}')",
        "expected_output": "My route: ['Raleigh', 'Chicago', 'Denver']\nFriend: ['Raleigh', 'Chicago', 'Denver', 'Seattle']",
        "pitfall": "Writing `b = a` and modifying `b`, which secretly modifies `a` because both point to the same memory address.",
        "rep": {
          "title": "Route Preview Slice Rep",
          "prompt": "Given stops = ['Raleigh', 'Richmond', 'DC', 'Philly', 'NYC'], slice the first 3 stops into 'preview'.",
          "starter": "stops = ['Raleigh', 'Richmond', 'DC', 'Philly', 'NYC']\n# TODO: slice the first 3 stops into preview\npreview = \nprint(preview)",
          "test_var": "preview",
          "expected_val": "['Raleigh', 'Richmond', 'DC']",
          "title_es": "Repetición: Vista Previa de Paradas de Ruta",
          "prompt_es": "Dadas stops = ['Raleigh', 'Richmond', 'DC', 'Philly', 'NYC'], extrae las primeras 3 paradas en 'preview'."
        },
        "quiz": {
          "question": "Why should you use a Tuple instead of a List for screen dimensions like `(1920, 1080)`?",
          "options": [
            "Tuples are immutable, guaranteeing dimensions cannot be accidentally modified or corrupted by other functions",
            "Tuples hold larger numbers than lists",
            "Lists cannot store numbers",
            "Tuples run 100x faster"
          ],
          "answer": 0,
          "explanation": "Tuples provide data integrity. When data should remain fixed (like coordinate pairs or screen dimensions), immutability prevents bugs.",
          "question_es": "¿Por qué deberías usar una Tupla en lugar de una Lista para dimensiones de pantalla como `(1920, 1080)`?",
          "options_es": [
            "Las tuplas son inmutables, garantizando que las dimensiones no se alteren accidentalmente por otras funciones",
            "Las tuplas admiten números más grandes que las listas",
            "Las listas no pueden almacenar números",
            "Las tuplas corren 100 veces más rápido"
          ],
          "explanation_es": "Las tuplas garantizan la integridad de los datos. Cuando los valores deben permanecer fijos (como coordenadas o resoluciones), la inmutabilidad previene errores."
        },
        "title_es": "Rebanado (Slicing), Copias (.copy() vs =) y Tuplas",
        "why_es": "`lista_b = lista_a` NO copia los elementos: ¡crea un segundo alias a la misma lista en RAM! Para proteger datos, usa `.copy()` o rebanadas `[:]`.",
        "concept_es": "Rebanado: `lista[inicio:fin]`. Copia segura: `amigo = mi_ruta.copy()`. Tuplas: definidas entre paréntesis `(1920, 1080)` y son inmutables (solo lectura).",
        "pitfall_es": "Escribir `b = a` y modificar `b`, lo cual altera en secreto a `a` porque ambos apuntan a la misma dirección de memoria.",
        "book_ref": {
          "gaddis_chapter": 7,
          "gaddis_section": "Sections 7.3, 7.6 & 7.10",
          "title": "Slices, Copying Lists, and Tuples",
          "explanation": "Gaddis demonstrates that writing 'b = a' does not create a new list—it creates a second reference to the same list. Mutating 'b' alters 'a'. To make an independent copy, you must use a slice 'a[:]' or 'a.copy()'. Gaddis also introduces Tuples as immutable lists wrapped in parentheses.",
          "explanation_es": "Gaddis demuestra que escribir 'b = a' no crea una lista nueva, sino un segundo puntero a la misma lista. Modificar 'b' altera 'a'. Para una copia independiente, debes usar una rebanada 'a[:]' o 'a.copy()'. También presenta las Tuplas como listas inmutables entre paréntesis."
        },
        "breakdown": {
          "analogy": "Imagine giving two keys to the same front door. 'a' is key 1 and 'b' is key 2. If 'b' enters the house and repaints the walls blue, 'a' will see blue walls too! To have separate houses, you must make a clone of the house with .copy().",
          "analogy_es": "Imagina darle dos llaves a la misma casa. 'a' tiene la llave 1 y 'b' la llave 2. Si 'b' entra y pinta las paredes de azul, ¡'a' también las verá azules! Para tener casas independientes, debes construir un clon con .copy().",
          "steps": [
            "1. The Alias Trap: b = a copies only the memory pointer, not the data.",
            "2. Shallow Copy: b = a.copy() or b = a[:] creates a new list structure in RAM with independent element slots.",
            "3. Tuples for Safety: When data should never be modified (screen resolution, coordinates, database primary keys), use Tuples to prevent bugs."
          ],
          "steps_es": [
            "1. La Trampa del Alias: b = a solo copia el puntero de memoria, no los datos.",
            "2. Copia Superficial: b = a.copy() o b = a[:] crea una nueva estructura en RAM con casilleros independientes.",
            "3. Tuplas para Seguridad: Cuando los datos nunca deben alterarse (resolución de pantalla, coordenadas, claves primarias), usa Tuplas para blindar tu código."
          ]
        },
        "deep_dive": {
          "concept": "Memory Aliasing & Shallow vs Deep Copy",
          "detail": "Why do tuples exist if lists do the same job? Memory efficiency and hashability! Tuples have a fixed memory footprint with zero resizing overhead. Furthermore, slicing creates a 'shallow copy'—if a list contains nested lists, the inner lists are still shared! For full independence of nested data, civilian production code uses copy.deepcopy().",
          "detail_es": "¿Por qué existen las tuplas si las listas hacen lo mismo? ¡Por optimización de memoria y seguridad! Las tuplas tienen un tamaño fijo sin costo de redimensionamiento. Además, el rebanado hace una 'copia superficial': ¡si contiene listas anidadas, las internas aún se comparten! En producción se usa copy.deepcopy() para una copia total."
        }
      }
    ],
    "title_es": "Trabajando con Listas, Rebanadas y Tuplas",
    "desc_es": "Recorrer listas con bucles for, generar secuencias numéricas con range(), rebanadas [:], copia de listas frente a asignación, y tuplas inmutables."
  },
  {
    "num": 4,
    "code_module": "Module 3.1",
    "title": "Decision Structures with if, elif, else",
    "icon": "🔀",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module3.1_If_Statements.ipynb",
    "desc": "Boolean conditions, = vs ==, string case handling, multiple conditions (and, or, in), if-elif-else chains, Smart Café Order Assistant.",
    "sections": [
      {
        "id": "4-1",
        "num": "4.1",
        "title": "Comparisons, Boolean Logic & Membership (in)",
        "why": "Programs must branch based on live data. Relational operators compare values; logical operators combine rules; `in` checks if an item exists in a list.",
        "concept": "`==` checks equality; `!=` checks inequality; `=` assigns. Membership: `in` and `not in`. Logic: `and` (both True), `or` (either True), `not` (inverts). Case handling: `answer.strip().lower() == 'yes'`.",
        "code": "available = ['espresso', 'latte', 'cold brew']\nrequested = 'latte'\nif requested in available:\n    print(f'Serving your {requested}!')\nelse:\n    print(f'Sorry, we are out of {requested}.')",
        "expected_output": "Serving your latte!",
        "pitfall": "Accidentally using single `=` inside an `if` header instead of `==`.",
        "rep": {
          "title": "Café Order Availability Rep",
          "prompt": "Given menu = ['muffin', 'bagel', 'scone'] and item = 'bagel', check if item in menu and set available=True.",
          "starter": "menu = ['muffin', 'bagel', 'scone']\nitem = 'bagel'\n# TODO: check if item is in menu and assign the result to available\navailable = \nprint(available)",
          "test_var": "available",
          "expected_val": "True",
          "title_es": "Repetición: Disponibilidad de Menú de Café",
          "prompt_es": "Dado menu = ['muffin', 'bagel', 'scone'] e item = 'bagel', comprueba si item in menu y asigna available=True."
        },
        "quiz": {
          "question": "What is the output of `'admin' in ['alice', 'bob', 'charlie']`?",
          "options": [
            "True",
            "False",
            "None",
            "TypeError"
          ],
          "answer": 1,
          "explanation": "The `in` keyword checks if the item is an element of the collection. Since 'admin' is not in the list, it returns False.",
          "question_es": "¿Cuál es el resultado de `'admin' in ['alice', 'bob', 'charlie']`?",
          "options_es": [
            "True",
            "False",
            "None",
            "TypeError"
          ],
          "explanation_es": "La palabra clave `in` comprueba si el elemento pertenece a la colección. Como 'admin' no está en la lista, retorna False."
        },
        "title_es": "Comparaciones, Lógica Booleana y Pertenencia (in)",
        "why_es": "Los programas deben ramificarse según datos en tiempo real. Los operadores relacionales comparan valores; los lógicos combinan reglas; `in` comprueba si un elemento está en una lista.",
        "concept_es": "`==` comprueba igualdad; `!=` comprueba desigualdad; `=` asigna. Pertenencia: `in` y `not in`. Lógica: `and` (ambas True), `or` (cualquiera True), `not` (invierte). Mayúsculas: `resp.strip().lower() == 'si'`.",
        "pitfall_es": "Usar por accidente un solo `=` dentro del encabezado de un `if` en lugar del comparador `==`.",
        "book_ref": {
          "gaddis_chapter": 3,
          "gaddis_section": "Sections 3.1, 3.5, 3.6 & Ch 7 (Section 7.4)",
          "title": "Boolean Expressions, Relational Operators & Logical Operators",
          "explanation": "Gaddis explains that decision structures rely on boolean expressions that evaluate to either True or False. He warns students against confusing the assignment operator (=) with the equality comparison operator (==), and demonstrates how 'and', 'or', and 'not' combine conditions.",
          "explanation_es": "Gaddis explica que las estructuras de decisión se basan en expresiones booleanas que resultan en True o False. Advierte contra la confusión entre el operador de asignación (=) y el comparador de igualdad (==), y muestra cómo 'and', 'or' y 'not' combinan condiciones."
        },
        "breakdown": {
          "analogy": "Think of a security guard checking IDs at a door. The guard asks: 'Is your name on the guest list?' (`name in guest_list`). If True, the door opens. If False, you are directed to the fallback exit.",
          "analogy_es": "Imagina un guardia de seguridad revisando credenciales. Pregunta: '¿Está tu nombre en la lista?' (`name in lista_invitados`). Si es True, abre la puerta. Si es False, te envía a la salida secundaria.",
          "steps": [
            "1. Comparison: Expressions like score >= 70 evaluate to a Boolean True/False value in the CPU.",
            "2. Case Sensitivity: 'Apple' == 'apple' is False. Always sanitize with .lower() before comparing user input.",
            "3. Membership Check: 'val in list' scans the sequence and returns True without needing a manual loop."
          ],
          "steps_es": [
            "1. Comparación: Expresiones como score >= 70 se evalúan a un valor booleano True o False en la CPU.",
            "2. Sensibilidad a Mayúsculas: 'Manzana' == 'manzana' es False. Limpia siempre con .lower() antes de comparar.",
            "3. Pertenencia: 'val in lista' recorre la colección y devuelve True de inmediato sin requerir un bucle manual."
          ]
        },
        "deep_dive": {
          "concept": "Short-Circuit Evaluation & Bytecode Jumping",
          "detail": "Python optimizes compound conditions using 'short-circuit evaluation'. In an 'and' expression, if the first condition is False, Python never evaluates the second condition because the outcome is guaranteed to be False. In an 'or' expression, if the first condition is True, the rest is skipped. This is critical for preventing crashes, e.g., 'if len(items) > 0 and items[0] == 5:' avoids IndexError.",
          "detail_es": "Python optimiza las condiciones compuestas mediante 'evaluación de cortocircuito'. En una expresión 'and', si la primera condición es False, nunca evalúa la segunda porque el resultado final será False. En un 'or', si la primera es True, el resto se ignora. Esto evita caídas: 'if len(items) > 0 and items[0] == 5:' previene un IndexError."
        }
      },
      {
        "id": "4-2",
        "num": "4.2",
        "title": "The if-elif-else Decision Chain",
        "why": "When decisions have more than two outcomes (like pricing tiers or age categories), `if-elif-else` evaluates top to bottom and exits after the first match.",
        "concept": "`if` checks first condition. `elif` (else-if) checks subsequent mutually exclusive conditions. `else` is the catch-all fallback.",
        "code": "size = 'large'\nif size == 'small':\n    price = 3.50\nelif size == 'medium':\n    price = 4.25\nelif size == 'large':\n    price = 5.00\nelse:\n    price = 0.00\nprint(f'{size.title()} Price: ${price:.2f}')",
        "expected_output": "Large Price: $5.00",
        "pitfall": "Using multiple independent `if` statements instead of `elif`, causing multiple branches to trigger unintentionally.",
        "rep": {
          "title": "Drink Size Pricing Rep",
          "prompt": "Given size='medium', set price=3.00 for small, 4.00 for medium, 5.00 for large. Store price in 'drink_price'.",
          "starter": "size = 'medium'\n# TODO: use if/elif/else to assign drink_price: 3.00 for small, 4.00 for medium, 5.00 for large\n\n\n\nprint(drink_price)",
          "test_var": "drink_price",
          "expected_val": "4.0",
          "title_es": "Repetición: Precios por Tamaño de Bebida",
          "prompt_es": "Dado size='medium', asigna price=3.00 para small, 4.00 para medium, 5.00 para large en 'drink_price'."
        },
        "quiz": {
          "question": "In an `if-elif-else` ladder, what happens once Python finds a True condition?",
          "options": [
            "It executes that block and exits the entire ladder, skipping all remaining elif/else checks",
            "It continues checking every other elif below it",
            "It restarts from the top",
            "It converts the values to integers"
          ],
          "answer": 0,
          "explanation": "In an if-elif-else chain, conditions are mutually exclusive. Once one branch evaluates to True, its block runs and the entire rest of the chain is skipped.",
          "question_es": "En una estructura `if-elif-else`, ¿qué sucede una vez que Python encuentra una condición Verdadera (True)?",
          "options_es": [
            "Ejecuta ese bloque y sale de toda la estructura, ignorando el resto de comprobaciones elif/else",
            "Continúa comprobando cada uno de los elif posteriores",
            "Reinicia desde el principio",
            "Convierte los valores a números enteros"
          ],
          "explanation_es": "En una cadena if-elif-else, las condiciones son mutuamente excluyentes. En cuanto una rama resulta Verdadera, su bloque se ejecuta y el resto de la cadena se omite."
        },
        "title_es": "La Cadena de Decisiones if-elif-else",
        "why_es": "Cuando las decisiones tienen más de dos resultados posibles (como niveles de precios o rangos de edad), `if-elif-else` evalúa de arriba a abajo y sale en la primera coincidencia.",
        "concept_es": "`if` evalúa la primera condición. `elif` (else-if) evalúa condiciones posteriores mutuamente excluyentes. `else` es la opción por defecto cuando nada coincide.",
        "pitfall_es": "Usar múltiples sentencias `if` independientes en lugar de `elif`, provocando que varias ramas se ejecuten sin desearlo.",
        "book_ref": {
          "gaddis_chapter": 3,
          "gaddis_section": "Sections 3.2 & 3.4",
          "title": "The if-elif-else Statement",
          "explanation": "Gaddis details the if-elif-else ladder as a chain of mutually exclusive tests. The conditions are evaluated sequentially from top to bottom. As soon as one condition evaluates to True, its block runs, and Python immediately jumps past the end of the entire structure.",
          "explanation_es": "Gaddis detalla la estructura if-elif-else como una cadena de pruebas mutuamente excluyentes. Las condiciones se evalúan de arriba a abajo. Tan pronto como una resulta True, se ejecuta su bloque y Python salta inmediatamente al final de toda la estructura."
        },
        "breakdown": {
          "analogy": "Picture a sorting chute in a post office. A package rolls down a ramp. If it weighs under 1 lb, it drops into Chute A. If between 1 and 5 lbs, it drops into Chute B. Once it falls into a chute, it cannot drop into any other chutes below it.",
          "analogy_es": "Imagina una rampa de clasificación postal. El paquete rueda por la rampa. Si pesa menos de 1 lb, cae en el Canal A. Si pesa de 1 a 5 lbs, cae en el Canal B. Una vez que cae en un canal, no puede caer en los demás que están más abajo.",
          "steps": [
            "1. Top-Down Evaluation: Python evaluates the 'if' condition first.",
            "2. Mutually Exclusive: An 'elif' is only tested if every condition above it evaluated to False.",
            "3. The Safety Net: The 'else' block has no condition; it catches anything that didn't match above."
          ],
          "steps_es": [
            "1. Evaluación Descendente: Python evalúa primero la condición 'if'.",
            "2. Exclusión Mutua: Un 'elif' solo se prueba si todas las condiciones superiores resultaron False.",
            "3. Red de Seguridad: El bloque 'else' no tiene condición; captura todo lo que no coincidió antes."
          ]
        },
        "deep_dive": {
          "concept": "Jump Instructions & Guard Clauses",
          "detail": "In Python bytecode, an if-elif ladder translates into POP_JUMP_FORWARD_IF_FALSE and JUMP_FORWARD instructions. In professional software architecture, deeply nested if-else statements are considered an anti-pattern. Senior engineers replace deep nesting with 'Guard Clauses' (early returns) or dictionary dispatch tables to keep cyclomatic complexity low.",
          "detail_es": "En el bytecode de Python, una cadena if-elif se compila en instrucciones POP_JUMP_FORWARD_IF_FALSE y JUMP_FORWARD. En la ingeniería de software profesional, anidar muchos if-else se considera una mala práctica. Los ingenieros usan 'Cláusulas de Guarda' (retornos tempranos) o diccionarios de funciones para mantener el código limpio y mantenible."
        }
      }
    ],
    "title_es": "Estructuras de Decisión con if, elif, else",
    "desc_es": "Condiciones booleanas, = vs ==, manejo de mayúsculas/minúsculas, condiciones múltiples (and, or, in), cadenas if-elif-else y el Asistente Inteligente de Pedidos de Café."
  },
  {
    "num": 5,
    "code_module": "Module 3.2",
    "title": "Dictionaries: Data with Labels",
    "icon": "📖",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module3.2_Dictionaries.ipynb",
    "desc": "Prof. Cao introduces Dictionaries right after Lists! Key-value pairs, adding/updating, safe lookups with .get(), looping with .items(), and nesting.",
    "sections": [
      {
        "id": "5-1",
        "num": "5.1",
        "title": "Creating, Accessing & Safe Lookups (.get())",
        "why": "Lists index by number (`items[0]`). But real-world data has labels: name, price, credits. Dictionaries map meaningful keys directly to values.",
        "concept": "`dict = {'key': value}`. Access via `dict['key']`. Safe lookup: `dict.get(key, default)` prevents KeyError. Add/update: `dict['new_key'] = val`. Remove: `del dict['key']` or `dict.pop('key')`. Test existence: `'key' in dict`.",
        "code": "course = {'code': 'CSC121', 'title': 'Python Programming', 'credits': 3}\nprint(f\"{course['code']}: {course['title']}\")\nprereq = course.get('prereq', 'None required')\nprint(f'Prerequisite: {prereq}')",
        "expected_output": "CSC121: Python Programming\nPrerequisite: None required",
        "pitfall": "Directly accessing `course['prereq']` when the key doesn't exist raises a fatal KeyError. Always use `.get()` for optional fields!",
        "rep": {
          "title": "Campus Course Record Rep",
          "prompt": "Create course = {'name': 'Python', 'seats': 24}. Add key 'instructor' = 'Jade Cao'. Store instructor in 'prof'.",
          "starter": "course = {'name': 'Python', 'seats': 24}\n# TODO: add key 'instructor' = 'Jade Cao' to course, then store course['instructor'] in prof\n\nprof = \nprint(prof)",
          "test_var": "prof",
          "expected_val": "Jade Cao",
          "title_es": "Repetición: Registro de Curso Universitario",
          "prompt_es": "Crea course = {'name': 'Python', 'seats': 24}. Agrega la clave 'instructor' = 'Jade Cao'. Guarda en 'prof'."
        },
        "quiz": {
          "question": "What does `{'theme': 'dark'}.get('font_size', 14)` return?",
          "options": [
            "KeyError",
            "None",
            "14",
            "'dark'"
          ],
          "answer": 2,
          "explanation": "Since 'font_size' is not in the dictionary, `.get()` safely returns the provided fallback default of 14!",
          "question_es": "¿Qué retorna `{'theme': 'dark'}.get('font_size', 14)`?",
          "options_es": [
            "KeyError",
            "None",
            "14",
            "'dark'"
          ],
          "explanation_es": "Dado que 'font_size' no está en el diccionario, `.get()` retorna de forma segura el valor de respaldo proporcionado: 14."
        },
        "title_es": "Creación, Acceso y Búsquedas Seguras (.get())",
        "why_es": "Las listas se indexan por número (`items[0]`). Pero los datos reales tienen etiquetas: nombre, precio, créditos. Los diccionarios asocian claves significativas directamente a valores.",
        "concept_es": "`dict = {'clave': valor}`. Acceso con `dict['clave']`. Búsqueda segura: `dict.get(clave, por_defecto)` previene KeyError. Agregar/actualizar: `dict['nueva'] = val`. Eliminar: `del dict['clave']` o `dict.pop('clave')`. Comprobar existencia: `'clave' in dict`.",
        "pitfall_es": "Acceder directamente a `curso['prereq']` cuando la clave no existe genera un error fatal KeyError. ¡Usa siempre `.get()` para campos opcionales!",
        "book_ref": {
          "gaddis_chapter": 9,
          "gaddis_section": "Section 9.1",
          "title": "Dictionaries: Key-Value Pairs and .get()",
          "explanation": "Gaddis introduces Dictionaries as mappings where keys serve as indexes to retrieve associated values. He highlights that accessing a non-existent key with square brackets raises a fatal KeyError, and presents .get(key, default) as the defensive programming standard.",
          "explanation_es": "Gaddis presenta los Diccionarios como estructuras donde las claves sirven de índice para recuperar valores asociados. Destaca que acceder a una clave inexistente con corchetes genera un error fatal KeyError, y enseña .get(clave, por_defecto) como el estándar de programación defensiva."
        },
        "breakdown": {
          "analogy": "Think of a coat check or post office mailbox. You don't say 'give me box #3'—you hand them a ticket with your name on it ('Maya'), and they hand back your specific winter coat. The ticket is the key; the coat is the value.",
          "analogy_es": "Imagina la taquilla de un guardarropa. No pides 'el casillero #3'; entregas un boleto con tu nombre ('Maya') y te entregan tu abrigo específico. El boleto es la clave; el abrigo es el valor.",
          "steps": [
            "1. Key-Value Syntax: dict = {'key': 'value'}. Keys must be immutable (strings, numbers, tuples).",
            "2. Bracket Lookup: student['gpa'] crashes with KeyError if 'gpa' wasn't recorded.",
            "3. Safe Lookup: student.get('gpa', 0.0) safely returns 0.0 without crashing your program."
          ],
          "steps_es": [
            "1. Sintaxis Clave-Valor: dict = {'clave': 'valor'}. Las claves deben ser inmutables (cadenas, números, tuplas).",
            "2. Búsqueda con Corchetes: estudiante['gpa'] falla con KeyError si 'gpa' no fue registrado.",
            "3. Búsqueda Segura: estudiante.get('gpa', 0.0) devuelve 0.0 de forma segura sin detener el programa."
          ]
        },
        "deep_dive": {
          "concept": "Hash Tables & O(1) Lookup Performance",
          "detail": "How can Python find a value among 1,000,000 dictionary keys in a fraction of a microsecond? Hash Tables! When you query dict[key], Python executes hash(key) to compute an integer hash value, which maps directly to an index in memory. This provides O(1) constant-time lookups regardless of dictionary size.",
          "detail_es": "¿Cómo encuentra Python un valor entre 1,000,000 de claves en microsegundos? ¡Tablas Hash! Al consultar dict[clave], Python ejecuta hash(clave) para obtener un valor numérico que apunta directo a la posición en memoria. Esto permite búsquedas en tiempo constante O(1) sin importar el tamaño del diccionario."
        }
      },
      {
        "id": "5-2",
        "num": "5.2",
        "title": "Looping through Dictionaries (.items(), .keys())",
        "why": "To display a summary or calculate totals across a dictionary, you need to iterate through its entries without knowing every key ahead of time.",
        "concept": "`for key, val in dict.items():` gives you both key and value on every iteration. `dict.keys()` gives keys; `dict.values()` gives values.",
        "code": "budget = {'rent': 850, 'groceries': 300, 'gas': 120}\ntotal_spent = 0\nfor category, amount in budget.items():\n    print(f'{category.title()}: ${amount}')\n    total_spent += amount\nprint(f'Total Budget: ${total_spent}')",
        "expected_output": "Rent: $850\nGroceries: $300\nGas: $120\nTotal Budget: $1270",
        "pitfall": "Looping directly with `for item in my_dict:` only loops over the keys, not the key-value pairs. Use `.items()` to unpack both!",
        "rep": {
          "title": "Inventory Total Calculation Rep",
          "prompt": "Given stock = {'apples': 10, 'bananas': 15, 'oranges': 8}, sum all quantities into 'total_fruit'.",
          "starter": "stock = {'apples': 10, 'bananas': 15, 'oranges': 8}\n# TODO: sum all values in stock into total_fruit\ntotal_fruit = \nprint(total_fruit)",
          "test_var": "total_fruit",
          "expected_val": "33",
          "title_es": "Repetición: Cálculo Total de Inventario",
          "prompt_es": "Dado stock = {'apples': 10, 'bananas': 15, 'oranges': 8}, suma todas las cantidades en 'total_fruit'."
        },
        "quiz": {
          "question": "Which dictionary method should you use in a `for` loop to unpack BOTH the key and the value simultaneously?",
          "options": [
            ".keys()",
            ".values()",
            ".items()",
            ".all()"
          ],
          "answer": 2,
          "explanation": "`dict.items()` yields key-value tuples, allowing clean unpacking like `for k, v in dict.items():`.",
          "question_es": "¿Qué método de diccionario debes usar en un bucle `for` para desempaquetar TANTO la clave como el valor simultáneamente?",
          "options_es": [
            ".keys()",
            ".values()",
            ".items()",
            ".all()"
          ],
          "explanation_es": "`dict.items()` produce tuplas de clave y valor, permitiendo un desempaquetado limpio como `for k, v in dict.items():`."
        },
        "title_es": "Recorrer Diccionarios (.items(), .keys())",
        "why_es": "Para mostrar un resumen o calcular totales en un diccionario, necesitas iterar por sus registros sin tener que conocer cada clave de antemano.",
        "concept_es": "`for clave, valor in dict.items():` te entrega ambos elementos en cada ciclo. `dict.keys()` entrega claves; `dict.values()` entrega valores.",
        "pitfall_es": "Hacer un bucle directo con `for item in mi_dict:` solo itera sobre las claves, no los pares clave-valor. ¡Usa `.items()` para desempaquetar ambos!",
        "book_ref": {
          "gaddis_chapter": 9,
          "gaddis_section": "Section 9.1",
          "title": "Iterating Over Dictionaries (.keys, .values, .items)",
          "explanation": "Gaddis demonstrates that a simple for loop over a dictionary only yields its keys. To iterate over both keys and values simultaneously, you must use the .items() method with tuple unpacking.",
          "explanation_es": "Gaddis demuestra que un bucle for simple sobre un diccionario solo recorre sus claves. Para iterar sobre claves y valores simultáneamente, debes usar el método .items() con desempaquetado de tuplas."
        },
        "breakdown": {
          "analogy": "Think of a receipt roll. If you only look at the product names, you can't calculate your budget. Calling .items() hands you both the product name and the price tag side-by-side on each step of the conveyor belt.",
          "analogy_es": "Imagina un ticket de compras. Si solo lees los nombres de productos, no puedes calcular tu gasto. Invocar .items() te entrega el nombre y el precio juntos en cada línea de la factura.",
          "steps": [
            "1. Default Loop: 'for k in d:' only gives keys.",
            "2. Pair Unpacking: 'for key, val in d.items():' unpacks the 2-tuple (key, value) cleanly.",
            "3. Aggregation: Use sum(d.values()) to total numbers across categories in a single line."
          ],
          "steps_es": [
            "1. Bucle por Defecto: 'for k in d:' solo entrega las claves.",
            "2. Desempaquetado de Pares: 'for clave, valor in d.items():' desempaqueta la tupla de 2 elementos limpiamente.",
            "3. Agregación: Usa sum(d.values()) para sumar los números de todas las categorías en una sola línea."
          ]
        },
        "deep_dive": {
          "concept": "Dictionary Views & Insertion Order Preservation",
          "detail": "In modern Python (since 3.7+), dictionaries officially preserve insertion order as a language guarantee. Furthermore, .keys(), .values(), and .items() return dynamic 'view objects'. They do not copy memory; if the underlying dictionary changes, the view updates automatically in real time.",
          "detail_es": "En Python moderno (desde 3.7+), los diccionarios conservan el orden de inserción por estándar. Además, .keys(), .values() e .items() devuelven 'objetos de vista' dinámicos. No duplican memoria; si el diccionario cambia, la vista se actualiza automáticamente en tiempo real."
        }
      }
    ],
    "title_es": "Diccionarios: Datos con Etiquetas",
    "desc_es": "¡La profesora Cao presenta Diccionarios inmediatamente después de Listas! Pares clave-valor, agregar/actualizar, búsquedas seguras con .get(), iteración con .items() y anidación."
  },
  {
    "num": 6,
    "code_module": "Module 4.1 & 4.2",
    "title": "User Input, while Loops, & Workshops",
    "icon": "🔁",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module4.1_While_Loops & Module4.2_workshop.ipynb",
    "desc": "input() casting, % modulo, condition-controlled while loops, sentinel values ('quit'), flags, break/continue, and the Grocery/Road Trip Workshops.",
    "sections": [
      {
        "id": "6-1",
        "num": "6.1",
        "title": "while Loops with Sentinels and Flags",
        "why": "A `for` loop runs a fixed number of times. A `while` loop keeps running until a specific condition or sentinel (e.g. user types 'quit') tells it to stop.",
        "concept": "Condition-controlled pretest loop. Sentinel: a predefined value (e.g. 'quit' or -1) signaling data entry completion. Flag: a boolean (`active = True`) managing complex exit states. Modulo `%`: computes division remainder for even/odd testing (`n % 2 == 0`) and cyclical limits. `break` exits loop immediately; `continue` skips to the next cycle.",
        "code": "inputs = ['latte', 'muffin', 'quit', 'bagel']\ncart = []\nidx = 0\nactive = True\n\nwhile active and idx < len(inputs):\n    item = inputs[idx]\n    idx += 1\n    if item == 'quit':\n        print(\"Sentinel 'quit' reached — closing order loop!\")\n        active = False\n    else:\n        cart.append(item)\n        print(f\"Added '{item}' to cart. Count: {len(cart)}\")\n\nprint(f'Final order: {cart}')",
        "expected_output": "Added 'latte' to cart. Count: 1\nAdded 'muffin' to cart. Count: 2\nSentinel 'quit' reached — closing order loop!\nFinal order: ['latte', 'muffin']",
        "pitfall": "Forgetting to update the loop condition, creating an infinite loop that freezes your CPU.",
        "rep": {
          "title": "Grocery Cart Accumulator Rep",
          "prompt": "Sum prices = [4.50, 12.00, 3.25] using a while loop into 'cart_total' rounded to 2 decimals.",
          "starter": "prices = [4.50, 12.00, 3.25]\ncart_total = 0.0\nidx = 0\n# TODO: write a while loop that adds each price to cart_total and increments idx\n\n\n\ncart_total = round(cart_total, 2)\nprint(cart_total)",
          "test_var": "cart_total",
          "expected_val": "19.75",
          "title_es": "Repetición: Acumulador de Carrito de Compras",
          "prompt_es": "Suma precios = [4.50, 12.00, 3.25] usando un bucle while en 'cart_total' redondeado a 2 decimales."
        },
        "quiz": {
          "question": "What is the purpose of a 'sentinel value' in a while loop?",
          "options": [
            "To encrypt user input",
            "A predetermined input value (like 'quit' or -1) that signals the loop to terminate",
            "A special variable that speeds up math",
            "The starting value of an accumulator"
          ],
          "answer": 1,
          "explanation": "A sentinel is a distinct value entered by a user or encountered in data that signals that data entry is finished and repetition should stop.",
          "question_es": "¿Cuál es el propósito de un 'valor centinela' en un bucle while?",
          "options_es": [
            "Encriptar la entrada del usuario",
            "Un valor de entrada predeterminado (como 'quit' o -1) que indica al bucle que debe terminar",
            "Una variable especial que acelera las matemáticas",
            "El valor inicial de un acumulador"
          ],
          "explanation_es": "Un centinela es un valor distintivo ingresado por el usuario o encontrado en los datos que indica que la captura terminó y la repetición debe parar."
        },
        "title_es": "Bucles while con Centinelas y Banderas",
        "why_es": "Un bucle `for` se ejecuta un número fijo de veces. Un bucle `while` sigue ejecutándose hasta que una condición específica o centinela (ej. usuario escribe 'quit') indica que debe detenerse.",
        "concept_es": "Bucle de prueba previa controlado por condición. Centinela: valor predeterminado (ej. 'quit' o -1) que señala el fin de datos. Bandera: variable booleana (`activa = True`) que controla estados complejos. Operador módulo `%`: calcula el residuo para pruebas de paridad (`n % 2 == 0`) y secuencias cíclicas. `break` sale inmediatamente; `continue` pasa al siguiente ciclo.",
        "pitfall_es": "Olvidar actualizar la condición del bucle, creando un bucle infinito que congela el procesador.",
        "book_ref": {
          "gaddis_chapter": 4,
          "gaddis_section": "Sections 4.2, 4.5, 4.6 & 4.8",
          "title": "The while Loop, Sentinels & User Input Validation",
          "explanation": "Gaddis teaches the while loop as a condition-controlled pretest loop: the condition is tested *before* every iteration. If initially False, the body never executes. Gaddis details sentinel values (special values like 'quit' or -1 that signal end-of-data).",
          "explanation_es": "Gaddis enseña el bucle while como un ciclo de prueba previa controlado por condición: la condición se evalúa *antes* de cada ciclo. Si es False de entrada, nunca se ejecuta. Detalla los valores centinela (valores especiales como 'quit' o -1 que señalan el fin de la captura)."
        },
        "breakdown": {
          "analogy": "Think of a security barrier at an airport gate. As long as passengers remain in line (`while passengers:`), the gate agent scans the next boarding pass. When the line is empty, the gate closes.",
          "analogy_es": "Imagina la puerta de embarque de un aeropuerto. Mientras haya pasajeros en la fila (`while pasajeros:`), el agente escanea el siguiente boleto. Cuando la fila queda vacía, la puerta se cierra.",
          "steps": [
            "1. Pretest Gate: Python tests the condition at the top. If False, the loop terminates immediately.",
            "2. State Modification: Something inside the loop body MUST change the condition, or it runs forever.",
            "3. Break & Continue: 'break' jumps completely out of the loop; 'continue' skips to the next check."
          ],
          "steps_es": [
            "1. Puerta de Prueba Previa: Python comprueba la condición al inicio. Si es False, el bucle termina de inmediato.",
            "2. Modificación de Estado: Algo dentro del bucle DEBE alterar la condición, o caerás en un bucle infinito.",
            "3. Break y Continue: 'break' sale del bucle por completo; 'continue' salta directo a la siguiente comprobación."
          ]
        },
        "deep_dive": {
          "concept": "Pretest Loops vs Do-While & The Walrus Operator",
          "detail": "Python does not have a 'do-while' loop. Why? Pretest while loops guarantee you never process unvalidated data. In modern Python 3.8+, you can combine input prompts directly inside the loop condition using the Walrus Operator (:=), e.g. 'while (entry := input()) != 'quit':'.",
          "detail_es": "Python no tiene bucle 'do-while'. ¿Por qué? Los bucles de prueba previa garantizan que nunca proceses datos no validados. En Python 3.8+, puedes capturar la entrada directamente dentro de la condición usando el Operador Morsa (:=): 'while (entrada := input()) != 'quit':'."
        }
      },
      {
        "id": "6-2",
        "num": "6.2",
        "title": "Problem-Solving Workshop: Integrated Data Structures",
        "why": "Real applications combine tools: a list of dictionaries, updated in a while loop, totaled with an accumulator. This is Prof. Cao's workshop pattern.",
        "concept": "List of dicts: `cart = [{'name': 'Milk', 'price': 3.50}]`. Accumulate totals by looping through the records. Separate data collection from display.",
        "code": "cart = [{'item': 'Apples', 'price': 4.50}, {'item': 'Bread', 'price': 2.75}]\ntotal = 0.0\nfor item in cart:\n    total += item['price']\nprint(f'Items purchased: {len(cart)}, Total: ${total:.2f}')",
        "expected_output": "Items purchased: 2, Total: $7.25",
        "pitfall": "Trying to sum dictionaries directly: `sum(cart)` raises TypeError because Python cannot add dictionaries. Extract the numeric field!",
        "rep": {
          "title": "Road Trip Stops Accumulator Rep",
          "prompt": "Given stops = [{'city': 'Raleigh', 'miles': 120}, {'city': 'Richmond', 'miles': 140}], loop over stops with a for loop and accumulate each stop['miles'] into 'total_miles'.",
          "starter": "stops = [{'city': 'Raleigh', 'miles': 120}, {'city': 'Richmond', 'miles': 140}]\ntotal_miles = 0\n# TODO: write a for loop that adds each stop['miles'] to total_miles\n\n\nprint(total_miles)",
          "test_var": "total_miles",
          "expected_val": "260",
          "title_es": "Repetición: Acumulador de Paradas de Viaje",
          "prompt_es": "Dadas stops = [{'city': 'Raleigh', 'miles': 120}, {'city': 'Richmond', 'miles': 140}], recorre stops con un bucle for y acumula cada stop['miles'] en 'total_miles'."
        },
        "quiz": {
          "question": "If `trip = [{'stop': 'A', 'miles': 50}, {'stop': 'B', 'miles': 70}]`, how do you access the miles of stop B?",
          "options": [
            "trip['miles'][1]",
            "trip[1]['miles']",
            "trip[1][0]",
            "trip.miles[1]"
          ],
          "answer": 1,
          "explanation": "`trip` is a list, so `trip[1]` gets the second dictionary `{'stop': 'B', 'miles': 70}`. Then `['miles']` extracts the value 70!",
          "question_es": "Si `trip = [{'stop': 'A', 'miles': 50}, {'stop': 'B', 'miles': 70}]`, ¿cómo accedes a las millas de la parada B?",
          "options_es": [
            "trip['miles'][1]",
            "trip[1]['miles']",
            "trip[1][0]",
            "trip.miles[1]"
          ],
          "explanation_es": "`trip` es una lista, así que `trip[1]` obtiene el segundo diccionario `{'stop': 'B', 'miles': 70}`. ¡Luego `['miles']` extrae el valor 70!"
        },
        "title_es": "Taller de Resolución de Problemas: Estructuras Integradas",
        "why_es": "Las aplicaciones reales combinan herramientas: una lista de diccionarios, actualizada en un bucle while, totalizada con un acumulador. Este es el patrón de los talleres de la Prof. Cao.",
        "concept_es": "Lista de diccionarios: `carrito = [{'name': 'Milk', 'price': 3.50}]`. Acumula totales recorriendo los registros. Separa la recolección de datos de su visualización.",
        "pitfall_es": "Intentar sumar diccionarios directamente: `sum(carrito)` genera TypeError porque Python no puede sumar diccionarios. ¡Extrae el campo numérico!",
        "book_ref": {
          "gaddis_chapter": 4,
          "gaddis_section": "Sections 4.2, 4.4 & Ch 7 (Section 7.7)",
          "title": "Accumulators, Running Totals & Nested Structures",
          "explanation": "Gaddis details the Accumulator pattern: a variable initialized outside a loop that accumulates values across each iteration. Combining lists with dictionaries forms real-world data records.",
          "explanation_es": "Gaddis detalla el patrón de Acumulador: una variable inicializada fuera del bucle que va sumando valores en cada pasada. Combinar listas con diccionarios forma registros de datos profesionales."
        },
        "breakdown": {
          "analogy": "Think of a grocery store cash register. The register starts at $0.00 (the accumulator). As the cashier scans each item from your shopping cart (list of dicts), the price is added to the subtotal.",
          "analogy_es": "Imagina la caja registradora de un supermercado. La caja empieza en $0.00 (el acumulador). A medida que el cajero escanea cada producto del carrito (lista de diccionarios), el precio se suma al subtotal.",
          "steps": [
            "1. Initialize Outside: Set total = 0.0 *before* the loop starts. Never reset it inside the loop!",
            "2. Extract Fields: Inside the loop, extract record['price'] to access the numeric value.",
            "3. Accumulate: Add with total += record['price']."
          ],
          "steps_es": [
            "1. Inicializar Fuera: Asigna total = 0.0 *antes* de que inicie el bucle. ¡Nunca lo reinicies dentro!",
            "2. Extraer Campos: Dentro del bucle, lee registro['precio'] para obtener el valor numérico.",
            "3. Acumular: Suma con total += registro['precio']."
          ]
        },
        "deep_dive": {
          "concept": "Generator Expressions vs Memory-Heavy Lists",
          "detail": "Instead of building intermediate lists to sum totals, Python provides generator expressions: 'sum(i['price'] for i in cart)'. This streams each value one-by-one into the accumulator without allocating memory for an extra list, making it scalable for millions of records.",
          "detail_es": "En vez de crear listas intermedias para sumar totales, Python ofrece expresiones generadoras: 'sum(i['precio'] for i in carrito)'. Esto envía cada valor uno a uno al acumulador sin gastar memoria en una lista extra, siendo escalable para millones de registros."
        }
      }
    ],
    "title_es": "Entrada de Usuario, Bucles while y Talleres",
    "desc_es": "Conversión de input(), operador módulo %, bucles while controlados por condición, centinelas ('quit'), banderas, break/continue y talleres de compras/viajes."
  },
  {
    "num": 7,
    "code_module": "Module 5.1 & 5.2",
    "title": "Functions: Modular Program Design",
    "icon": "📦",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module5.1_Function1 & Module5.2_Function2.ipynb",
    "desc": "Prof. Cao's function series: Give a job a name, parameters vs arguments, defaults, return vs print, None for optional params, passing lists, and modules.",
    "sections": [
      {
        "id": "7-1",
        "num": "7.1",
        "title": "Defining Functions, Parameters, & Return Values",
        "why": "Copy-pasting code creates bugs. A function gives a job a name, packages logic into a reusable block, and returns calculated results.",
        "concept": "`def function_name(param1, param2=default):`. `return` gives data back to caller. Positional arguments match by position; keyword arguments match by name.",
        "code": "def calculate_discount(price, pct=0.10):\n    discount = price * pct\n    return round(price - discount, 2)\nprint(f'Regular sale: ${calculate_discount(50.0):.2f}')\nprint(f'VIP sale: ${calculate_discount(50.0, 0.25):.2f}')",
        "expected_output": "Regular sale: $45.00\nVIP sale: $37.50",
        "pitfall": "Using `print()` inside a function instead of `return`. `print()` only displays text on screen; `return` gives the value back so your program can use it!",
        "rep": {
          "title": "Café Discount Function Rep",
          "prompt": "Write calc_bill(price, tip_pct=0.15) that returns round(price * (1 + tip_pct), 2). Store calc_bill(40.0) in 'bill'.",
          "starter": "def calc_bill(price, tip_pct=0.15):\n    # TODO: return round(price * (1 + tip_pct), 2)\n    pass\n\nbill = \nprint(bill)",
          "test_var": "bill",
          "expected_val": "46.0",
          "title_es": "Repetición: Función de Descuento de Café",
          "prompt_es": "Escribe calc_bill(price, tip_pct=0.15) que retorne round(price * (1 + tip_pct), 2). Guarda calc_bill(40.0) en 'bill'."
        },
        "quiz": {
          "question": "What is the critical difference between `print()` and `return` inside a function?",
          "options": [
            "They are identical",
            "`print()` displays text on screen for a human, while `return` sends a value back into memory for the program to use in other calculations",
            "`return` can only output text",
            "`print()` is required in every function"
          ],
          "answer": 1,
          "explanation": "`print()` is a display side-effect. `return` passes the computed result back to the caller so it can be assigned to a variable or used in an `if` condition.",
          "question_es": "¿Cuál es la diferencia fundamental entre `print()` y `return` dentro de una función?",
          "options_es": [
            "Son exactamente idénticos",
            "`print()` muestra texto en pantalla para un humano, mientras que `return` envía un valor a la memoria para que el programa lo use en otros cálculos",
            "`return` solo puede devolver texto",
            "`print()` es obligatorio en cada función"
          ],
          "explanation_es": "`print()` es un efecto visual. `return` entrega el resultado calculado a quien llamó a la función para asignarlo a variables o usarlo en condiciones `if`."
        },
        "title_es": "Definición de Funciones, Parámetros y Retorno",
        "why_es": "Copiar y pegar código crea errores. Una función da un nombre a una tarea, empaqueta la lógica en un bloque reutilizable y devuelve resultados calculados.",
        "concept_es": "`def nombre_funcion(param1, param2=defecto):`. `return` devuelve datos a quien llama. Argumentos posicionales coinciden por posición; por clave coinciden por nombre.",
        "pitfall_es": "Usar `print()` dentro de una función en vez de `return`. `print()` solo muestra texto en pantalla; ¡`return` entrega el valor para que el programa pueda utilizarlo!",
        "book_ref": {
          "gaddis_chapter": 5,
          "gaddis_section": "Sections 5.1, 5.2, 5.5 & 5.8",
          "title": "Defining Functions, Parameters, and Returning Values",
          "explanation": "Gaddis breaks down modular design: dividing a program into small, manageable functions (divide-and-conquer). He explains the crucial difference between void functions (which perform an action like print) and value-returning functions (which compute and return data to the caller).",
          "explanation_es": "Gaddis analiza el diseño modular: dividir un programa en funciones pequeñas y manejables (divide y vencerás). Explica la diferencia crucial entre funciones vacías (que solo muestran cosas con print) y funciones que retornan valores a quien las invocó."
        },
        "breakdown": {
          "analogy": "Think of a function like an accountant. If you ask the accountant to calculate your taxes, you don't want them to whisper the number to the wall (`print`). You want them to write the refund check and hand it to you (`return`) so you can deposit it in your bank account.",
          "analogy_es": "Imagina una función como tu contador. Si le pides calcular tus impuestos, no quieres que le hable a la pared (`print`). Quieres que te entregue el cheque de reembolso (`return`) para que puedas depositarlo en tu cuenta.",
          "steps": [
            "1. Parameter: The variable in the def header that accepts input: def calc(price):",
            "2. Argument: The actual value passed when calling the function: calc(50.0)",
            "3. Return Value: 'return val' sends the computed data back so it can be stored in a variable."
          ],
          "steps_es": [
            "1. Parámetro: La variable en la cabecera def que recibe la entrada: def calc(precio):",
            "2. Argumento: El valor real que envías al llamar a la función: calc(50.0)",
            "3. Retorno: 'return val' devuelve el valor calculado para que pueda guardarse en una variable."
          ]
        },
        "deep_dive": {
          "concept": "Stack Frames & Pure Functional Design",
          "detail": "When a function is called, the CPU creates a new 'Stack Frame' in RAM for its local variables. When the function returns, that stack frame is destroyed. Professional software engineering prizes 'Pure Functions': functions that produce results solely based on their inputs without mutating global variables.",
          "detail_es": "Al llamar a una función, la CPU crea un 'Marco de Pila' (Stack Frame) en RAM para sus variables locales. Al retornar, ese marco se destruye. En el software profesional se priorizan las 'Funciones Puras': funciones que producen resultados solo a partir de sus parámetros sin alterar variables globales."
        }
      },
      {
        "id": "7-2",
        "num": "7.2",
        "title": "Optional Parameters (None), Passing Lists, & *args/**kwargs",
        "why": "Functions should handle both complete and partial data without crashing. Using `None` allows optional parameters safely, passing `list[:]` protects caller data from unintended mutation, and `*args`/`**kwargs` allow flexible variable argument counts.",
        "concept": "Optional param: `def build_user(name, title=None):`. List protection: pass slice `my_list[:]` to prevent in-place mutation of caller data. Arbitrary arguments: `*args` packs variable positional arguments into a tuple; `**kwargs` packs variable keyword arguments into a dictionary.",
        "code": "def process_order(customer, *items, discount=0.0, **meta):\n    subtotal = sum(items)\n    total = round(subtotal * (1 - discount), 2)\n    tag = meta.get('tag', 'Standard')\n    return f\"{customer}: ${total:.2f} ({len(items)} items | {tag})\"\n\nprint(process_order('Maya', 15.00, 25.50, discount=0.10, tag='VIP Expedited'))\nprint(process_order('Alex', 12.00, 8.00))",
        "expected_output": "Maya: $36.45 (2 items | VIP Expedited)\nAlex: $20.00 (2 items | Standard)",
        "pitfall": "Modifying a passed list inside a function unintentionally alters the caller's data. Pass `list[:]` if you need to protect the original.",
        "rep": {
          "title": "Character Profile Function Rep",
          "prompt": "Write format_title(name, rank=None). If rank, return f'{name} ({rank})', else return name. Store format_title('Chris', 'Captain') in 'title'.",
          "starter": "def format_title(name, rank=None):\n    # TODO: if rank is given, return f'{name} ({rank})'; otherwise return name\n    pass\n\ntitle = \nprint(title)",
          "test_var": "title",
          "expected_val": "Chris (Captain)",
          "title_es": "Repetición: Función de Perfil de Personaje",
          "prompt_es": "Escribe format_title(name, rank=None). Si rank existe, retorna f'{name} ({rank})', si no retorna name. Guarda format_title('Chris', 'Captain') en 'title'."
        },
        "quiz": {
          "question": "If you want to pass a list `todo` to a function without allowing the function to modify your original list, what should you pass?",
          "options": [
            "`todo`",
            "`todo[:]` (a slice copy)",
            "`str(todo)`",
            "`None`"
          ],
          "answer": 1,
          "explanation": "Passing `todo[:]` creates a slice copy of the list. The function can modify its copy freely without altering the caller's original list in memory.",
          "question_es": "Si deseas pasar una lista `todo` a una función sin permitir que la función modifique tu lista original, ¿qué debes pasar?",
          "options_es": [
            "`todo`",
            "`todo[:]` (una copia por rebanada)",
            "`str(todo)`",
            "`None`"
          ],
          "explanation_es": "Pasar `todo[:]` genera una copia de la lista. La función puede modificar su copia libremente sin alterar la lista original en la memoria."
        },
        "title_es": "Parámetros Opcionales (None), Paso de Listas y *args/**kwargs",
        "why_es": "Las funciones deben manejar datos completos y parciales sin fallar. Usar `None` permite parámetros opcionales seguros, pasar `lista[:]` protege los datos del llamador contra alteraciones y `*args`/`**kwargs` permiten recibir cantidades variables de argumentos.",
        "concept_es": "Parámetro opcional: `def crear_usuario(nombre, apodo=None):`. Protección de listas: pasa `mi_lista[:]` para evitar mutación in-situ. Argumentos arbitrarios: `*args` empaqueta argumentos posicionales en una tupla; `**kwargs` empaqueta argumentos por palabra clave en un diccionario.",
        "pitfall_es": "Modificar una lista recibida dentro de una función altera involuntariamente los datos originales. Pasa `lista[:]` si necesitas protegerla.",
        "book_ref": {
          "gaddis_chapter": 5,
          "gaddis_section": "Sections 5.4, 5.5, 5.8 & Ch 7 (Section 7.7)",
          "title": "Default Arguments and Passing Arguments by Object Reference",
          "explanation": "Gaddis explains default argument values and positional vs keyword matching. He warns students about passing mutable objects (like lists) into functions, showing how functions can accidentally alter the caller's list in memory.",
          "explanation_es": "Gaddis explica los argumentos por defecto y la coincidencia posicional frente a la de palabra clave. Advierte sobre pasar objetos mutables (como listas) a funciones, demostrando cómo una función puede alterar accidentalmente la lista original del llamador."
        },
        "breakdown": {
          "analogy": "If you hand a colleague your original notebook and they write on page 3, your notebook is permanently marked! If you want to protect your original notes, you photocopy the notebook first (`my_list[:]`) and hand them the copy.",
          "analogy_es": "Si le prestas tu cuaderno original a un colega y escribe en la página 3, ¡tu cuaderno queda rayado para siempre! Si quieres proteger tus notas, sácale una fotocopia (`mi_lista[:]`) y dale la copia.",
          "steps": [
            "1. Optional Params: Using default values (e.g. title=None) allows functions to accept flexible arguments.",
            "2. Pass-by-Assignment: Python passes the memory reference of lists into functions.",
            "3. Slice Copy Protection: Pass list_copy = my_list[:] to prevent accidental side-effects."
          ],
          "steps_es": [
            "1. Parámetros Opcionales: Usar valores por defecto (ej. titulo=None) permite llamadas flexibles.",
            "2. Paso por Asignación: Python envía la referencia de memoria de la lista a la función.",
            "3. Protección por Copia: Pasa copia = mi_lista[:] si necesitas evitar alteraciones accidentales."
          ]
        },
        "deep_dive": {
          "concept": "The Mutable Default Trap & *args/**kwargs Unpacking",
          "detail": "Never write 'def append_to(item, target=[])'! In Python, default arguments are evaluated ONCE when the function definition is executed, not each time it is called. That empty list [] is shared across every subsequent invocation of the function! Always use 'target=None'. When using '*args' and '**kwargs', Python packs extra positional arguments into an immutable tuple and extra keywords into a dictionary.",
          "detail_es": "¡Nunca escribas 'def agregar(item, lista=[])'! En Python, los argumentos por defecto se evalúan UNA SOLA VEZ al compilar la función, no en cada llamada. ¡Esa lista [] se compartirá entre todas las llamadas futuras! La regla profesional es usar 'lista=None'. Con '*args' y '**kwargs', Python empaqueta los argumentos posicionales extra en una tupla inmutable y los de clave en un diccionario."
        }
      }
    ],
    "title_es": "Funciones: Diseño Modular de Programas",
    "desc_es": "La serie de funciones de la Prof. Cao: dar un nombre a una tarea, parámetros frente a argumentos, valores por defecto, return vs print, None para parámetros opcionales y paso de listas."
  },
  {
    "num": 8,
    "code_module": "Module 6.1",
    "title": "Classes, Part 1: Building Objects (Data + Behavior)",
    "icon": "🏗️",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module6.1_Class1.ipynb / Tony Gaddis (6th Ed.) Ch 10",
    "desc": "Object-Oriented Programming fundamentals: blueprints vs. instances, attributes as state, methods as behavior, __init__, self, independent object state, and business rule protection.",
    "title_es": "Clases, Parte 1: Creación de Objetos (Datos + Comportamiento)",
    "desc_es": "Fundamentos de Programación Orientada a Objetos: planos vs. instancias, atributos como estado, métodos como comportamiento, __init__, self, estado independiente y protección de reglas de negocio.",
    "sections": [
      {
        "id": "8-1",
        "num": "8.1",
        "title": "Functions to Classes: Blueprint vs. Instance",
        "why": "A function organizes a single job, and a dictionary organizes loose values. But as programs grow, scattering player data across variables and passing dictionaries into standalone functions creates fragile spaghetti code. A class binds related data (attributes) and related behaviors (methods) together into a single cohesive blueprint.",
        "concept": "`class Dog:` defines the blueprint. `def __init__(self, name, age):` runs automatically when an instance is born to initialize attributes. `self` refers to this specific instance in RAM. `self.name = name` copies the incoming argument to the object's memory slot. Access attributes with `obj.attr` and invoke methods with `obj.method()`.",
        "code": "class Dog:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def sit(self):\n        return f\"{self.name} is now sitting.\"\n\nmy_dog = Dog(\"Milo\", 3)\nprint(f\"{my_dog.name} is {my_dog.age} years old.\")\nprint(my_dog.sit())",
        "expected_output": "Milo is 3 years old.\nMilo is now sitting.",
        "pitfall": "Forgetting `self` as the first parameter in methods! When you call `my_dog.sit()`, Python automatically passes the instance as the first argument. If `def sit():` has no `self`, Python throws `TypeError: sit() takes 0 positional arguments but 1 was given`!",
        "rep": {
          "title": "Movie Class Rep",
          "prompt": "Create class Movie with __init__(self, title, genre, rating) and method describe() that returns f'{self.title} ({self.genre}) - {self.rating}/10'. Instantiate fav = Movie('Inception', 'Sci-Fi', 9). Store fav.describe() in 'summary'.",
          "starter": "class Movie:\n    def __init__(self, title, genre, rating):\n        # TODO: assign self.title, self.genre, and self.rating\n        pass\n\n    def describe(self):\n        # TODO: return f-string: '{title} ({genre}) - {rating}/10'\n        pass\n\nfav = Movie(\"Inception\", \"Sci-Fi\", 9)\nsummary = \nprint(summary)",
          "test_var": "summary",
          "expected_val": "Inception (Sci-Fi) - 9/10",
          "title_es": "Repetición: Clase Movie",
          "prompt_es": "Crea la clase Movie con __init__(self, title, genre, rating) y el método describe() que devuelva f'{self.title} ({self.genre}) - {self.rating}/10'. Instancia fav = Movie('Inception', 'Sci-Fi', 9). Guarda fav.describe() en 'summary'."
        },
        "quiz": {
          "question": "In the assignment `self.name = name`, what is the difference between the left and right sides?",
          "options": [
            "Both refer to the parameter passed into __init__",
            "The right side is the incoming argument value; the left side stores it as a permanent attribute on this specific object in RAM",
            "The left side is a global variable; the right side is local",
            "They are identical and one can be omitted without consequence"
          ],
          "answer": 1,
          "explanation": "On the right, `name` is the temporary parameter containing the incoming value. On the left, `self.name` attaches that value as an attribute directly to the active instance in RAM.",
          "question_es": "En la asignación `self.name = name`, ¿cuál es la diferencia entre el lado izquierdo y el derecho?",
          "options_es": [
            "Ambos se refieren al parámetro recibido en __init__",
            "El lado derecho es el valor del argumento entrante; el lado izquierdo lo guarda como atributo permanente en este objeto específico en RAM",
            "El lado izquierdo es una variable global; el lado derecho es local",
            "Son idénticos y uno puede omitirse sin consecuencias"
          ],
          "explanation_es": "A la derecha, `name` es el parámetro temporal con el valor entrante. A la izquierda, `self.name` almacena ese dato como un atributo permanente en la instancia activa dentro de la memoria RAM."
        },
        "title_es": "De Funciones a Clases: Plano vs. Instancia",
        "why_es": "Una función organiza una sola tarea y un diccionario agrupa valores sueltos. Pero al crecer tu programa, dispersar datos en variables y pasarlos a funciones crea código frágil. Una clase une datos (atributos) y comportamientos (métodos) en un solo plano coherente.",
        "concept_es": "`class Dog:` define el plano. `def __init__(self, name, age):` se ejecuta al crear la instancia para inicializar atributos. `self` refiere a este objeto específico en RAM. `self.name = name` copia el argumento recibido al espacio de memoria del objeto. Accede a atributos con `obj.attr` y métodos con `obj.metodo()`.",
        "pitfall_es": "¡Olvidar `self` como primer parámetro en los métodos! Al llamar `my_dog.sit()`, Python pasa automáticamente la instancia como primer argumento. Si `def sit():` no tiene `self`, Python lanza `TypeError: sit() takes 0 positional arguments but 1 was given`.",
        "book_ref": {
          "gaddis_chapter": 10,
          "gaddis_section": "Sections 10.1 & 10.2",
          "title": "Procedural vs Object-Oriented Programming & Classes",
          "explanation": "Gaddis contrasts procedural programming (focused on creating procedures/functions that operate on separate data) with object-oriented programming (centered on creating objects containing both data and procedures). He details how __init__ acts as the constructor and explains that self binds methods to the active object in memory.",
          "explanation_es": "Gaddis contrasta la programación procedimental (centrada en crear funciones que operan sobre datos aislados) con la programación orientada a objetos (enfocada en crear objetos que contienen tanto datos como procedimientos). Detalla cómo __init__ actúa como inicializador y explica que self vincula los métodos al objeto activo en memoria."
        },
        "breakdown": {
          "analogy": "Think of an architect's blueprint for a house vs. an actual house built from brick and mortar. You cannot sleep inside a blueprint; the blueprint defines the dimensions and rooms. An instance is the actual house constructed from that blueprint where real people live and turn on lights.",
          "analogy_es": "Imagina los planos de una casa frente a la casa física construida con ladrillos. No puedes dormir dentro de un plano; el plano solo define las medidas y habitaciones. Una instancia es la casa real construida con ese plano, donde vive gente y se encienden luces reales.",
          "steps": [
            "1. Blueprint Definition: `class Dog:` registers the template in Python's namespace.",
            "2. Memory Allocation: `my_dog = Dog('Milo', 3)` allocates a new unique memory block in RAM.",
            "3. Setup (__init__): Python automatically invokes `__init__`, binding `self` to the new memory block, setting `self.name = 'Milo'` and `self.age = 3`.",
            "4. Method Execution: Calling `my_dog.sit()` translates internally to `Dog.sit(my_dog)`, with Python passing `my_dog` as `self`."
          ],
          "steps_es": [
            "1. Definición del Plano: `class Dog:` registra la plantilla en el espacio de nombres de Python.",
            "2. Asignación en RAM: `my_dog = Dog('Milo', 3)` reserva un bloque de memoria único en la RAM.",
            "3. Inicialización (__init__): Python ejecuta automáticamente `__init__`, vinculando `self` al nuevo bloque y guardando `self.name = 'Milo'` y `self.age = 3`.",
            "4. Ejecución del Método: `my_dog.sit()` se traduce internamente a `Dog.sit(my_dog)`, pasando automáticamente `my_dog` como `self`."
          ]
        },
        "deep_dive": {
          "concept": "The Under-the-Hood Mechanics of `self`",
          "detail": "Why does Python require `self` explicitly in method signatures? When you write `my_dog.sit()`, Python's bytecode engine actually translates that syntactic sugar into `Dog.sit(my_dog)`! Python passes the instance reference as the first positional argument under the hood. Guido van Rossum made `self` explicit to follow the Zen of Python: 'Explicit is better than implicit.'",
          "detail_es": "¿Por qué Python requiere `self` explícitamente en la firma del método? Cuando escribes `my_dog.sit()`, el motor de Python traduce internamente esa llamada a `Dog.sit(my_dog)`. Python pasa la referencia de la instancia como primer argumento posicional. Guido van Rossum diseñó `self` explícito siguiendo el Zen de Python: 'Explícito es mejor que implícito'."
        }
      },
      {
        "id": "8-2",
        "num": "8.2",
        "title": "Multiple Instances & Independent State",
        "why": "A single blueprint stamps out dozens of unique objects. Two phones made by the same manufacturer share the exact same hardware design, but changing the wallpaper or contact list on Phone A never touches Phone B. In Python, every instance possesses its own isolated memory address in RAM with independent attribute values.",
        "concept": "`student1 = Student('Avery', 'IT')` and `student2 = Student('Morgan', 'Cybersecurity')` live at completely separate memory addresses. Modifying `student1.credits = 12` updates only `student1`'s memory slot. Methods can accept additional arguments: `def add_credits(self, amount): self.credits += amount`.",
        "code": "class Student:\n    def __init__(self, name, major):\n        self.name = name\n        self.major = major\n        self.credits = 0\n\n    def add_credits(self, amount):\n        self.credits += amount\n\navery = Student(\"Avery\", \"IT\")\nmorgan = Student(\"Morgan\", \"Cybersecurity\")\n\navery.add_credits(12)\n\nprint(f\"{avery.name}: {avery.credits} credits\")\nprint(f\"{morgan.name}: {morgan.credits} credits\")",
        "expected_output": "Avery: 12 credits\nMorgan: 0 credits",
        "pitfall": "Assuming variables created inside a method without `self.` become object attributes! Writing `credits = credits + amount` creates a temporary local variable that vanishes the instant the method finishes. You must always use `self.credits += amount`.",
        "rep": {
          "title": "Player Health Independence Rep",
          "prompt": "Create class Player with __init__(self, name, health=100) and take_damage(self, amount) that subtracts amount from self.health. Create p1 = Player('Nova') and p2 = Player('Orion'). Call p1.take_damage(25). Store f'{p1.name}:{p1.health}|{p2.name}:{p2.health}' in 'status'.",
          "starter": "class Player:\n    def __init__(self, name, health=100):\n        # TODO: store name and health as instance attributes\n        pass\n\n    def take_damage(self, amount):\n        # TODO: subtract amount from self.health\n        pass\n\np1 = Player(\"Nova\")\np2 = Player(\"Orion\")\np1.take_damage(25)\nstatus = \nprint(status)",
          "test_var": "status",
          "expected_val": "Nova:75|Orion:100",
          "title_es": "Repetición: Independencia de Estado en Jugadores",
          "prompt_es": "Crea la clase Player con __init__(self, name, health=100) y take_damage(self, amount) que reste amount de self.health. Crea p1 = Player('Nova') y p2 = Player('Orion'). Llama p1.take_damage(25). Guarda f'{p1.name}:{p1.health}|{p2.name}:{p2.health}' en 'status'."
        },
        "quiz": {
          "question": "If `s1 = Student('A', 'CS')` and `s2 = Student('B', 'Math')` are created from the same class, what happens in RAM when you run `s1.credits = 15`?",
          "options": [
            "Both s1 and s2 receive 15 credits because they share the class blueprint",
            "Only s1's credits attribute in RAM is updated to 15; s2 remains untouched at 0",
            "Python throws an AttributeError because instances cannot have different attribute values",
            "s2 is automatically deleted to conserve memory"
          ],
          "answer": 1,
          "explanation": "Each instance has its own separate memory address in RAM. Modifying an attribute on `s1` mutates only `s1`'s private attribute store; `s2`'s memory slot is completely unaffected.",
          "question_es": "Si se crean `s1 = Student('A', 'CS')` y `s2 = Student('B', 'Math')` desde la misma clase, ¿qué ocurre en RAM al ejecutar `s1.credits = 15`?",
          "options_es": [
            "Tanto s1 como s2 reciben 15 créditos porque comparten el plano de la clase",
            "Solo el atributo credits de s1 en RAM se actualiza a 15; s2 permanece intacto en 0",
            "Python lanza un AttributeError porque las instancias no pueden tener valores diferentes",
            "s2 se elimina automáticamente para ahorrar memoria"
          ],
          "explanation_es": "Cada instancia reside en una dirección de memoria RAM independiente. Modificar un atributo en `s1` solo altera su propio espacio; la memoria de `s2` permanece totalmente aislada."
        },
        "title_es": "Múltiples Instancias y Estado Independiente",
        "why_es": "Un solo plano estampa docenas de objetos únicos. Dos teléfonos del mismo modelo comparten hardware, pero cambiar el fondo en el teléfono A nunca altera el teléfono B. En Python, cada instancia posee su propia dirección de memoria en RAM con valores de atributos independientes.",
        "concept_es": "`student1 = Student('Avery', 'IT')` y `student2 = Student('Morgan', 'Cybersecurity')` viven en direcciones de memoria aisladas. Modificar `student1.credits = 12` solo afecta a `student1`. Los métodos pueden recibir argumentos adicionales: `def add_credits(self, amount): self.credits += amount`.",
        "pitfall_es": "¡Creer que las variables creadas dentro de un método sin `self.` se convierten en atributos del objeto! Escribir `credits = credits + amount` crea una variable local temporal que desaparece al terminar el método. Siempre debes usar `self.credits += amount`.",
        "book_ref": {
          "gaddis_chapter": 10,
          "gaddis_section": "Section 10.3",
          "title": "Working with Instances",
          "explanation": "Gaddis demonstrates that multiple instances created from the same class each maintain an independent copy of the object's instance attributes in memory. He walks through memory diagrams illustrating how distinct references point to completely separate heap blocks.",
          "explanation_es": "Gaddis demuestra que múltiples instancias creadas a partir de la misma clase conservan copias independientes de los atributos en memoria. Muestra diagramas de memoria que ilustran cómo diferentes referencias apuntan a bloques separados en la memoria dinámica."
        },
        "breakdown": {
          "analogy": "Think of two smart thermostats in different rooms of the same house. Both were manufactured from the same factory model. Setting the Living Room thermostat to 72°F does not turn the Bedroom thermostat to 72°F; each device reads its own sensor and maintains its own temperature state.",
          "analogy_es": "Imagina dos termostatos inteligentes en habitaciones diferentes. Ambos salieron de la misma fábrica con el mismo modelo. Ajustar el termostato de la sala a 22°C no cambia el del dormitorio; cada dispositivo lee su propio sensor y mantiene su propio estado de temperatura.",
          "steps": [
            "1. Instance 1 born: `avery = Student('Avery', 'IT')` -> RAM Address `0x10A` with `{name: 'Avery', credits: 0}`.",
            "2. Instance 2 born: `morgan = Student('Morgan', 'Cybersecurity')` -> RAM Address `0x20B` with `{name: 'Morgan', credits: 0}`.",
            "3. Mutation: `avery.add_credits(12)` routes to `0x10A`, incrementing its credits to 12.",
            "4. Independence Verified: Inspecting `morgan.credits` at `0x20B` confirms it remains 0."
          ],
          "steps_es": [
            "1. Nace Instancia 1: `avery = Student('Avery', 'IT')` -> Dirección RAM `0x10A` con `{name: 'Avery', credits: 0}`.",
            "2. Nace Instancia 2: `morgan = Student('Morgan', 'Cybersecurity')` -> Dirección RAM `0x20B` con `{name: 'Morgan', credits: 0}`.",
            "3. Modificación: `avery.add_credits(12)` opera sobre `0x10A`, aumentando sus créditos a 12.",
            "4. Independencia Confirmada: Consultar `morgan.credits` en `0x20B` confirma que permanece en 0."
          ]
        },
        "deep_dive": {
          "concept": "Heap Memory Allocation & `id()` Inspection",
          "detail": "How does CPython distinguish instances? Run `print(hex(id(avery)))` and `print(hex(id(morgan)))`. You will see distinct hexadecimal memory addresses allocated on the operating system's heap! Each object's pointer table directs attribute lookups to its own distinct memory block, guaranteeing zero state collision between instances.",
          "detail_es": "¿Cómo distingue CPython las instancias? Si ejecutas `print(hex(id(avery)))` y `print(hex(id(morgan)))`, verás direcciones de memoria hexadecimales distintas en el heap del sistema operativo. La tabla de punteros de cada objeto dirige las búsquedas de atributos a su propio bloque de memoria, garantizando cero colisiones de estado entre instancias."
        }
      },
      {
        "id": "8-3",
        "num": "8.3",
        "title": "Guarding Business Rules with Methods",
        "why": "Allowing external code to modify attributes directly (`account.balance = -9999` or `book.current_page = 500` in a 200-page book) corrupts application state. Methods act as protective gatekeepers that enforce validation, calculate boundaries, and protect business integrity before any attribute changes.",
        "concept": "Methods encapsulate business rules using conditional checks and boundary functions: `if amount > 0: self.balance += amount`. Using `min()` and `max()` clamps values safely: `self.current_page = min(self.pages, self.current_page + amount)` guarantees reading never exceeds the book. Always distinguish `print()` (one-time display) from `return` (passes values for reuse).",
        "code": "class Book:\n    def __init__(self, title, author, pages):\n        self.title = title\n        self.author = author\n        self.pages = pages\n        self.current_page = 0\n\n    def read_pages(self, amount):\n        # Enforce boundary: never read past total pages\n        self.current_page = min(self.pages, self.current_page + amount)\n\n    def progress(self):\n        return round((self.current_page / self.pages) * 100, 1)\n\nbook = Book(\"Python Adventures\", \"Prof. Cao\", 200)\nbook.read_pages(50)\nprint(f\"Progress: {book.progress()}%\")\n\n# Attempt reading 500 pages (rule caps it at 200)\nbook.read_pages(500)\nprint(f\"Current page: {book.current_page}/{book.pages}\")",
        "expected_output": "Progress: 25.0%\nCurrent page: 200/200",
        "pitfall": "Forgetting parentheses when calling a method: `if book.progress == 100:` always evaluates to False because `book.progress` is a `<bound method>` function object, not the numerical percentage! You must write `book.progress()`.",
        "rep": {
          "title": "Bank Account Validation Rep",
          "prompt": "Create class BankAccount with __init__(self, owner, balance=0). Add deposit(amount) that only adds if amount > 0, and withdraw(amount) that only subtracts if 0 < amount <= self.balance. Create acct = BankAccount('Jordan', 100). deposit(50), withdraw(30), withdraw(500). Store acct.balance in 'final_bal'.",
          "starter": "class BankAccount:\n    def __init__(self, owner, balance=0):\n        # TODO: store owner and balance as instance attributes\n        pass\n\n    def deposit(self, amount):\n        # TODO: only add amount to self.balance if amount > 0\n        pass\n\n    def withdraw(self, amount):\n        # TODO: only subtract if 0 < amount <= self.balance\n        pass\n\nacct = BankAccount(\"Jordan\", 100)\nacct.deposit(50)\nacct.withdraw(30)\nacct.withdraw(500)  # Should be rejected!\nfinal_bal = \nprint(final_bal)",
          "test_var": "final_bal",
          "expected_val": 120,
          "title_es": "Repetición: Validación en Cuenta Bancaria",
          "prompt_es": "Crea la clase BankAccount con __init__(self, owner, balance=0). Agrega deposit(amount) que solo sume si amount > 0, y withdraw(amount) que solo reste si 0 < amount <= self.balance. Crea acct = BankAccount('Jordan', 100). deposit(50), withdraw(30), withdraw(500). Guarda acct.balance en 'final_bal'."
        },
        "quiz": {
          "question": "Why is `student.describe` different from `student.describe()` in Python?",
          "options": [
            "They are completely identical and interchangeable",
            "`student.describe` references the method function object in memory, while `student.describe()` actually executes the method and returns its result",
            "`student.describe` is faster because it bypasses execution",
            "Parentheses are only required if the method takes arguments other than self"
          ],
          "answer": 1,
          "explanation": "Without parentheses, Python evaluates the attribute reference, yielding the bound method object (`<bound method Student.describe of ...>`). With parentheses `()`, Python calls the method and evaluates its return expression.",
          "question_es": "¿Por qué `student.describe` es diferente de `student.describe()` en Python?",
          "options_es": [
            "Son completamente idénticos e intercambiables",
            "`student.describe` hace referencia al objeto método en memoria, mientras que `student.describe()` ejecuta el método y devuelve su resultado",
            "`student.describe` es más rápido porque omite la ejecución",
            "Los paréntesis solo son obligatorios si el método recibe argumentos adicionales a self"
          ],
          "explanation_es": "Sin paréntesis, Python solo evalúa la referencia al método (`<bound method Student.describe of ...>`). Con los paréntesis `()`, Python invoca el código del método y devuelve el valor resultante."
        },
        "title_es": "Protección de Reglas de Negocio con Métodos",
        "why_es": "Permitir que código externo altere atributos directamente (`account.balance = -9999` o `book.current_page = 500` en un libro de 200 páginas) corrompe el estado. Los métodos actúan como guardianes que aplican validaciones, límites y reglas de negocio antes de modificar el estado.",
        "concept_es": "Los métodos encapsulan reglas mediante condicionales y funciones límite: `if amount > 0: self.balance += amount`. Usar `min()` y `max()` acota valores con seguridad: `self.current_page = min(self.pages, self.current_page + amount)` asegura no sobrepasar las páginas del libro. Diferencia `print()` (muestra una vez) de `return` (devuelve el dato para reutilizarlo).",
        "pitfall_es": "¡Olvidar los paréntesis al invocar un método: `if book.progress == 100:` siempre resulta Falso porque `book.progress` es un objeto `<bound method>`, no el número porcentual! Debes escribir `book.progress()`.",
        "book_ref": {
          "gaddis_chapter": 10,
          "gaddis_section": "Sections 10.2 & 10.4",
          "title": "Encapsulation, Data Hiding & Mutator Methods",
          "explanation": "Gaddis introduces mutator methods (setters) and accessor methods (getters). He emphasizes that classes protect data integrity by requiring all state modifications to pass through methods containing boundary verification logic, preventing invalid data from contaminating objects.",
          "explanation_es": "Gaddis presenta los métodos mutadores (setters) y de acceso (getters). Enfatiza que las clases protegen la integridad de los datos exigiendo que toda modificación pase por métodos con lógica de verificación, impidiendo que datos inválidos corrompan los objetos."
        },
        "breakdown": {
          "analogy": "Think of a vending machine with a coin slot. You cannot reach inside the machine to manually alter the soda inventory count. You must deposit money through the designated slot, which mechanically verifies that the coin is genuine and dispenses the drink according to strict physical rules.",
          "analogy_es": "Imagina una máquina expendedora con ranura para monedas. No puedes meter la mano para cambiar el contador de refrescos. Debes insertar monedas por la ranura, la cual valida que la moneda sea auténtica y despacha el producto según reglas mecánicas estrictas.",
          "steps": [
            "1. Direct Mutation (Dangerous): `acct.balance = -500` bypasses validation and corrupts accounting.",
            "2. Guarded Mutation (Safe): `acct.deposit(-500)` checks `if amount > 0:`. Since -500 is not > 0, the mutation is rejected.",
            "3. Boundary Clamping: `min(self.pages, self.current_page + amount)` mathematically guarantees the state cannot exceed the 200-page ceiling.",
            "4. Reusable Reporting: `return round(...)` delivers an exportable numerical result rather than just printing to console."
          ],
          "steps_es": [
            "1. Modificación Directa (Peligrosa): `acct.balance = -500` elude la validación y corrompe los registros contables.",
            "2. Modificación Protegida (Segura): `acct.deposit(-500)` evalúa `if amount > 0:`. Al ser negativo, la operación se rechaza.",
            "3. Acotamiento de Límites: `min(self.pages, self.current_page + amount)` garantiza matemáticamente no superar el techo de 200 páginas.",
            "4. Retorno Reutilizable: `return round(...)` devuelve un valor numérico reusable en lugar de solo imprimirlo en la terminal."
          ]
        },
        "deep_dive": {
          "concept": "Clamping Math: Why `min()` sets Ceilings and `max()` sets Floors",
          "detail": "Beginners frequently invert `min()` and `max()`. To set an UPPER ceiling of 100, use `min(100, val)` (if val is 120, min chooses 100). To set a LOWER floor of 0, use `max(0, val)` (if val is -15, max chooses 0). Combining both `max(0, min(100, val))` clamps any number within an airtight range without needing complex nested `if-elif-else` chains!",
          "detail_es": "Muchos principiantes confunden `min()` y `max()`. Para establecer un TECHO MÁXIMO de 100, usa `min(100, val)` (si val es 120, min elige 100). Para establecer un PISO MÍNIMO de 0, usa `max(0, val)` (si val es -15, max elige 0). Combinar `max(0, min(100, val))` acota cualquier valor en un rango estricto sin requerir complejos bloques `if-elif-else`."
        }
      },
      {
        "id": "8-4",
        "num": "8.4",
        "title": "In-Class Lab: The Pet Profile (State & Bounds)",
        "why": "Real-world applications model dynamic entities whose internal energy, score, or status fluctuates based on actions. In Prof. Cao's in-class practice lab, you engineer a Pet class with double-boundary clamping (0 to 100) and state query methods (`is_tired()`).",
        "concept": "Managing bounded state: `self.energy = max(0, self.energy - (minutes * 2))` for play, and `self.energy = min(100, self.energy + amount)` for rest. Boolean query methods return descriptive conditions: `def is_tired(self): return self.energy < 30`. Multiple pets verify that Luna's energy level is completely separate from Milo's.",
        "code": "class Pet:\n    def __init__(self, name, animal_type, age):\n        self.name = name\n        self.animal_type = animal_type\n        self.age = age\n        self.energy = 100\n\n    def describe(self):\n        return f\"{self.name} is a {self.age}-year-old {self.animal_type}.\"\n\n    def play(self, minutes):\n        # Energy drops, but never below 0\n        self.energy = max(0, self.energy - (minutes * 2))\n\n    def rest(self, amount):\n        # Energy recovers, but never above 100\n        self.energy = min(100, self.energy + amount)\n\n    def is_tired(self):\n        return self.energy < 30\n\nmilo = Pet(\"Milo\", \"Dog\", 3)\nmilo.play(40)  # 100 - 80 = 20\nprint(f\"{milo.name} energy: {milo.energy}\")\nprint(f\"Is {milo.name} tired? {milo.is_tired()}\")\n\nmilo.rest(50)  # 20 + 50 = 70\nprint(f\"{milo.name} recovered energy: {milo.energy}\")",
        "expected_output": "Milo energy: 20\nIs Milo tired? True\nMilo recovered energy: 70",
        "pitfall": "Using `min` when you should use `max` for lower bounds: `self.energy = min(0, self.energy - cost)` would make energy 0 or negative! To clamp a floor at 0, always use `max(0, ...)`. To clamp a ceiling at 100, always use `min(100, ...)`.",
        "rep": {
          "title": "Pet Energy State Rep",
          "prompt": "Create class Pet with __init__(self, name, age) setting self.energy = 100. Add play(mins) reducing energy by mins*2 (clamped floor 0 with max(0, ...)), and rest(amt) adding amt (clamped ceiling 100 with min(100, ...)). Create luna = Pet('Luna', 2). luna.play(30), luna.rest(10), luna.play(50). Store luna.energy in 'final_energy'.",
          "starter": "class Pet:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n        self.energy = 100\n\n    def play(self, mins):\n        # TODO: reduce self.energy by mins*2, floor at 0 using max(0, ...)\n        pass\n\n    def rest(self, amt):\n        # TODO: increase self.energy by amt, cap at 100 using min(100, ...)\n        pass\n\nluna = Pet(\"Luna\", 2)\nluna.play(30)  # 100 - 60 = 40\nluna.rest(10)  # 40 + 10 = 50\nluna.play(50)  # 50 - 100 -> clamped to 0!\nfinal_energy = \nprint(final_energy)",
          "test_var": "final_energy",
          "expected_val": 0,
          "title_es": "Repetición: Estado de Energía de Mascota",
          "prompt_es": "Crea la clase Pet con __init__(self, name, age) iniciando self.energy = 100. Agrega play(mins) reduciendo energía en mins*2 (piso 0 con max(0, ...)) y rest(amt) sumando amt (techo 100 con min(100, ...)). Crea luna = Pet('Luna', 2). luna.play(30), luna.rest(10), luna.play(50). Guarda luna.energy en 'final_energy'."
        },
        "quiz": {
          "question": "In the `Pet` class, why is `self.energy = min(100, self.energy + amount)` preferred over `self.energy += amount`?",
          "options": [
            "It automatically prevents the pet's energy from unrealistically exceeding the 100 maximum ceiling",
            "`min()` makes Python execute faster in RAM",
            "`+=` is forbidden on object attributes in Python",
            "It automatically casts the amount to a floating point number"
          ],
          "answer": 0,
          "explanation": "If a pet rests for 200 units, `min(100, self.energy + 200)` mathematically evaluates to 100, guarding the object's upper boundary without requiring an extra `if` condition.",
          "question_es": "En la clase `Pet`, ¿por qué se prefiere `self.energy = min(100, self.energy + amount)` sobre `self.energy += amount`?",
          "options_es": [
            "Evita automáticamente que la energía de la mascota supere el límite máximo de 100 de forma irreal",
            "`min()` hace que Python se ejecute más rápido en RAM",
            "`+=` está prohibido sobre atributos de objetos en Python",
            "Convierte automáticamente el monto a un número de punto flotante"
          ],
          "explanation_es": "Si una mascota descansa por 200 unidades, `min(100, self.energy + 200)` evalúa matemáticamente a 100, protegiendo el límite superior del objeto sin requerir un condicional `if` adicional."
        },
        "title_es": "Laboratorio Práctico: Perfil de Mascota (Estado y Límites)",
        "why_es": "Las aplicaciones reales modelan entidades cuya energía o estado fluctúa según acciones. En el laboratorio práctico de la Prof. Cao, diseñas una clase Pet con límites dobles (0 a 100) y métodos de consulta de estado (`is_tired()`).",
        "concept_es": "Gestión de estado acotado: `self.energy = max(0, self.energy - (minutes * 2))` al jugar, y `self.energy = min(100, self.energy + amount)` al descansar. Métodos booleanos consultan condiciones: `def is_tired(self): return self.energy < 30`. Múltiples mascotas confirman que la energía de Luna es independiente de la de Milo.",
        "pitfall_es": "¡Usar `min` cuando debes usar `max` para pisos mínimos: `self.energy = min(0, self.energy - cost)` haría que la energía fuera 0 o negativa! Para fijar un piso en 0, usa siempre `max(0, ...)`. Para un techo en 100, usa `min(100, ...)`.",
        "book_ref": {
          "gaddis_chapter": 10,
          "gaddis_section": "Section 10.3",
          "title": "Passing Objects as Arguments and Instance Management",
          "explanation": "Gaddis demonstrates practical object state management: passing instances to functions, managing multiple interacting objects, and maintaining consistent internal state across sequences of method calls.",
          "explanation_es": "Gaddis demuestra la gestión práctica del estado de objetos: pasar instancias a funciones, coordinar múltiples objetos que interactúan y conservar un estado interno consistente a lo largo de secuencias de llamadas a métodos."
        },
        "breakdown": {
          "analogy": "Think of a smartphone battery meter. When you play heavy 3D games, battery drains rapidly, but it cannot drop below 0%. When you plug it into a supercharger, it recharges, but it stops cleanly at 100%. The phone's battery management system (BMS) enforces these exact physical bounds.",
          "analogy_es": "Imagina la batería de un teléfono móvil. Al jugar videojuegos exigentes, la batería se agota rápidamente, pero nunca cae por debajo de 0%. Al conectarlo a un cargador rápido, recupera carga pero se detiene exactamente al 100%. El sistema de gestión de batería aplica exactamente estos límites físicos.",
          "steps": [
            "1. Birth with Full Battery: `Pet('Milo', 'Dog', 3)` initializes with `energy = 100`.",
            "2. Energy Depletion: `milo.play(40)` drains 80 energy, leaving 20. `max(0, 20)` keeps it positive.",
            "3. State Query: `milo.is_tired()` checks `20 < 30`, returning `True`.",
            "4. Recovery: `milo.rest(50)` recovers 50 energy (20 + 50 = 70). `min(100, 70)` keeps it safely under the 100 ceiling."
          ],
          "steps_es": [
            "1. Nacimiento con Batería Llena: `Pet('Milo', 'Dog', 3)` inicia con `energy = 100`.",
            "2. Gasto de Energía: `milo.play(40)` gasta 80 de energía, dejando 20. `max(0, 20)` la mantiene positiva.",
            "3. Consulta de Estado: `milo.is_tired()` evalúa `20 < 30`, retornando `True`.",
            "4. Recuperación: `milo.rest(50)` recupera 50 de energía (20 + 50 = 70). `min(100, 70)` la mantiene dentro del tope de 100."
          ]
        },
        "deep_dive": {
          "concept": "State Machines & Query Predicate Methods in OOP",
          "detail": "Methods like `is_tired()` that return a boolean (`True`/`False`) based on internal state are known in computer science as 'predicate methods'. They decouple external decision-making from internal variable representations. If you later change the energy threshold or formula, external code calling `if pet.is_tired():` continues working without breaking!",
          "detail_es": "Los métodos como `is_tired()` que devuelven un booleano (`True`/`False`) según el estado interno se conocen en ciencias de la computación como 'métodos predicados'. Desacoplan las decisiones externas de la estructura interna de variables. Si después cambias el umbral de energía, el código externo que llama `if pet.is_tired():` sigue funcionando sin romperse."
        }
      }
    ]
  },
  {
    "num": 9,
    "code_module": "Module 6.2",
    "title": "Classes, Part 2: Connecting Classes (Inheritance & Composition)",
    "icon": "🧬",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module6.2_Class2.ipynb / Tony Gaddis (6th Ed.) Ch 11",
    "desc": "Subclasses, super(), method overriding, polymorphism, and the critical design distinction between 'IS A' (Inheritance) and 'HAS A' (Composition).",
    "sections": [
      {
        "id": "9-1",
        "num": "9.1",
        "title": "Inheritance, Subclasses & super() (“IS A” Hierarchy)",
        "why": "Copy-pasting class code creates bugs and duplicate maintenance. Inheritance lets a child class reuse parent logic while specializing new attributes and behaviors.",
        "concept": "Syntax: `class Child(Parent):`. A child class inherits all parent attributes and methods. `super().__init__(...)` delegates shared setup to the parent on the same instance. Method overriding occurs when a child defines a method with the same name as the parent, providing a specialized implementation (polymorphism).",
        "code": "class Vehicle:\n    def __init__(self, make, model):\n        self.make = make\n        self.model = model\n    def describe(self):\n        return f'{self.make} {self.model}'\n\nclass ElectricVehicle(Vehicle):\n    def __init__(self, make, model, battery_size):\n        super().__init__(make, model)\n        self.battery_size = battery_size\n    def describe(self):\n        return f'{super().describe()} ({self.battery_size} kWh)'\n\nev = ElectricVehicle('Nissan', 'Leaf', 40)\nprint(ev.describe())",
        "expected_output": "Nissan Leaf (40 kWh)",
        "pitfall": "Forgetting that `super()` does NOT create a separate parent object in memory! It configures the EXACT SAME child instance in RAM.",
        "rep": {
          "title": "Child Class & super() Rep",
          "prompt": "Create Vehicle(make, model) with __init__. Create ElectricVehicle(Vehicle) with __init__(self, make, model, battery) that calls super().__init__(make, model) and sets self.battery = battery, plus method battery_info() returning f'{self.make}: {self.battery}kWh'. Instantiate ev = ElectricVehicle('Tesla', 'Model 3', 75). Store ev.battery_info() in 'ev_info'.",
          "starter": "class Vehicle:\n    def __init__(self, make, model):\n        self.make = make\n        self.model = model\n\nclass ElectricVehicle(Vehicle):\n    def __init__(self, make, model, battery):\n        # TODO: call super().__init__(make, model) and store self.battery\n        pass\n\n    def battery_info(self):\n        # TODO: return f'{self.make}: {self.battery}kWh'\n        pass\n\nev = ElectricVehicle('Tesla', 'Model 3', 75)\nev_info = \nprint(ev_info)",
          "test_var": "ev_info",
          "expected_val": "Tesla: 75kWh",
          "title_es": "Repetición: Clase Hija y super()",
          "prompt_es": "Crea Vehicle(make, model) con __init__. Crea ElectricVehicle(Vehicle) con __init__(self, make, model, battery) que llame a super().__init__(make, model) y asigne self.battery = battery, más el método battery_info() devolviendo f'{self.make}: {self.battery}kWh'. Instancia ev = ElectricVehicle('Tesla', 'Model 3', 75). Guarda ev.battery_info() en 'ev_info'."
        },
        "quiz": {
          "question": "What happens in RAM when a child class calls `super().__init__(...)`?",
          "options": [
            "Python creates a second hidden parent object in a different memory slot",
            "The parent's __init__ runs directly on the current child instance, attaching parent attributes to the same object",
            "The child instance is replaced by a parent instance",
            "Python deletes the child's attributes to make room for parent attributes"
          ],
          "answer": 1,
          "explanation": "`super()` does not create a new object. It executes the parent's constructor on the existing child instance (`self`), binding the parent attributes to that same memory address.",
          "question_es": "¿Qué ocurre en RAM cuando una clase hija ejecuta `super().__init__(...)`?",
          "options_es": [
            "Python crea un segundo objeto padre oculto en una ranura de memoria distinta",
            "El __init__ del padre se ejecuta directamente sobre la instancia hija actual, vinculando los atributos al mismo objeto",
            "La instancia hija es reemplazada por una instancia padre",
            "Python elimina los atributos de la hija para hacer espacio a los del padre"
          ],
          "explanation_es": "`super()` no crea un nuevo objeto. Ejecuta el constructor del padre sobre la instancia hija existente (`self`), enlazando los atributos del padre a esa misma dirección de memoria."
        },
        "title_es": "Herencia, Subclases y super() (Jerarquía 'ES UN')",
        "why_es": "Copiar y pegar código entre clases genera errores y mantenimiento duplicado. La herencia permite que una clase hija reutilice la lógica del padre mientras especializa nuevos atributos y comportamientos.",
        "concept_es": "Sintaxis: `class Child(Parent):`. Una clase hija hereda todos los atributos y métodos del padre. `super().__init__(...)` delega la configuración compartida en la misma instancia. La anulación de métodos ocurre cuando la hija define un método con el mismo nombre que el padre (polimorfismo).",
        "pitfall_es": "¡Olvidar que `super()` NO crea un objeto padre independiente en memoria! Configura EXACTAMENTE LA MISMA instancia hija en RAM.",
        "book_ref": {
          "gaddis_chapter": 11,
          "gaddis_section": "Sections 11.1 & 11.2",
          "title": "Introduction to Inheritance & Polymorphism",
          "explanation": "Gaddis introduces inheritance as an 'is a' relationship where specialized subclasses inherit general attributes and methods from a superclass. He covers super().__init__(), method overriding, and polymorphism, where different child classes respond to the same method call with specialized behaviors.",
          "explanation_es": "Gaddis presenta la herencia como una relación 'es un' donde las subclases especializadas heredan atributos y métodos generales de una superclase. Explica super().__init__(), la anulación de métodos y el polimorfismo, donde diferentes clases hijas responden a la misma llamada de método con comportamientos especializados."
        },
        "breakdown": {
          "analogy": "Think of a Commercial Driver License (CDL). A CDL IS A Driver License: you still have a name, license number, and standard driving rights (inherited from the base license), but you add specialized endorsements like air brakes or hazardous materials.",
          "analogy_es": "Imagina una Licencia de Conducir Comercial (CDL). Una CDL ES UNA Licencia de Conducir: conservas tu nombre, número de licencia y derechos estándar (heredados de la base), pero agregas autorizaciones especializadas como frenos de aire o transporte peligroso.",
          "steps": [
            "1. Class Declaration: class ElectricVehicle(Vehicle): establishes that ElectricVehicle is a subtype of Vehicle.",
            "2. Constructor Delegation: super().__init__(make, model) hands the common setup to Vehicle's __init__.",
            "3. Specialization: self.battery_size = battery_size binds unique electric attributes to the same heap object.",
            "4. Method Lookup (MRO): When calling ev.describe(), Python searches ElectricVehicle first; if overridden, child executes; if not, parent executes."
          ],
          "steps_es": [
            "1. Declaración: class ElectricVehicle(Vehicle): establece que ElectricVehicle es un subtipo de Vehicle.",
            "2. Delegación en Constructor: super().__init__(make, model) entrega la inicialización común al __init__ de Vehicle.",
            "3. Especialización: self.battery_size = battery_size añade los atributos exclusivos al mismo objeto en el heap.",
            "4. Búsqueda de Métodos (MRO): Al llamar ev.describe(), Python busca en ElectricVehicle primero; si está anulado, ejecuta el de la hija; si no, el del padre."
          ]
        },
        "deep_dive": {
          "concept": "Method Resolution Order (MRO) & Single Heap Allocation",
          "detail": "In CPython, an instance of a subclass is a single PyObject struct in RAM. When you inspect an object with type(ev).__mro__, Python returns the exact hierarchy chain (ElectricVehicle -> Vehicle -> object). When ev.describe() is invoked, CPython searches the type dictionaries along this MRO list from left to right, providing zero-overhead polymorphic dispatch.",
          "detail_es": "En CPython, una instancia de subclase es una única estructura PyObject en RAM. Al inspeccionar con type(ev).__mro__, Python devuelve la cadena jerárquica exacta (ElectricVehicle -> Vehicle -> object). Al llamar a ev.describe(), CPython busca en los diccionarios de tipos a lo largo de este orden MRO de izquierda a derecha, proporcionando despacho polimórfico sin sobrecarga."
        }
      },
      {
        "id": "9-2",
        "num": "9.2",
        "title": "Composition & Objects Working Together (“HAS A” Relationship)",
        "why": "Not every relationship is inheritance. A Car is not a Battery, and a Library is not a Book. Forcing inheritance where it doesn't fit creates brittle, illogical hierarchies. Composition models real systems by having objects contain and manage other objects.",
        "concept": "Composition represents a 'HAS A' relationship. Instead of inheriting, a class creates or holds references to instances of other classes as attributes or inside lists/dictionaries (e.g. `self.battery = Battery(77)` or `self.items.append(book)`).",
        "code": "class Battery:\n    def __init__(self, capacity):\n        self.capacity = capacity\n    def describe(self):\n        return f'{self.capacity} kWh battery'\n\nclass ElectricCar:\n    def __init__(self, make, model, capacity):\n        self.make = make\n        self.model = model\n        self.battery = Battery(capacity)\n\ncar = ElectricCar('Hyundai', 'Ioniq 5', 77)\nprint(f'{car.make} with {car.battery.describe()}')",
        "expected_output": "Hyundai with 77 kWh battery",
        "pitfall": "Confusing 'IS A' with 'HAS A'! Always ask: 'Is A a specialized kind of B?' If no, use Composition, not Inheritance. Battery IS NOT a Car; Car HAS A Battery.",
        "rep": {
          "title": "Object Composition Rep",
          "prompt": "Create Book(title). Create Library(name) with self.items = []. Add add_item(item) method that appends item to self.items. Create lib = Library('Campus'). Add Book('Python') and Book('Data'). Store len(lib.items) in 'item_count'.",
          "starter": "class Book:\n    def __init__(self, title):\n        self.title = title\n\nclass Library:\n    def __init__(self, name):\n        self.name = name\n        self.items = []\n\n    def add_item(self, item):\n        # TODO: append item to self.items\n        pass\n\nlib = Library('Campus')\nlib.add_item(Book('Python'))\nlib.add_item(Book('Data'))\nitem_count = \nprint(item_count)",
          "test_var": "item_count",
          "expected_val": 2,
          "title_es": "Repetición: Composición de Objetos",
          "prompt_es": "Crea Book(title). Crea Library(name) con self.items = []. Agrega el método add_item(item) que agregue item a self.items. Crea lib = Library('Campus'). Agrega Book('Python') y Book('Data'). Guarda len(lib.items) en 'item_count'."
        },
        "quiz": {
          "question": "Which of the following is the best example of Composition ('HAS A') rather than Inheritance ('IS A')?",
          "options": [
            "Dog and Animal",
            "ElectricVehicle and Vehicle",
            "Smartphone and Battery",
            "Manager and Employee"
          ],
          "answer": 2,
          "explanation": "A Smartphone is not a Battery—a Smartphone HAS a Battery! The others are true 'IS A' specialization relationships suited for inheritance.",
          "question_es": "¿Cuál de los siguientes es el mejor ejemplo de Composición ('TIENE UN') en lugar de Herencia ('ES UN')?",
          "options_es": [
            "Perro y Animal",
            "VehículoEléctrico y Vehículo",
            "Smartphone y Batería",
            "Gerente y Empleado"
          ],
          "explanation_es": "Un Smartphone no es una Batería; ¡un Smartphone TIENE una Batería! Los demás son verdaderas relaciones 'ES UN' adecuadas para la herencia."
        },
        "title_es": "Composición y Objetos Colaborativos (Relación 'TIENE UN')",
        "why_es": "No todas las relaciones son de herencia. Un Auto no es una Batería, ni una Biblioteca es un Libro. Forzar herencia donde no corresponde crea jerarquías frágiles y confusas. La composición modela sistemas haciendo que los objetos contengan y administren otros objetos.",
        "concept_es": "La composición representa una relación 'TIENE UN'. En lugar de heredar, una clase crea o almacena referencias a instancias de otras clases como atributos o en listas/diccionarios (ej. `self.battery = Battery(77)` o `self.items.append(book)`).",
        "pitfall_es": "¡Confundir 'ES UN' con 'TIENE UN'! Pregúntate siempre: '¿A es una versión especializada de B?' Si no, usa Composición, no Herencia. Una Batería NO ES un Auto; un Auto TIENE una Batería.",
        "book_ref": {
          "gaddis_chapter": 10,
          "gaddis_section": "Section 10.4 & Ch 11 (Section 11.1)",
          "title": "Object Aggregation & Composition",
          "explanation": "Gaddis details how real-world software architectures compose complex objects out of simpler building blocks (aggregation/composition). Instead of inheritance, an object holds a reference to another object as an instance attribute.",
          "explanation_es": "Gaddis detalla cómo el software del mundo real compone objetos complejos a partir de bloques más simples (agregación/composición). En lugar de herencia, un objeto mantiene una referencia a otro objeto como atributo de instancia."
        },
        "breakdown": {
          "analogy": "Building a custom PC. A computer IS NOT a power supply; a computer HAS A power supply, a graphics card, and RAM modules plugged into a motherboard. You can upgrade the power supply without altering the CPU.",
          "analogy_es": "Armar una PC personalizada. Una computadora NO ES una fuente de poder; una computadora TIENE UNA fuente de poder, placa de video y memoria RAM conectadas a la placa madre. Puedes cambiar la fuente sin alterar el procesador.",
          "steps": [
            "1. Standalone Component: Battery is defined independently with its own attributes and methods.",
            "2. Owner Instantiation: When ElectricCar is created, it calls self.battery = Battery(capacity) inside __init__.",
            "3. Pointer Linkage: The ElectricCar instance holds a memory address pointing to the independent Battery object in RAM.",
            "4. Delegation: Calling car.battery.describe() navigates through the reference to trigger Battery's method."
          ],
          "steps_es": [
            "1. Componente Independiente: Battery se define por separado con sus propios atributos y métodos.",
            "2. Instanciación en Propietario: Al crearse ElectricCar, ejecuta self.battery = Battery(capacity) dentro de __init__.",
            "3. Enlace por Puntero: La instancia de ElectricCar almacena una dirección de memoria que apunta al objeto Battery en RAM.",
            "4. Delegación: Al llamar car.battery.describe(), navega por la referencia para ejecutar el método de Battery."
          ]
        },
        "deep_dive": {
          "concept": "Reference Graph & Memory Pointer Dereferencing",
          "detail": "When Car contains a Battery, CPython stores a pointer to the Battery's PyObject address within the Car's __dict__. Invoking car.battery.describe() causes the Python virtual machine to perform two pointer lookups in RAM: first dereferencing 'battery' from car, then looking up 'describe' in the Battery class dictionary.",
          "detail_es": "Cuando Car contiene Battery, CPython almacena un puntero a la dirección PyObject de Battery en el __dict__ de Car. Invocar car.battery.describe() hace que la máquina virtual realice dos búsquedas de punteros en RAM: primero desreferencia 'battery' desde car, luego busca 'describe' en el diccionario de la clase Battery."
        }
      }
    ],
    "title_es": "Clases, Parte 2: Conexión de Clases (Herencia y Composición)",
    "desc_es": "Subclases, super(), anulación de métodos, polimorfismo y la distinción de diseño entre 'ES UN' (Herencia) y 'TIENE UN' (Composición)."
  },
  {
    "num": 10,
    "code_module": "Module 7.1 & 7.2",
    "title": "Files, Robust Programs & JSON Persistence",
    "icon": "📁",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module7.1 & 7.2 / Tony Gaddis (6th Ed.) Ch 6",
    "desc": "Moving beyond temporary RAM: file I/O ('r', 'w', 'a'), with open(), robust exception recovery (try-except-else-finally, FileNotFoundError, ValueError), structured data persistence with json.dump/load, and modular refactoring.",
    "sections": [
      {
        "id": "10-1",
        "num": "10.1",
        "title": "File I/O and The with Statement",
        "why": "Variables disappear when programs terminate. Files preserve data on disk permanently. The `with` statement guarantees files close cleanly even if crashes occur.",
        "concept": "Modes: 'r' (read), 'w' (overwrite), 'a' (append). Context manager: `with open('data.txt', 'r') as f:`. Clean newlines with `.rstrip('\\n')`.",
        "code": "with open('today_notes.txt', 'w') as f:\n    f.write('Python Programming\\n')\n    f.write('Central Carolina Community College\\n')\n\nwith open('today_notes.txt', 'r') as f:\n    for line in f:\n        print(f'Disk record: {line.rstrip()}')",
        "expected_output": "Disk record: Python Programming\nDisk record: Central Carolina Community College",
        "pitfall": "Opening an existing file in 'w' mode by mistake. Mode 'w' instantly truncates (erases) the file! Use 'a' to append.",
        "rep": {
          "title": "File I/O Line Reader Rep",
          "prompt": "Write 'data_record\\n' to 'record.txt' (done for you). Now open 'record.txt' in read mode ('r') with a `with open(...)` block, read the line, strip the trailing newline with .rstrip(), and store the result in 'clean_record'.",
          "starter": "with open('record.txt', 'w') as out_file:\n    out_file.write('data_record\\n')\n\n# TODO: open 'record.txt' in 'r' mode with a with-block, read the line, and strip '\\n' into clean_record\nwith open('record.txt', 'r') as f:\n    clean_record = \nprint(clean_record)",
          "test_var": "clean_record",
          "expected_val": "data_record",
          "title_es": "Repetición: Lector de Línea de Archivo",
          "prompt_es": "Ya se escribió 'data_record\\n' en 'record.txt'. Abre 'record.txt' en modo lectura ('r') con `with open(...)`, lee la línea, elimina el salto de línea con .rstrip() y guarda el resultado en 'clean_record'."
        },
        "quiz": {
          "question": "Which file mode adds new content to the end of a file without erasing its existing data?",
          "options": [
            "'w'",
            "'r'",
            "'a'",
            "'x'"
          ],
          "answer": 2,
          "explanation": "Mode 'a' (Append) preserves existing file contents and writes all new records to the end of the file.",
          "question_es": "¿Qué modo de archivo añade nuevo contenido al final de un archivo sin borrar sus datos existentes?",
          "options_es": [
            "'w'",
            "'r'",
            "'a'",
            "'x'"
          ],
          "explanation_es": "El modo 'a' (Append) conserva los contenidos existentes del archivo y escribe todos los nuevos registros al final del mismo."
        },
        "title_es": "Entrada/Salida de Archivos y la Sentencia with",
        "why_es": "Las variables desaparecen cuando el programa termina. Los archivos conservan los datos en el disco de forma permanente. La sentencia `with` garantiza que los archivos se cierren limpiamente.",
        "concept_es": "Modos: 'r' (lectura), 'w' (sobrescribir), 'a' (anexar). Administrador de contexto: `with open('datos.txt', 'r') as f:`. Limpia saltos de línea con `.rstrip('\\n')`.",
        "pitfall_es": "Abrir un archivo existente en modo 'w' por error. ¡El modo 'w' borra instantáneamente todo el contenido previo! Usa 'a' para agregar al final.",
        "book_ref": {
          "gaddis_chapter": 6,
          "gaddis_section": "Sections 6.1, 6.2 & 6.3",
          "title": "Introduction to File Input and Output",
          "explanation": "Gaddis teaches disk persistence: writing ('w'), appending ('a'), and reading ('r'). He explains buffer flushing, file pointers, and why leaving files open leads to data corruption.",
          "explanation_es": "Gaddis enseña la persistencia en disco: escritura ('w'), anexado ('a') y lectura ('r'). Explica los búferes de memoria, punteros de archivo y por qué dejar archivos abiertos provoca corrupción de datos."
        },
        "breakdown": {
          "analogy": "RAM is a whiteboard; when power turns off, everything is erased. Hard drives and SSDs are filing cabinets with folders. Opening a file takes a folder out of the cabinet; the 'with' statement guarantees the folder is returned and locked even if the building loses power.",
          "analogy_es": "La memoria RAM es una pizarra: al apagar el equipo, se borra todo. Los discos duros son archivadores de metal. Abrir un archivo es sacar una carpeta; la sentencia 'with' garantiza que la carpeta se guarde y cierre bajo llave incluso si se corta la luz.",
          "steps": [
            "1. File Modes: 'w' wipes existing data; 'a' appends to the end; 'r' reads only.",
            "2. Strip Newlines: Text lines read from disk include '\\n' at the end; clean them with .rstrip('\\n').",
            "3. Context Manager: Always use 'with open(...) as f:' so Python closes the file automatically."
          ],
          "steps_es": [
            "1. Modos de Archivo: 'w' borra todo lo previo; 'a' escribe al final; 'r' es solo lectura.",
            "2. Limpiar Saltos: Las líneas leídas del disco traen '\\n' al final; límpialas con .rstrip('\\n').",
            "3. Administrador de Contexto: Usa siempre 'with open(...) as f:' para que Python cierre el archivo en automático."
          ]
        },
        "deep_dive": {
          "concept": "OS File Descriptors & Buffer Flushing",
          "detail": "When you call f.write(), data is not immediately written to physical disk platters—it sits in an operating system write buffer. If a program crashes before the buffer flushes, data is lost! The 'with' statement implements the Context Management protocol (__enter__ and __exit__), ensuring f.flush() and f.close() execute under all circumstances.",
          "detail_es": "Cuando ejecutas f.write(), los datos no van directo al disco físico: se quedan en un búfer del sistema operativo. Si el programa falla antes de vaciar el búfer, ¡los datos se pierden! La sentencia 'with' implementa los métodos __enter__ y __exit__, garantizando que f.flush() y f.close() se ejecuten pase lo que pase."
        }
      },
      {
        "id": "10-2",
        "num": "10.2",
        "title": "Robust Programs, Exception Handling & JSON Persistence (Module 7.2)",
        "why": "Real-world programs crash when files go missing or users input invalid data. Defensive programming catches exceptions (FileNotFoundError, ValueError), uses 'else' blocks for post-success operations, and serializes structured records permanently with json.dump/load.",
        "concept": "`try-except-else-finally`: `try` code that may fail; `except FileNotFoundError` handles missing disk files; `else` runs only on success; `finally` runs cleanup. Structured persistence: `json.dump(data, file)` writes dicts/lists to disk; `json.load(file)` reconstructs Python objects.",
        "code": "import json\nprofile = {'player': 'Alex', 'level': 5, 'completed': ['7.1', '7.2']}\nwith open('profile.json', 'w') as f:\n    json.dump(profile, f)\nwith open('profile.json', 'r') as f:\n    loaded = json.load(f)\nprint(f'Loaded: {loaded[\"player\"]} at level {loaded[\"level\"]}')",
        "expected_output": "Loaded: Alex at level 5",
        "pitfall": "Catching bare `except:` without specifying the error type, which silently hides syntax typos or NameErrors.",
        "rep": {
          "title": "Safe Integer Converter Rep",
          "prompt": "Try int('invalid'). On ValueError, set status='recovered'.",
          "starter": "try:\n    val = int('invalid')\nexcept ValueError:\n    # TODO: assign status = 'recovered'\n    status = \nprint(status)",
          "test_var": "status",
          "expected_val": "recovered",
          "title_es": "Repetición: Convertidor Seguro de Enteros",
          "prompt_es": "Intenta int('invalido'). Al ocurrir ValueError, asigna status='recovered'."
        },
        "quiz": {
          "question": "Which block in a try-except structure executes regardless of whether an exception occurred or not?",
          "options": [
            "else",
            "except",
            "finally",
            "catch"
          ],
          "answer": 2,
          "explanation": "`finally` always executes at the end, making it ideal for cleanup tasks like closing database connections or release file locks.",
          "question_es": "¿Qué bloque en una estructura try-except se ejecuta sin importar si ocurrió una excepción o no?",
          "options_es": [
            "else",
            "except",
            "finally",
            "catch"
          ],
          "explanation_es": "`finally` siempre se ejecuta al final, haciéndolo ideal para tareas de limpieza como cerrar conexiones a bases de datos o liberar archivos."
        },
        "title_es": "Programas Robustos, Excepciones y Persistencia JSON (Módulo 7.2)",
        "why_es": "En el mundo real, los programas se caen si faltan archivos o si los usuarios ingresan datos incorrectos. La programación defensiva captura excepciones (FileNotFoundError, ValueError), usa el bloque else tras operaciones exitosas y serializa datos estructurados con json.dump/load.",
        "concept_es": "`try-except-else-finally`: `try` ejecuta código riesgoso; `except FileNotFoundError` captura archivos faltantes; `else` corre solo si no hubo error; `finally` corre siempre. Persistencia JSON: `json.dump(datos, archivo)` guarda diccionarios/listas en disco; `json.load(archivo)` reconstruye los objetos Python.",
        "pitfall_es": "Capturar con un `except:` general sin especificar el tipo de error, lo cual oculta errores tipográficos de sintaxis o NameErrors.",
        "book_ref": {
          "gaddis_chapter": 6,
          "gaddis_section": "Sections 6.4, 6.5 & Ch 9 (Section 9.3)",
          "title": "Exception Handling: try, except, else, finally",
          "explanation": "Gaddis teaches defensive programming through structured exception handling. Unhandled exceptions trigger traceback crashes. A try-except block intercepts the crash, allowing the program to display friendly feedback or recover gracefully.",
          "explanation_es": "Gaddis enseña programación defensiva mediante el manejo de excepciones. Las excepciones no controladas provocan la caída del programa. Un bloque try-except intercepta el error, permitiendo informar al usuario o recuperarse limpiamente."
        },
        "breakdown": {
          "analogy": "Think of a trapeze acrobat. The 'try' block is the high-wire act. The 'except' block is the safety net below. If the acrobat slips, the safety net catches them so the circus performance doesn't end in tragedy.",
          "analogy_es": "Imagina un acróbata en el trapecio. El bloque 'try' es la maniobra en el aire. El bloque 'except' es la red de seguridad abajo. Si el acróbata resbala, la red lo atrapa para que el espectáculo continúe sin tragedias.",
          "steps": [
            "1. try: Put code that might fail (converting user input, reading files) inside the try block.",
            "2. except SpecificError: Intercept specific errors (like ValueError, FileNotFoundError).",
            "3. finally: Executes no matter what—perfect for closing database connections or cleaning up resources."
          ],
          "steps_es": [
            "1. try: Coloca dentro el código que podría fallar (convertir entrada de usuario, abrir archivos).",
            "2. except ErrorEspecifico: Captura errores puntuales (como ValueError, FileNotFoundError).",
            "3. finally: Se ejecuta siempre, haya o no error; ideal para cerrar conexiones a bases de datos."
          ]
        },
        "deep_dive": {
          "concept": "EAFP vs LBYL in Python Architecture",
          "detail": "Python embraces the EAFP philosophy ('Easier to Ask for Forgiveness than Permission') over LBYL ('Look Before You Leap'). Instead of writing complex if-checks before every operation, Pythonic architecture attempts the operation inside a try block and handles exceptions if they arise. This avoids race conditions in multi-threaded code.",
          "detail_es": "Python adopta la filosofía EAFP ('Es Más Fácil Pedir Perdón Que Permiso') en lugar de LBYL ('Mira Antes De Saltar'). En vez de llenar el código con comprobaciones if previas, la arquitectura pythónica intenta la acción dentro de un try y captura las excepciones si ocurren, evitando condiciones de carrera."
        }
      }
    ],
    "title_es": "Módulo 7.1 y 7.2: Archivos, Programas Robustos y Persistencia JSON",
    "desc_es": "Más allá de la memoria RAM: lectura y escritura de archivos, administrador with, captura robusta de errores (FileNotFoundError, ValueError), persistencia estructurada con JSON y refactorización modular."
  },
  {
    "num": 11,
    "code_module": "Module 8.1",
    "title": "Testing Your Code (assert, pytest, & Behavior)",
    "icon": "🧪",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module8.1_Testing.ipynb / Python Crash Course Ch 11",
    "desc": "Moving from 'It ran once' to 'I have evidence it works': expected vs actual results, boundary edge cases, automated checks with assert, test discovery with pytest, testing classes, and refactoring guardrails.",
    "title_es": "Módulo 8.1: Pruebas de Código (assert, pytest y Comportamiento)",
    "desc_es": "De 'Se ejecutó una vez' a 'Tengo evidencia de que funciona': resultados esperados vs reales, casos límite, aserciones con assert, descubrimiento con pytest, pruebas de clases y protección de refactorización.",
    "sections": [
      {
        "id": "11-1",
        "num": "11.1",
        "title": "The Testing Mindset: Expected vs. Actual, Boundary Cases & assert",
        "why": "Running code once in a notebook and seeing it not crash does not prove it works for every valid input. Testing replaces wishful thinking with verifiable evidence, catching subtle boundary bugs before users do.",
        "concept": "Expected result (what should happen per specification) vs. Actual result (what code computes). Boundary / Edge cases test limits, transitions, and empty states (e.g. score 70 vs 69). The `assert` statement (`assert actual == expected`) silently passes if True, but raises an immediate `AssertionError` with diagnostic evidence if False. 'Code is a claim. A test is evidence.'",
        "code": "def is_passing(score):\n    return score >= 70\n\n# Normal cases\nassert is_passing(85) == True\nassert is_passing(40) == False\n\n# Critical boundary edge cases (70 pass vs 69 fail)\nassert is_passing(70) == True\nassert is_passing(69) == False\nprint('All boundary assertions passed!')",
        "expected_output": "All boundary assertions passed!",
        "pitfall": "Writing assertions with parentheses like `assert(x == 5, 'error')`. In Python, `assert` is a statement, not a function! Passing a 2-tuple `(False, 'msg')` evaluates to truthy in boolean context, causing the test to NEVER fail even when broken!",
        "rep": {
          "title": "Username Normalizer Assertion Rep",
          "prompt": "Write clean_user(name) returning name.strip().lower(). Assert clean_user('  Maya  ') == 'maya'. Store clean_user('  ALEX  ') in 'result'.",
          "starter": "def clean_user(name):\n    # TODO: return name.strip().lower()\n    pass\n\nassert clean_user('  Maya  ') == 'maya'\nresult = \nprint(result)",
          "test_var": "result",
          "expected_val": "alex",
          "title_es": "Repetición: Aserción de Normalizador de Usuario",
          "prompt_es": "Escribe clean_user(name) devolviendo name.strip().lower(). Asegura con assert clean_user('  Maya  ') == 'maya'. Guarda clean_user('  ALEX  ') en 'result'."
        },
        "quiz": {
          "question": "What happens in Python when an `assert` statement evaluates to True vs False?",
          "options": [
            "True prints a green checkmark on screen; False deletes the script",
            "True executes silently and continues; False raises an immediate AssertionError with traceback evidence",
            "assert only executes when running inside a pytest command line runner",
            "True returns 1; False restarts the Python interpreter from line 1"
          ],
          "answer": 1,
          "explanation": "Passing assertions are quiet by design. Failing assertions raise an immediate AssertionError, halting execution so the discrepancy cannot corrupt downstream data.",
          "question_es": "¿Qué ocurre en Python cuando una sentencia `assert` evalúa como True frente a False?",
          "options_es": [
            "True imprime una marca verde; False borra el archivo",
            "True se ejecuta silenciosamente y continúa; False lanza de inmediato un AssertionError con evidencia en el traceback",
            "assert solo se ejecuta cuando se usa la línea de comandos de pytest",
            "True devuelve 1; False reinicia el intérprete de Python"
          ],
          "explanation_es": "Las aserciones que pasan son silenciosas por diseño. Las fallidas lanzan un AssertionError inmediato, impidiendo que el error contamine datos posteriores."
        },
        "title_es": "La Mentalidad de Pruebas: Esperado vs. Real, Casos Límite y assert",
        "why_es": "Ejecutar código una vez en un cuaderno sin que falle no demuestra que funcione para todas las entradas válidas. Las pruebas sustituyen las suposiciones con evidencia verificable, atrapando errores antes de que los vean los usuarios.",
        "concept_es": "Resultado esperado (lo que debe pasar) vs. Resultado real (lo que el código calcula). Los casos límite prueban umbrales y transiciones (ej. 70 vs 69). La sentencia `assert actual == esperado` continúa en silencio si es True, pero lanza `AssertionError` de inmediato si es False.",
        "pitfall_es": "Escribir aserciones con paréntesis como `assert(x == 5, 'error')`. ¡En Python `assert` es una sentencia, no una función! La tupla `(False, 'error')` siempre evalúa como Verdadera, impidiendo que la prueba falle.",
        "book_ref": {
          "gaddis_chapter": 5,
          "gaddis_section": "Sections 5.3, 5.8 & Python Crash Course Ch 11",
          "title": "Driver Testing Functions & The Testing Mindset",
          "explanation": "Gaddis introduces defensive programming and driver functions that systematically verify outputs against specifications. Eric Matthes establishes the modern testing philosophy: comparing expected vs actual outputs and testing edge boundaries.",
          "explanation_es": "Gaddis presenta la programación defensiva y las funciones controladoras que verifican sistemáticamente los resultados. Eric Matthes establece la filosofía de pruebas moderna: comparar lo esperado vs lo real y probar límites críticos."
        },
        "breakdown": {
          "analogy": "Think of an airplane pre-flight checklist. The pilot doesn't just assume the fuel gauges and flaps work because they worked yesterday. They systematically test each system against expected operational parameters before taking off down the runway.",
          "analogy_es": "Imagina la lista de comprobación previa al vuelo de un piloto de avión. No asume que el combustible o los alerones funcionan porque ayer funcionaron; prueba cada sistema contra los parámetros esperados antes del despegue.",
          "steps": [
            "1. Expected vs Actual: Define what the function MUST return for normal inputs and transition boundaries.",
            "2. Automated Assertion: Write assert is_passing(70) == True.",
            "3. Loud Failure: If code deviates from requirement, AssertionError halts execution instantly with diagnostic evidence."
          ],
          "steps_es": [
            "1. Esperado vs Real: Define lo que la función DEBE devolver en casos normales y en transiciones de límites.",
            "2. Aserción Automatizada: Escribe assert funcion(entrada) == valor_esperado.",
            "3. Falla Ruidosa: Si el código se desvía, AssertionError detiene la ejecución al instante con evidencia diagnóstica."
          ]
        },
        "deep_dive": {
          "concept": "Traceback Forensics & The Assertion Optimization Flag (-O)",
          "detail": "Why does Python raise AssertionError? Halting execution prevents corrupt data from cascading downstream into databases or user accounts. Running Python with the '-O' (optimize) flag disables assert statements globally in production bytecode, which is why business rule validation must use 'if-raise' exceptions while unit testing uses dedicated test frameworks.",
          "detail_es": "¿Por qué Python lanza AssertionError? Detener la ejecución evita que datos corruptos se propaguen a bases de datos o cuentas de usuario. Al ejecutar Python con el indicador '-O' (optimización), las aserciones se desactivan en el bytecode de producción, razón por la cual la validación de reglas de negocio usa excepciones if-raise y las pruebas usan frameworks dedicados."
        }
      },
      {
        "id": "11-2",
        "num": "11.2",
        "title": "Automated Test Suites: pytest, Testing Classes & Refactoring Guardrails",
        "why": "Individual `assert` scripts stop at the first failure, hiding subsequent errors. A dedicated test framework like `pytest` discovers tests across files, reports clear expected vs. actual diffs, tests class state mutations, and provides safety guardrails when refactoring.",
        "concept": "Pytest conventions: files `test_*.py`, functions `test_*()`. Reading failures: pytest displays exactly what was expected vs. what was returned. Refactoring: 'Change internal structure while tests prove external behavior remains intact.' Testing classes: instantiate instance -> call method -> assert resulting state (`hero.take_damage(25)`, `assert hero.health == 75`). Reusable fixtures (`@pytest.fixture`) provide consistent starting context.",
        "code": "class Battery:\n    def __init__(self, capacity=100):\n        self.charge = capacity\n\n    def use(self, amount):\n        # Clamped floor at 0\n        self.charge = max(0, self.charge - amount)\n\n# Unit test verifying state mutation and lower boundary clamping\nbattery = Battery(100)\nbattery.use(40)\nassert battery.charge == 60\n\n# Edge case: usage exceeding charge caps cleanly at 0\nbattery.use(150)\nassert battery.charge == 0\nprint('Battery behavior and boundary verified!')",
        "expected_output": "Battery behavior and boundary verified!",
        "pitfall": "Testing internal implementation details (e.g. temporary loop variables) instead of observable behavior and outcomes. If you refactor code later, fragile tests break even when the program still works perfectly! Test behaviors, not lines of code.",
        "rep": {
          "title": "Parking Fee Boundary Test Rep",
          "prompt": "Fix the parking_fee(hours) calculation: 1st hour is $5, each additional hour is $3, max $20. (Formula: 5 + (hours - 1) * 3 capped at 20). Assert parking_fee(1) == 5 and parking_fee(3) == 11. Store parking_fee(6) in 'fee'.",
          "starter": "def parking_fee(hours):\n    if hours < 1 or hours > 24:\n        raise ValueError('Hours must be between 1 and 24.')\n    # TODO: fix calculation (1st hr $5, add'l hrs $3, capped at 20)\n    return hours * 5\n\nassert parking_fee(1) == 5\nassert parking_fee(3) == 11\nfee = \nprint(fee)",
          "test_var": "fee",
          "expected_val": 20,
          "title_es": "Repetición: Prueba de Límite de Tarifa de Estacionamiento",
          "prompt_es": "Corrige el cálculo de parking_fee(hours): 1ª hora $5, horas adicionales $3, tope $20. Verifica con assert parking_fee(1) == 5 y parking_fee(3) == 11. Guarda parking_fee(6) en 'fee'."
        },
        "quiz": {
          "question": "What does 'Refactoring' mean in professional software engineering?",
          "options": [
            "Rewriting an entire application in a different programming language",
            "Changing the internal structure or cleanliness of code without altering its external observable behavior",
            "Deleting unit tests so that the program runs faster in memory",
            "Adding three brand-new feature requirements to an existing function"
          ],
          "answer": 1,
          "explanation": "Refactoring improves code readability, eliminates duplicate logic, and simplifies architecture without changing what the code actually outputs to the user or caller.",
          "question_es": "¿Qué significa 'Refactorización' en el desarrollo de software profesional?",
          "options_es": [
            "Reescribir toda la aplicación en otro lenguaje de programación",
            "Modificar la estructura interna o limpieza del código sin alterar su comportamiento observable externo",
            "Eliminar las pruebas unitarias para que el programa se ejecute más rápido",
            "Agregar tres requisitos nuevos a una función existente"
          ],
          "explanation_es": "La refactorización mejora la legibilidad, elimina duplicados y simplifica la arquitectura sin alterar lo que el programa devuelve al usuario o llamador."
        },
        "title_es": "Suites de Pruebas Automatizadas: pytest, Pruebas de Clases y Refactorización",
        "why_es": "Los scripts individuales con `assert` se detienen en el primer fallo y ocultan errores posteriores. Un framework como `pytest` descubre pruebas en múltiples archivos, muestra diferencias claras, prueba clases y brinda un cinturón de seguridad al refactorizar.",
        "concept_es": "Convenciones pytest: archivos `test_*.py`, funciones `test_*()`. Lectura de fallos: muestra qué se esperaba vs qué se obtuvo. Refactorización: 'Cambiar la estructura interna garantizando que el comportamiento externo no cambie'. Pruebas de clases: instanciar -> llamar método -> asegurar estado. Las fixtures (`@pytest.fixture`) proveen un estado inicial repetible.",
        "pitfall_es": "Probar detalles internos de implementación (ej. variables temporales) en lugar de resultados observables. ¡Al refactorizar, las pruebas frágiles fallan aunque el programa funcione bien! Prueba comportamientos, no líneas de código.",
        "book_ref": {
          "gaddis_chapter": 10,
          "gaddis_section": "Sections 10.3 & Python Crash Course Ch 11",
          "title": "Testing Classes, Method Invocations & Refactoring",
          "explanation": "Gaddis demonstrates testing class mutators to verify state changes safely. Eric Matthes shows how pytest automates test suites on classes and functions, allowing engineers to refactor code confidently knowing automated tests catch regressions.",
          "explanation_es": "Gaddis muestra cómo probar métodos mutadores de clases para asegurar cambios de estado consistentes. Eric Matthes explica cómo pytest automatiza suites en clases y funciones, permitiendo refactorizar código con la certeza de que las pruebas detectarán cualquier regresión."
        },
        "breakdown": {
          "analogy": "Think of vehicle crash test dummies. Automotive engineers crash test cars to verify that crumple zones and seatbelts protect passengers. If they redesign the chassis to be lighter (refactoring), they re-run the crash test: if the dummy remains uninjured, the lighter design is proven safe for production.",
          "analogy_es": "Imagina los maniquíes de pruebas de choque vehicular. Los ingenieros chocan autos para comprobar que los cinturones y zonas de impacto protejan a los ocupantes. Si rediseñan el chasis para hacerlo más liviano (refactorización), repiten la prueba: si el maniquí sale ileso, el nuevo diseño es seguro para producción.",
          "steps": [
            "1. Test Discovery: Name files test_*.py and functions test_*(); pytest locates and executes all checks automatically.",
            "2. Testing Objects: Create instance -> invoke method -> assert obj.attribute == expected_state.",
            "3. Refactoring Guardrails: Clean up internal logic with confidence. If all tests stay green, zero regressions were introduced."
          ],
          "steps_es": [
            "1. Descubrimiento: Nombra archivos test_*.py y funciones test_*(); pytest los ejecuta todos automáticamente.",
            "2. Probar Objetos: Crea la instancia -> llama al método -> verifica obj.atributo == estado_esperado.",
            "3. Cinturón de Seguridad: Limpia la lógica interna con tranquilidad. Si todas las pruebas quedan en verde, no hubo regresiones."
          ]
        },
        "deep_dive": {
          "concept": "The Red-Green-Refactor Cycle & Test-Driven Development (TDD)",
          "detail": "In Test-Driven Development (TDD), engineers write the failing test FIRST (Red), write the minimal implementation code to pass the assertion (Green), and only then optimize and clean the architecture (Refactor). This guarantees 100% of production code satisfies an active requirement and prevents bloated, untested features.",
          "detail_es": "En el Desarrollo Guiado por Pruebas (TDD), los ingenieros escriben primero la prueba que falla (Rojo), escriben el código mínimo para pasarla (Verde) y solo entonces limpian y optimizan la arquitectura (Refactorización). Esto asegura que todo el código cumpla un requisito verificado y evita funciones innecesarias."
        }
      }
    ]
  },
  {
    "num": 12,
    "code_module": "Module 9.1 & 9.2",
    "title": "How Python Really Works & Program Design",
    "icon": "🧠",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module9.1_Review1 & 9.2_Review2 / Tony Gaddis (6th Ed.) Ch 5, 7, 10 & 11",
    "desc": "Upgrading from 'variable is a box' to names, objects, references, mutability, aliasing vs copying, == vs is, plus systematic program design: algorithms before syntax, decomposition, abstraction, and requirements-to-tests.",
    "title_es": "Módulo 9.1 y 9.2: Cómo Funciona Python Realmente y Diseño de Programas",
    "desc_es": "Superando el modelo de 'la variable es una caja' hacia nombres, objetos, referencias, mutabilidad, alias vs copias, == vs is, más diseño sistemático: algoritmos antes que sintaxis, descomposición, abstracción y requisitos a pruebas.",
    "sections": [
      {
        "id": "12-1",
        "num": "12.1",
        "title": "Names, Objects, Mutability, Aliasing & Identity (== vs is)",
        "why": "Treating variables like cardboard boxes eventually breaks down when two list names silently mutate each other or a function unexpectedly changes a caller's list. Knowing that variables are names bound to objects in RAM lets you predict every line before you run it.",
        "concept": "Assignment (`score = 90`) binds a **name** to an **object** in memory. **Immutable** objects (`int`, `float`, `bool`, `str`, `tuple`) cannot change in place—reassignment rebinds the name to a new object. **Mutable** objects (`list`, `dict`, custom class instances) can change in place. `b = a` creates an **alias** (two names pointing to one object); `a.copy()` creates an independent copy. Use `==` to compare **values** and `is` to compare **object identity** (especially `if x is None:`).",
        "code": "scores = [88, 92]\nalias = scores\nclone = scores.copy()\n\nalias.append(95)\nprint('scores:', scores)\nprint('clone: ', clone)\nprint('scores == clone:', scores == clone)\nprint('alias is scores:', alias is scores)\nprint('clone is scores:', clone is scores)",
        "expected_output": "scores: [88, 92, 95]\nclone:  [88, 92]\nscores == clone: False\nalias is scores: True\nclone is scores: False",
        "pitfall": "Writing `backup = scores` thinking you made a safe backup! That creates a second name pointing to the EXACT SAME list in RAM—mutating `scores` also mutates `backup`. Also avoid `==` for `None`; always write `is None` or `is not None`.",
        "rep": {
          "title": "Safe Copy vs Aliasing Rep",
          "prompt": "Write add_bonus(scores, pts) that creates an independent copy of scores (using .copy()), appends pts to the copy, and returns the copy WITHOUT mutating the original list. Given base = [80, 85], store add_bonus(base, 5) in 'safe_copy'.",
          "starter": "def add_bonus(scores, pts):\n    # TODO: copy scores, append pts to the copy, and return the copy (do not mutate scores!)\n    scores.append(pts)\n    return scores\n\nbase = [80, 85]\nsafe_copy = \nassert base == [80, 85], 'Original list was mutated!'\nassert safe_copy is not base, 'Must return a new list object!'\nprint(safe_copy)",
          "test_var": "safe_copy",
          "expected_val": "[80, 85, 5]",
          "title_es": "Repetición: Copia Segura vs Aliasing",
          "prompt_es": "Escribe add_bonus(scores, pts) que cree una copia independiente de scores (usando .copy()), agregue pts a la copia y la devuelva SIN mutar la lista original. Dado base = [80, 85], guarda add_bonus(base, 5) en 'safe_copy'."
        },
        "quiz": {
          "question": "If `a = [1, 2]` and `b = a`, followed by `b.append(3)`, what happens to `a` and why?",
          "options": [
            "`a` stays `[1, 2]` because `=` always duplicates lists into separate memory slots",
            "`a` becomes `[1, 2, 3]` because `a` and `b` are two names referencing the exact same mutable list object in RAM",
            "Python raises a TypeError because lists cannot share references",
            "`a` becomes `None` once `b` is modified"
          ],
          "answer": 1,
          "explanation": "Assignment in Python never copies objects—it binds another name to the same object reference. Because lists are mutable, calling `b.append(3)` mutates the shared object visible through both `a` and `b`.",
          "question_es": "Si `a = [1, 2]` y `b = a`, seguido de `b.append(3)`, ¿qué ocurre con `a` y por qué?",
          "options_es": [
            "`a` permanece `[1, 2]` porque `=` siempre duplica listas en espacios separados",
            "`a` cambia a `[1, 2, 3]` porque `a` y `b` son dos nombres que apuntan exactamente al mismo objeto lista mutable en RAM",
            "Python lanza un TypeError porque las listas no comparten referencias",
            "`a` se convierte en `None` cuando se modifica `b`"
          ],
          "explanation_es": "La asignación en Python nunca copia objetos; vincula otro nombre a la misma referencia. Al ser la lista mutable, `b.append(3)` modifica el objeto compartido visible tanto en `a` como en `b`."
        },
        "title_es": "Nombres, Objetos, Mutabilidad, Aliasing e Identidad (== vs is)",
        "why_es": "Tratar las variables como cajas falla cuando dos listas se modifican mutuamente en silencio o una función altera inesperadamente la lista del llamador. Entender que las variables son nombres enlazados a objetos en RAM te permite predecir cada línea antes de ejecutarla.",
        "concept_es": "La asignación (`score = 90`) vincula un **nombre** a un **objeto** en memoria. Los objetos **inmutables** (`int`, `float`, `bool`, `str`, `tuple`) no cambian en su sitio: reasignar vincula el nombre a otro objeto. Los **mutables** (`list`, `dict`, instancias) cambian en su sitio. `b = a` crea un **alias** (dos nombres al mismo objeto); `a.copy()` crea una copia independiente. Usa `==` para **igualdad de valor** e `is` para **identidad de objeto** (como `if x is None:`).",
        "pitfall_es": "¡Escribir `backup = scores` creyendo que hiciste un respaldo! Eso solo crea un segundo nombre apuntando a la MISMA lista en RAM: modificar `scores` también cambia `backup`. Además, usa siempre `is None` en lugar de `== None`.",
        "book_ref": {
          "gaddis_chapter": 7,
          "gaddis_section": "Sections 7.2, 7.6 & 5.4",
          "title": "Object References, Copying Lists & Variable Scope",
          "explanation": "Gaddis explains why assigning one list variable to another causes both variables to reference the same list in memory, how to copy lists independently, and how local scope isolates names inside functions while mutable arguments can still be mutated in place.",
          "explanation_es": "Gaddis explica por qué asignar una variable de lista a otra hace que ambas referencien la misma lista en memoria, cómo copiar listas de forma independiente y cómo el alcance local aísla nombres en funciones mientras los argumentos mutables aún pueden mutarse."
        },
        "breakdown": {
          "analogy": "Think of a shared Google Doc link vs. 'File → Make a Copy'. Sending someone the same link (`alias = scores`) means when they edit the document, your view changes too. Making a copy (`clone = scores.copy()`) gives them an independent file so edits never collide.",
          "analogy_es": "Piensa en compartir el enlace de un Google Doc frente a 'Archivo → Hacer una copia'. Enviar el mismo enlace (`alias = scores`) significa que si editan el documento, tu vista también cambia. Hacer una copia (`clone = scores.copy()`) crea un archivo independiente sin colisiones.",
          "steps": [
            "1. Binding: `scores = [88, 92]` allocates a list object on the heap and attaches the label `scores`.",
            "2. Aliasing: `alias = scores` attaches a second label to that exact same heap address (`id(alias) == id(scores)`).",
            "3. Copying: `clone = scores.copy()` allocates a brand-new list object with equal contents (`clone == scores` is True, `clone is scores` is False).",
            "4. Function Calls: Passing a list passes the object reference—mutating `.append()` affects the caller, while reassigning `items = [...]` only rebinds the local parameter name."
          ],
          "steps_es": [
            "1. Vínculo: `scores = [88, 92]` reserva un objeto lista en el heap y le pega la etiqueta `scores`.",
            "2. Aliasing: `alias = scores` pega una segunda etiqueta a la misma dirección en RAM (`id(alias) == id(scores)`).",
            "3. Copia: `clone = scores.copy()` reserva una lista nueva con contenido igual (`clone == scores` es True, `clone is scores` es False).",
            "4. Funciones: Pasar una lista pasa la referencia—mutar con `.append()` afecta al llamador, mientras reasignar `items = [...]` solo cambia el nombre local."
          ]
        },
        "deep_dive": {
          "concept": "Call-by-Object-Reference (Pass-by-Assignment) & CPython Interning",
          "detail": "Python is neither purely 'pass-by-value' nor purely 'pass-by-reference'—it uses Call-by-Object-Reference. Inside a function, the parameter becomes a new local name bound to the passed object. Also beware using `is` on strings or integers: CPython caches small integers (-5 to 256) and short identifier strings, which can make `a is b` appear True by coincidence for small numbers and unexpectedly False for 1000! Always use `==` for values and reserve `is` for singletons like `None`.",
          "detail_es": "Python no es puramente 'paso por valor' ni 'paso por referencia': usa paso por referencia de objeto. Dentro de una función, el parámetro es un nombre local enlazado al objeto recibido. Además, evita `is` para enteros o cadenas: CPython guarda en caché enteros pequeños (-5 a 256), lo que hace que `a is b` dé True por casualidad en números bajos y False en 1000. Usa siempre `==` para valores y reserva `is` para `None`."
        }
      },
      {
        "id": "12-2",
        "num": "12.2",
        "title": "Program Design: Algorithms, Decomposition, Abstraction & Requirements → Tests",
        "why": "Jumping straight into typing syntax without designing the solution leads to tangled code that is painful to debug. Professional engineers start with the problem, sketch the algorithm, decompose responsibilities into small functions or classes, and turn requirements directly into automated tests.",
        "concept": "**Algorithm**: a clear step-by-step plan before Python syntax. **Decomposition**: splitting a large problem into focused parts where each function or class has one clear job. **Abstraction**: using a clean interface (`course.enroll(student)`) without worrying about internal details. **Function vs. Class**: use a function for a single stateless transformation; use a class when data (state) and behaviors must live together. **Separation of Concerns**: keep core logic/models separate from file I/O and UI so core rules can be tested cleanly.",
        "code": "class Course:\n    def __init__(self, title):\n        self.title = title\n        self.students = []\n\n    def enroll(self, name):\n        if name in self.students:\n            return False\n        self.students.append(name)\n        return True\n\ncsi = Course('CSI 115')\nassert csi.enroll('Amy') is True\nassert csi.enroll('Ben') is True\nassert csi.enroll('Amy') is False\nprint(f'{csi.title} roster ({len(csi.students)}): {csi.students}')",
        "expected_output": "CSI 115 roster (2): ['Amy', 'Ben']",
        "pitfall": "Mixing business logic, `input()` prompts, and file saving all inside one giant 80-line function! When everything is glued together, you cannot test a single rule without manually typing inputs or modifying files on disk.",
        "rep": {
          "title": "Course Roster Design & Guard Rep",
          "prompt": "Design class Course(title) with self.students = [] and method enroll(self, name) that prevents duplicates: if name is already in self.students return False, else append name and return True. Enroll 'Amy', 'Ben', and 'Amy' again. Store len(course.students) in 'roster_count'.",
          "starter": "class Course:\n    def __init__(self, title):\n        self.title = title\n        self.students = []\n\n    def enroll(self, name):\n        # TODO: prevent duplicates; return False if already enrolled, else append and return True\n        pass\n\ncourse = Course('CSI 115')\nassert course.enroll('Amy') is True\nassert course.enroll('Ben') is True\nassert course.enroll('Amy') is False\nroster_count = \nprint(roster_count)",
          "test_var": "roster_count",
          "expected_val": 2,
          "title_es": "Repetición: Diseño y Validación de Lista de Curso",
          "prompt_es": "Diseña la clase Course(title) con self.students = [] y el método enroll(self, name) que evite duplicados: si name ya está en self.students retorna False, si no agrégalo y retorna True. Inscribe a 'Amy', 'Ben' y 'Amy' de nuevo. Guarda len(course.students) en 'roster_count'."
        },
        "quiz": {
          "question": "Why does software engineering separate core business logic (like `Course.enroll()`) from file I/O or `input()` prompts?",
          "options": [
            "Python forbids opening files inside programs that contain classes",
            "Separation of concerns makes core rules reusable, readable, and directly testable with automated assertions without needing manual typing or disk files",
            "Functions without `input()` run on a separate GPU thread",
            "Classes are only allowed to contain one method"
          ],
          "answer": 1,
          "explanation": "When business rules are cleanly isolated from I/O, you can verify every requirement and edge case instantaneously with `assert` or `pytest` and reuse the same logic across CLI, web, or GUI frontends.",
          "question_es": "¿Por qué la ingeniería de software separa la lógica central (como `Course.enroll()`) de los archivos o de `input()`?",
          "options_es": [
            "Python prohíbe abrir archivos en programas que usan clases",
            "La separación de responsabilidades hace las reglas reutilizables, legibles y directamente comprobables con pruebas automatizadas sin entrada manual ni disco",
            "Las funciones sin `input()` se ejecutan en la GPU",
            "Las clases solo pueden tener un método"
          ],
          "explanation_es": "Al aislar las reglas de negocio de la entrada/salida, puedes validar cada requisito al instante con `assert` o `pytest` y reutilizar la misma lógica en consola, web o interfaz gráfica."
        },
        "title_es": "Diseño de Programas: Algoritmos, Descomposición, Abstracción y Requisitos → Pruebas",
        "why_es": "Saltar directo a escribir sintaxis sin diseñar produce código enredado y difícil de depurar. Los ingenieros comienzan por el problema, esbozan el algoritmo, descomponen responsabilidades en funciones o clases pequeñas y convierten requisitos en pruebas automatizadas.",
        "concept_es": "**Algoritmo**: plan paso a paso antes de escribir sintaxis. **Descomposición**: dividir un problema grande en piezas enfocadas con una sola responsabilidad. **Abstracción**: usar una interfaz limpia (`course.enroll(student)`) sin preocuparse por los detalles internos. **Función vs Clase**: usa función para una transformación puntual y clase cuando el estado y el comportamiento deben vivir juntos. **Separación de responsabilidades**: mantén la lógica central separada de archivos y `input()`.",
        "pitfall_es": "¡Mezclar lógica de negocio, peticiones `input()` y escritura de archivos dentro de una sola función gigante de 80 líneas! Cuando todo está pegado, no puedes probar una regla sin teclear manualmente ni tocar el disco.",
        "book_ref": {
          "gaddis_chapter": 5,
          "gaddis_section": "Ch 2 (2.1), Ch 5 (5.1, 5.3) & Ch 10 (10.4)",
          "title": "Designing Programs, Top-Down Design & OOP Architecture",
          "explanation": "Gaddis outlines the program development cycle: design the algorithm first using pseudocode or flowcharts, apply top-down modular decomposition into focused functions, and identify candidate classes, responsibilities, and collaborations before coding.",
          "explanation_es": "Gaddis detalla el ciclo de desarrollo: diseñar primero el algoritmo con pseudocódigo, aplicar descomposición modular en funciones enfocadas e identificar clases, responsabilidades y relaciones antes de programar."
        },
        "breakdown": {
          "analogy": "Think of a restaurant kitchen. The menu (abstraction) lets customers order 'Pasta' without knowing the stove temperature. Stations (decomposition)—prep, grill, pastry, cashier—each own one job so a broken receipt printer never ruins the recipe.",
          "analogy_es": "Piensa en la cocina de un restaurante. El menú (abstracción) permite pedir 'Pasta' sin saber la temperatura del horno. Las estaciones (descomposición)—preparación, parrilla, caja—tienen un rol claro para que un fallo en la impresora no arruine la receta.",
          "steps": [
            "1. Clarify Requirements: Define exact inputs, outputs, and edge cases (e.g., duplicate enrollment must return False).",
            "2. Sketch Algorithm & Decompose: Decide which tasks are simple functions vs. stateful classes (IS-A vs HAS-A).",
            "3. Separate Concerns: Keep model methods pure (`enroll`, `roster_names`) and put disk saving in dedicated helpers (`save_roster`).",
            "4. Requirement → Test: Translate every requirement into an `assert` check covering normal and boundary inputs."
          ],
          "steps_es": [
            "1. Aclarar Requisitos: Define entradas, salidas y casos límite (ej. inscripción duplicada debe devolver False).",
            "2. Algoritmo y Descomposición: Decide qué tareas son funciones y cuáles son clases con estado (ES-UN vs TIENE-UN).",
            "3. Separar Responsabilidades: Mantén los métodos del modelo puros y pon el guardado en disco en funciones dedicadas.",
            "4. Requisito → Prueba: Traduce cada requisito en una aserción `assert` cubriendo casos normales y límites."
          ]
        },
        "deep_dive": {
          "concept": "Correctness, Design & Style — The Three Pillars of Production Code",
          "detail": "In professional code reviews, 'it works' is only the first bar. Reviewers evaluate three distinct dimensions: (1) Correctness (meets requirements including edge cases, backed by tests), (2) Design (clean decomposition, low coupling, appropriate data structures and OOP boundaries), and (3) Style/Readability (PEP 8 naming, guard clauses, clear docstrings so teammates can maintain it 6 months later).",
          "detail_es": "En revisiones profesionales de código, 'funciona' es solo el primer nivel. Se evalúan tres dimensiones: (1) Corrección (cumple requisitos y casos límite con pruebas), (2) Diseño (buena descomposición, bajo acoplamiento y estructuras adecuadas) y (3) Estilo/Legibilidad (nombres claros PEP 8 y guard clauses para que otro ingeniero pueda mantenerlo meses después)."
        }
      }
    ]
  },
  {
    "num": 13,
    "code_module": "Module 10.1 & 10.2",
    "title": "Automotive Test Automation & CAN Validation",
    "icon": "🚗",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module10.1_test_auto & 10.2_validation / pytest & Automotive HIL",
    "desc": "One Python, many industries: translating vehicle safety requirements into Boolean logic and parametrized pytest suites, then validating messy real-world CAN bus signals (DBC decoding, arbitration priority, timeouts, median plausibility, rolling counters, and HIL).",
    "title_es": "Módulo 10.1 y 10.2: Automatización de Pruebas Automotrices y Validación CAN",
    "desc_es": "Un Python, muchas industrias: traducir requisitos de seguridad vehicular a lógica booleana y suites parametrizadas de pytest, y validar señales reales del bus CAN (decodificación DBC, prioridad de arbitraje, timeouts, plausibilidad por mediana, contadores cíclicos y HIL).",
    "sections": [
      {
        "id": "13-1",
        "num": "13.1",
        "title": "Vehicle Safety Rules, Boolean Logic & Parametrized pytest",
        "why": "In safety-critical industries like automotive (GM, Ford, Tesla, Rivian), software defects can endanger drivers. Validation engineers translate written engineering specifications into exact Boolean conditions and run automated boundary suites with `@pytest.mark.parametrize`.",
        "concept": "Translate requirements literally: `speed >= 70`, chained range `20 <= temp <= 45`, and compound rules `speed < 100 and battery >= 20 and not critical_warning`. **Boundary Thinking**: always test the exact threshold and 1 step on each side (e.g., `69, 70, 71` or `29, 30, 35, 36`). **Parametrized Testing**: `@pytest.mark.parametrize('speed, expected', [(69, False), (70, True), ...])` runs one clean test function across dozens of input/expected pairs.",
        "code": "def can_enter_sport_mode(speed, battery, critical_warning):\n    return speed < 100 and battery >= 20 and not critical_warning\n\ncases = [\n    (60, 80, False, True),\n    (99, 20, False, True),\n    (100, 20, False, False),\n    (60, 19, False, False),\n    (60, 80, True, False),\n]\nfor spd, bat, warn, exp in cases:\n    actual = can_enter_sport_mode(spd, bat, warn)\n    assert actual == exp\nprint(f'All {len(cases)} Sport Mode boundary tests passed!')",
        "expected_output": "All 5 Sport Mode boundary tests passed!",
        "pitfall": "Off-by-one boundary bugs (`>` instead of `>=`, or `<=` instead of `<`). If Sport Mode requires `speed < 100`, testing only `60` and `110` misses the bug—you MUST test `99` and `100`!",
        "rep": {
          "title": "Tire Pressure Monitoring (TPMS) Rep",
          "prompt": "Implement tire_status(psi): return 'Low' if psi < 30, 'Normal' if 30 <= psi <= 35, and 'High' if psi > 35. Verify exact boundaries with assertions, and store tire_status(32) in 'tire_check'.",
          "starter": "def tire_status(psi):\n    # TODO: return 'Low' (<30), 'Normal' (30..35), or 'High' (>35)\n    pass\n\nassert tire_status(29) == 'Low'\nassert tire_status(30) == 'Normal'\nassert tire_status(35) == 'Normal'\nassert tire_status(36) == 'High'\ntire_check = \nprint(tire_check)",
          "test_var": "tire_check",
          "expected_val": "Normal",
          "title_es": "Repetición: Monitoreo de Presión de Llantas (TPMS)",
          "prompt_es": "Implementa tire_status(psi): devuelve 'Low' si psi < 30, 'Normal' si 30 <= psi <= 35, y 'High' si psi > 35. Verifica los límites exactos con assert y guarda tire_status(32) en 'tire_check'."
        },
        "quiz": {
          "question": "A specification states: 'Trigger speed warning when speed is 70 mph or higher.' Which set of test inputs best verifies the boundary?",
          "options": [
            "20, 40, 60",
            "69, 70, 71",
            "70, 80, 90",
            "0, 50, 120"
          ],
          "answer": 1,
          "explanation": "Testing 69 (just below), 70 (exact threshold), and 71 (just above) immediately catches off-by-one errors like writing `speed > 70` instead of `speed >= 70`.",
          "question_es": "Una especificación indica: 'Activar alerta de velocidad cuando la velocidad sea de 70 mph o más'. ¿Qué conjunto de entradas verifica mejor el límite?",
          "options_es": [
            "20, 40, 60",
            "69, 70, 71",
            "70, 80, 90",
            "0, 50, 120"
          ],
          "explanation_es": "Probar 69 (justo debajo), 70 (umbral exacto) y 71 (justo encima) detecta de inmediato errores de límite como escribir `speed > 70` en lugar de `speed >= 70`."
        },
        "title_es": "Reglas de Seguridad Vehicular, Lógica Booleana y pytest Parametrizado",
        "why_es": "En industrias críticas como la automotriz (GM, Ford, Tesla, Rivian), un error de software puede poner en riesgo a los conductores. Los ingenieros de validación traducen especificaciones a lógica booleana exacta y ejecutan pruebas de límites con `@pytest.mark.parametrize`.",
        "concept_es": "Traduce los requisitos con precisión: `speed >= 70`, rango encadenado `20 <= temp <= 45` y reglas compuestas `speed < 100 and battery >= 20 and not critical_warning`. **Pensamiento de límites**: prueba siempre el umbral exacto y ±1 (`69, 70, 71`). **Pruebas parametrizadas**: `@pytest.mark.parametrize` ejecuta una misma prueba sobre docenas de pares entrada/esperado sin código repetido.",
        "pitfall_es": "Errores de límite por uno (`>` en lugar de `>=`, o `<=` en lugar de `<`). Si el modo Sport exige `speed < 100`, probar solo `60` y `110` oculta el error: ¡debes probar `99` y `100`!",
        "book_ref": {
          "gaddis_chapter": 3,
          "gaddis_section": "Sections 3.4, 3.5, 3.6 & Python Crash Course Ch 11",
          "title": "Boolean Logic, Range Checking & Automated Validation Suites",
          "explanation": "Gaddis covers logical operators (and, or, not), truth tables, and range checking with chained comparisons. Combining these rules with pytest parametrization turns specification tables into executable automotive safety verification suites.",
          "explanation_es": "Gaddis explica operadores lógicos (and, or, not), tablas de verdad y comprobación de rangos. Combinar estas reglas con la parametrización de pytest convierte tablas de requisitos en suites ejecutables de validación automotriz."
        },
        "breakdown": {
          "analogy": "Think of an airport security checklist with multiple independent gates. Every condition in an `and` chain must pass—one critical warning flag (`not critical_warning` becomes False) immediately blocks Sport Mode even if speed and battery are ideal.",
          "analogy_es": "Piensa en un control de seguridad aeroportuario con varias compuertas. Todas las condiciones en una cadena `and` deben cumplirse: una sola alerta crítica (`not critical_warning` en False) bloquea el modo Sport aunque la velocidad y la batería sean ideales.",
          "steps": [
            "1. Read Spec Carefully: Identify exact inclusive (`>=`, `<=`) vs exclusive (`>`, `<`) thresholds.",
            "2. Design Boundary Table First: List normal cases and transition values (just below, at, just above each edge).",
            "3. Implement Guard Logic: Express conditions cleanly using Python chained comparisons and boolean operators.",
            "4. Parametrize with pytest: Feed all boundary tuples into `@pytest.mark.parametrize` so a failing case pinpoints the exact input."
          ],
          "steps_es": [
            "1. Leer Especificación: Distingue límites inclusivos (`>=`, `<=`) de exclusivos (`>`, `<`).",
            "2. Tabla de Límites Primero: Lista casos normales y valores de transición (debajo, en y encima del umbral).",
            "3. Implementar Lógica: Expresa las condiciones con comparaciones encadenadas y operadores booleanos limpios.",
            "4. Parametrizar en pytest: Alimenta las tuplas en `@pytest.mark.parametrize` para detectar exactamente qué entrada falló."
          ]
        },
        "deep_dive": {
          "concept": "Why Automotive Validation Writes Tests Before Code (V-Model & Requirements Traceability)",
          "detail": "In automotive engineering (ISO 26262 / V-Model), every software requirement gets a unique Requirement ID linked directly to automated test cases in Python/pytest. Writing test cases before implementation forces ambiguity out into the open ('What if speed is exactly 70? What if PSI is negative?') before code ever ships to an Electronic Control Unit (ECU).",
          "detail_es": "En ingeniería automotriz (ISO 26262 / Modelo V), cada requisito tiene un identificador enlazado directamente a pruebas automatizadas en Python/pytest. Escribir las pruebas antes que el código expone ambigüedades ('¿Qué pasa si la velocidad es exactamente 70?') antes de que el software llegue a una ECU."
        }
      },
      {
        "id": "13-2",
        "num": "13.2",
        "title": "Real-World CAN Bus Signals: DBC Decoding, Plausibility, Timeouts & Rolling Counters",
        "why": "A clean classroom variable like `speed = 70` actually arrives inside a real car as raw hex bytes broadcast over a shared Controller Area Network (CAN) wire. Real sensors drop packets, freeze at stale values, spike to 180 mph, or report physically impossible battery percentages like 255%.",
        "concept": "Modern cars contain dozens of **ECUs** sharing a **CAN bus** where **lower arbitration ID = higher priority** (Brake `0x080` beats Entertainment `0x500`). A **DBC** file defines how raw bytes decode into physical signals (`raw * scale + offset`). Five real-world validation checks: (1) **Timeout** (`current_t - prev_t > limit`), (2) **Range plausibility** (`0 <= battery <= 100`), (3) **Cross-sensor outlier** using `statistics.median` (robust against spikes where `mean` gets distorted), (4) **Frozen sensor** (unchanging value while other wheels accelerate), and (5) **Rolling counter** wraparound (`expected = (previous + 1) % 16`). Engineers test these via **Fault Injection** and **Hardware-in-the-Loop (HIL)**.",
        "code": "from statistics import mean, median\n\n# 1. Decode little-endian CAN speed (scale 0.5 mph) from hex bytes '8C 00'\nraw = bytes.fromhex('8C 00 4F 01 07 00 00 00')\nspeed_mph = int.from_bytes(raw[0:2], 'little') * 0.5\nbattery_pct = raw[2]\n\n# 2. Plausibility: median resists a broken 180 mph sensor spike\nwheels = [64, 65, 64, 180]\noutliers = [w for w in wheels if abs(w - median(wheels)) > 5]\n\n# 3. Rolling 4-bit counter (0..15) wraparound\nprint(f'Decoded CAN -> Speed: {speed_mph} mph, Battery: {battery_pct}%')\nprint(f'Mean: {mean(wheels):.1f} vs Median: {median(wheels):.1f} | Outliers: {outliers}')\nprint(f'Wraparound 15 -> 0 valid: {0 == (15 + 1) % 16}')",
        "expected_output": "Decoded CAN -> Speed: 70.0 mph, Battery: 79%\nMean: 93.2 vs Median: 64.5 | Outliers: [180]\nWraparound 15 -> 0 valid: True",
        "pitfall": "Checking rolling counter continuity with `current == previous + 1`! When a 4-bit counter wraps from `15` back to `0`, `0 == 16` fails falsely unless you apply modulo wraparound `(previous + 1) % 16`. Similarly, using `mean()` instead of `median()` lets one bad wheel reading drag the whole average off target.",
        "rep": {
          "title": "CAN Rolling Counter Wraparound Rep",
          "prompt": "Implement sequence_ok(previous, current, max_count=16) returning True if current equals (previous + 1) % max_count, else False. Assert normal increment (14->15), wraparound (15->0), and skipped frame (15->2). Store sequence_ok(15, 0) in 'seq_ok'.",
          "starter": "def sequence_ok(previous, current, max_count=16):\n    # TODO: check if current matches (previous + 1) % max_count\n    pass\n\nassert sequence_ok(14, 15) is True\nassert sequence_ok(15, 0) is True\nassert sequence_ok(15, 2) is False\nseq_ok = \nprint(seq_ok)",
          "test_var": "seq_ok",
          "expected_val": "True",
          "title_es": "Repetición: Contador Cíclico de Mensajes CAN",
          "prompt_es": "Implementa sequence_ok(previous, current, max_count=16) devolviendo True si current equivale a (previous + 1) % max_count, si no False. Verifica incremento normal (14->15), reinicio cíclico (15->0) y salto perdido (15->2). Guarda sequence_ok(15, 0) en 'seq_ok'."
        },
        "quiz": {
          "question": "Four wheel sensors report `[64, 65, 64, 180]` mph. Why is `median()` far better than `mean()` as the reference value to flag the faulty sensor?",
          "options": [
            "`median()` is built into Python without importing anything",
            "The extreme `180` spike pulls the `mean()` up to `93.25` (making normal wheels look wrong), whereas `median()` stays at `64.5` and cleanly isolates `180` as the outlier",
            "`mean()` only works on strings",
            "`median()` automatically deletes bad sensors from the list"
          ],
          "answer": 1,
          "explanation": "A single corrupted sensor reading severely skews the arithmetic mean (`93.25`), while the median (`64.5`) remains anchored to the healthy majority, allowing `abs(w - median) > tolerance` to pinpoint the single faulty wheel.",
          "question_es": "Cuatro sensores de rueda reportan `[64, 65, 64, 180]` mph. ¿Por qué `median()` es mucho mejor que `mean()` como referencia para detectar el sensor fallido?",
          "options_es": [
            "`median()` no requiere importarse en Python",
            "El pico extremo `180` arrastra la media `mean()` hasta `93.25` (haciendo parecer malas a las ruedas sanas), mientras `median()` queda en `64.5` y aísla limpiamente a `180`",
            "`mean()` solo funciona con cadenas de texto",
            "`median()` borra automáticamente los sensores dañados"
          ],
          "explanation_es": "Una sola lectura corrupta distorsiona gravemente el promedio (`93.25`), mientras la mediana (`64.5`) permanece anclada a la mayoría sana y permite aislar el único valor atípico."
        },
        "title_es": "Señales Reales del Bus CAN: Decodificación DBC, Plausibilidad, Timeouts y Contadores",
        "why_es": "Una variable limpia como `speed = 70` en realidad viaja dentro de un auto como bytes hexadecimales sobre una red CAN compartida. Los sensores reales pierden paquetes, se congelan, marcan picos de 180 mph o reportan una batería imposible de 255%.",
        "concept_es": "Un auto moderno conecta decenas de **ECUs** por un **bus CAN** donde un **ID de arbitraje más bajo tiene mayor prioridad** (Freno `0x080` vence a Entretenimiento `0x500`). Un archivo **DBC** traduce bytes crudos a unidades físicas (`raw * scale + offset`). Cinco validaciones reales: (1) **Timeout** (`gap > limite`), (2) **Rango físico** (`0 <= battery <= 100`), (3) **Atípicos con `statistics.median`**, (4) **Sensor congelado** y (5) **Contador cíclico** (`(previous + 1) % 16`). Todo esto se prueba mediante **Inyección de Fallas** y **Hardware-in-the-Loop (HIL)**.",
        "pitfall_es": "¡Verificar un contador cíclico con `current == previous + 1`! Cuando un contador de 4 bits vuelve de `15` a `0`, `0 == 16` da falso error si olvidas el módulo `(previous + 1) % 16`. Igualmente, usar `mean()` en vez de `median()` deja que un solo sensor dañado contamine el promedio.",
        "book_ref": {
          "gaddis_chapter": 4,
          "gaddis_section": "Ch 4 (4.6), Ch 6 (6.4–6.5) & Ch 7 (7.7)",
          "title": "Input Validation Loops, Defensive Checking & Processing Data Logs",
          "explanation": "Gaddis stresses never trusting raw external input—validating ranges, detecting sentinel gaps, and processing multi-record logs defensively. Automotive CAN validation applies those exact Python fundamentals to real binary telemetry streams.",
          "explanation_es": "Gaddis enfatiza nunca confiar ciegamente en entradas externas: validar rangos, detectar huecos y procesar registros defensivamente. La validación automotriz CAN aplica exactamente esos fundamentos de Python a flujos binarios reales."
        },
        "breakdown": {
          "analogy": "Think of a shared hospital intercom (CAN bus) where 'Code Blue' (lowest ID `0x080`) automatically overrides the cafeteria announcement (`0x500`), and every nurse signs messages with a repeating 0–15 stamp so a missing number immediately reveals a dropped call.",
          "analogy_es": "Piensa en un intercomunicador de hospital (bus CAN) donde 'Código Azul' (ID bajo `0x080`) interrumpe automáticamente al anuncio de cafetería (`0x500`), y cada aviso lleva un sello del 0 al 15 para detectar de inmediato si faltó un mensaje.",
          "steps": [
            "1. Arbitration & Decoding: Filter by CAN ID (`0x201` VehicleStatus, `0x202` WheelSpeeds) and unpack scaled bytes per the DBC spec.",
            "2. Liveness & Sequence: Measure timestamp gaps (`current_t - prev_t > 0.25`) and verify rolling counter `(prev + 1) % 16`.",
            "3. Plausibility Checks: Flag out-of-range values (e.g. Battery 255%), median outliers across wheels, and frozen readings during acceleration.",
            "4. Fault Injection & HIL: Deliberately inject bad frames on a bench simulator before testing on a real highway."
          ],
          "steps_es": [
            "1. Arbitraje y Decodificación: Filtra por ID CAN (`0x201`, `0x202`) y desempaqueta los bytes escalados según el DBC.",
            "2. Latencia y Secuencia: Mide huecos de tiempo (`current_t - prev_t > 0.25`) y comprueba el contador `(prev + 1) % 16`.",
            "3. Plausibilidad: Marca valores fuera de rango (Batería 255%), atípicos frente a la mediana y sensores congelados.",
            "4. Inyección de Fallas y HIL: Inyecta fallas deliberadamente en banco de pruebas antes de salir a carretera."
          ]
        },
        "deep_dive": {
          "concept": "CAN Bitwise Arbitration & Hardware-in-the-Loop (HIL) Verification",
          "detail": "On a physical CAN bus, dominant bits (0) overwrite recessive bits (1). Because ECUs transmit their ID MSB-first while listening to the wire, any node sending a 1 when another sends a 0 immediately backs off—guaranteeing the lowest numerical ID (`0x080` Brakes) wins the bus with zero collision delay. In HIL labs, Python scripts drive real ECUs with simulated sensor voltages and fault-injected CAN logs using `cantools` and `python-can`.",
          "detail_es": "En un bus CAN físico, los bits dominantes (0) sobrescriben a los recesivos (1). Al transmitir el ID bit a bit mientras escuchan el cable, el nodo con el ID numérico más bajo (`0x080` Frenos) gana la red sin colisiones. En laboratorios HIL, scripts de Python alimentan ECUs reales con fallas inyectadas mediante `cantools` y `python-can`."
        }
      }
    ]
  },
  {
    "num": 14,
    "code_module": "Module 11.1 & 11.2",
    "title": "Data Analytics, Visualization & NC Population Lab",
    "icon": "📊",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module11.1 & 11.2_Analytics_Viz / NC OSBM Real Data & Gaddis Ch 4, 7",
    "desc": "Seven ways real analysts think (segments, joins, counts vs rates, sample size, trend vs noise, efficiency, rare-event error costs) plus a complete end-to-end NC county population investigation using nested loops, comparable rates, quadrant analysis, and linear regression.",
    "title_es": "Módulo 11.1 y 11.2: Analítica de Datos, Visualización y Laboratorio de Población de NC",
    "desc_es": "Siete lentes de pensamiento analítico (segmentos, uniones, conteos vs tasas, tamaño muestral, tendencia vs ruido, eficiencia y eventos raros) más una investigación completa de población de NC con bucles anidados, tasas comparables, cuadrantes y regresión lineal.",
    "sections": [
      {
        "id": "14-1",
        "num": "14.1",
        "title": "Analyst Thinking: The Seven Lenses (Segments, Joins, Rates, Noise & Rare Events)",
        "why": "Plotting a chart is easy—drawing the RIGHT conclusion from messy real-world data is the hard part. Raw counts mislead across differently sized groups, small samples exaggerate extremes, and 90% accuracy can still mean catching zero cyberattacks.",
        "concept": "Prof. Cao's **Seven Analytical Lenses**: (1) **Segment & Compare** (`groupby().agg(['count','mean','median'])`), (2) **Join Tables** (`pd.merge(left, right, on='id', how='left')`), (3) **Counts vs. Rates** (always check the denominator & data vintage!), (4) **Evidence / Sample Size** (filter low-confidence small-n rows), (5) **Trend vs. Noise** (rolling 3-month average smooths monthly wiggles), (6) **Volume vs. Efficiency** (`points / attempts`), and (7) **Rare Events & Error Cost** (on imbalanced security traffic, a dummy classifier predicting 'BENIGN' gets >80% accuracy while missing 100% of attacks!).",
        "code": "# Counts vs. Rates (NC Early Voting Snapshot) & Imbalanced Accuracy Trap\ncounties = [\n    ('Wake', 334087, 863740),\n    ('Orange', 52515, 112748),\n]\nfor name, votes, reg in counties:\n    rate = (votes / reg) * 100\n    print(f'{name}: {votes:,} votes ({rate:.1f}% of registered)')\n\nbenign, attacks = 2072254, 439977\ndummy_acc = benign / (benign + attacks) * 100\nprint(f'Dummy classifier accuracy: {dummy_acc:.1f}% | Attacks caught: 0%')",
        "expected_output": "Wake: 334,087 votes (38.7% of registered)\nOrange: 52,515 votes (46.6% of registered)\nDummy classifier accuracy: 82.5% | Attacks caught: 0%",
        "pitfall": "Comparing raw counts across unequal populations (saying Wake had higher turnout than Orange solely because 334k > 52k!) or reporting overall accuracy on imbalanced datasets without checking a confusion matrix and recall.",
        "rep": {
          "title": "Counts vs. Comparable Rates Rep",
          "prompt": "Write calc_rate(votes, registered) returning round((votes / registered) * 100, 1). Assert calc_rate(500, 1000) == 50.0. Store calc_rate(112311, 249647) in 'vote_rate'.",
          "starter": "def calc_rate(votes, registered):\n    # TODO: return percentage rate rounded to 1 decimal place\n    pass\n\nassert calc_rate(500, 1000) == 50.0\nvote_rate = \nprint(vote_rate)",
          "test_var": "vote_rate",
          "expected_val": "45.0",
          "title_es": "Repetición: Conteos vs. Tasas Comparables",
          "prompt_es": "Escribe calc_rate(votes, registered) devolviendo round((votes / registered) * 100, 1). Verifica con assert calc_rate(500, 1000) == 50.0. Guarda calc_rate(112311, 249647) en 'vote_rate'."
        },
        "quiz": {
          "question": "A cybersecurity network dataset is 82.5% benign traffic and 17.5% attacks. A model predicts 'BENIGN' for every single packet and reports 82.5% accuracy. Why is this model dangerous?",
          "options": [
            "82.5% is always lower than 90%",
            "Overall accuracy hides class imbalance—the model catches 0% of actual attacks (100% false-negative rate on threats)",
            "Cybersecurity models cannot use percentages",
            "Accuracy only applies to line charts"
          ],
          "answer": 1,
          "explanation": "When important events are rare, raw accuracy is misleading. Analysts inspect the confusion matrix, false negatives, and recall because missing an attack costs far more than flagging a benign alert.",
          "question_es": "Un conjunto de datos de red tiene 82.5% de tráfico benigno y 17.5% de ataques. Un modelo predice 'BENIGNO' para todo y reporta 82.5% de exactitud. ¿Por qué es peligroso?",
          "options_es": [
            "Porque 82.5% siempre es menor que 90%",
            "La exactitud global oculta el desbalance de clases: el modelo atrapa el 0% de los ataques reales (100% de falsos negativos en amenazas)",
            "Los modelos de ciberseguridad no usan porcentajes",
            "La exactitud solo aplica a gráficos de líneas"
          ],
          "explanation_es": "Cuando los eventos críticos son raros, la exactitud bruta engaña. Los analistas revisan la matriz de confusión y los falsos negativos porque ignorar un ataque cuesta mucho más que investigar una alerta falsa."
        },
        "title_es": "Pensamiento Analítico: Las Siete Lentes (Segmentos, Uniones, Tasas, Ruido y Eventos Raros)",
        "why_es": "Dibujar un gráfico es sencillo; llegar a la conclusión CORRECTA con datos reales es el reto. Los conteos brutos engañan entre grupos de distinto tamaño, las muestras pequeñas exageran extremos y un 82% de exactitud puede atrapar cero ciberataques.",
        "concept_es": "Las **Siete Lentes Analíticas** de la Prof. Cao: (1) **Segmentar y Comparar** (`groupby().agg()`), (2) **Unir Tablas** (`pd.merge(..., how='left')`), (3) **Conteos vs. Tasas** (revisa siempre el denominador y la fecha del corte), (4) **Tamaño Muestral** (evita conclusiones de muestras diminutas), (5) **Tendencia vs. Ruido** (promedio móvil de 3 meses), (6) **Volumen vs. Eficiencia** (`puntos / intentos`) y (7) **Eventos Raros y Costo del Error** (matriz de confusión frente a exactitud engañosa).",
        "pitfall_es": "¡Comparar conteos crudos entre poblaciones desiguales (afirmar que Wake tuvo mayor participación que Orange solo porque 334k > 52k) o reportar exactitud global en datos desbalanceados sin revisar la matriz de confusión!",
        "book_ref": {
          "gaddis_chapter": 7,
          "gaddis_section": "Sections 7.7, 7.11 & Data Science Companion",
          "title": "Processing Tabular Data & Plotting with Matplotlib",
          "explanation": "Gaddis introduces Matplotlib bar, line, and scatter charts along with list/tabular processing. Real-world analyst workflows build directly on those plotting skills by validating denominators, grouping segments, and auditing statistical evidence before communicating findings.",
          "explanation_es": "Gaddis presenta gráficos de barras, líneas y dispersión con Matplotlib junto al procesamiento tabular. Los flujos analíticos reales construyen sobre esa base validando denominadores, agrupando segmentos y auditando la evidencia antes de comunicar hallazgos."
        },
        "breakdown": {
          "analogy": "Think of judging two basketball players: Player A scored 30 points on 35 shots (volume), while Player B scored 24 points on 12 shots (efficiency). Looking only at total points hides who actually makes shots count.",
          "analogy_es": "Piensa en evaluar a dos jugadores de baloncesto: el Jugador A anotó 30 puntos en 35 tiros (volumen), mientras el Jugador B anotó 24 puntos en 12 tiros (eficiencia). Mirar solo el total de puntos oculta quién aprovecha mejor sus tiros.",
          "steps": [
            "1. Inspect Unit of Analysis: Ask 'What does one row represent?' before computing anything.",
            "2. Normalize to Rates: Divide raw counts by the proper denominator (registered voters, population, shot attempts).",
            "3. Compare Segments & Smooth Noise: Use `groupby`, `merge`, and rolling means instead of reacting to single noisy points.",
            "4. Audit Limitations & AI Outputs: Verify every number in Python—never paste unverified AI statistics into a report."
          ],
          "steps_es": [
            "1. Inspeccionar la Unidad de Análisis: Pregunta '¿Qué representa una fila?' antes de calcular.",
            "2. Normalizar a Tasas: Divide conteos brutos entre su denominador correcto (votantes, población, intentos).",
            "3. Segmentar y Suavizar Ruido: Usa `groupby`, `merge` y promedios móviles en lugar de reaccionar a un punto aislado.",
            "4. Auditar Limitaciones e IA: Verifica cada número en Python; nunca pegues estadísticas de IA sin comprobar."
          ]
        },
        "deep_dive": {
          "concept": "Data Vintage Mismatch, Denominator Drift & AI Analyst Auditing",
          "detail": "In Module 11.1's real NC 2026 voting example, the numerator (early votes as of Nov 1) and denominator (registered voters as of Sep 12) come from different dates—and same-day registration adds voters during early voting! Great analysts explicitly document data vintage limitations and treat LLMs as coding assistants whose claims must always be verified against the actual DataFrame.",
          "detail_es": "En el ejemplo real de elecciones de NC del Módulo 11.1, el numerador (votos anticipados al 1 nov) y el denominador (registrados al 12 sep) tienen fechas distintas. Los buenos analistas documentan siempre la vigencia de los datos y auditan cualquier cálculo de IA contra el DataFrame real."
        }
      },
      {
        "id": "14-2",
        "num": "14.2",
        "title": "Nested Loops, Comparable Rates, Quadrant Analysis & Linear Regression (NC OSBM)",
        "why": "Real investigations go end-to-end: loading a CSV snapshot (or API response), decomposing total change into natural change vs. migration, building a simple regression model, and then questioning the model by inspecting its largest residuals (exceptions).",
        "concept": "**Nested Loops**: an outer loop chooses each row/group while the inner loop processes every item inside it (`i=0,j=0 → i=0,j=1 → i=1,j=0...`). **Demographic Decomposition**: `numeric_change = natural_change + net_migration` (`births - deaths` + net movers). **Quadrant Analysis**: plotting `natural_change_rate` vs `migration_rate` reveals counties with negative natural change rescued by positive migration. **Simple Linear Regression**: `predicted = intercept + slope * x`; **Residual** = `actual - predicted` exposes outliers the simple model misses. **Estimate** (measured past) ≠ **Projection** (modeled future).",
        "code": "# 1. Nested loop (2x2 matrix trace)\ngrid = [[10, 20], [30, 40]]\nflat = [grid[r][c] for r in range(2) for c in range(2)]\n\n# 2. NC OSBM County Quadrant & Linear Residual (Alamance County)\npop_2020, nat_chg, net_mig, actual_growth = 171476, -191, 13795, 7.9\nmig_rate = (net_mig / pop_2020) * 100\nrescued = nat_chg < 0 and (nat_chg + net_mig) > 0\npredicted = 0.2 + 1.0 * mig_rate\nresidual = actual_growth - predicted\nprint(f'Grid flat: {flat}')\nprint(f'Alamance migration rate: {mig_rate:.2f}% | Rescued by migration: {rescued}')\nprint(f'Actual: {actual_growth:.1f}% | Predicted: {predicted:.2f}% | Residual: {residual:.2f}%')",
        "expected_output": "Grid flat: [10, 20, 30, 40]\nAlamance migration rate: 8.04% | Rescued by migration: True\nActual: 7.9% | Predicted: 8.24% | Residual: -0.34%",
        "pitfall": "Treating a **population projection** (e.g., 2025–2030 forecast) as a guaranteed fact rather than a model based on assumptions, or assuming a strong linear slope (`migration → growth`) explains every county without checking residuals!",
        "rep": {
          "title": "Linear Regression Residual Rep",
          "prompt": "Given linear model predicted = intercept + slope * migration_rate, write calc_residual(actual_growth, migration_rate, intercept, slope) returning round(actual_growth - predicted, 2). Store calc_residual(7.9, 8.0, 0.2, 1.0) in 'residual'.",
          "starter": "def calc_residual(actual_growth, migration_rate, intercept, slope):\n    # TODO: compute predicted = intercept + slope * migration_rate, return round(actual_growth - predicted, 2)\n    pass\n\nassert calc_residual(5.2, 5.0, 0.2, 1.0) == 0.0\nresidual = \nprint(residual)",
          "test_var": "residual",
          "expected_val": -0.3,
          "title_es": "Repetición: Residuo de Regresión Lineal",
          "prompt_es": "Dado el modelo lineal predicted = intercept + slope * migration_rate, escribe calc_residual(actual_growth, migration_rate, intercept, slope) devolviendo round(actual_growth - predicted, 2). Guarda calc_residual(7.9, 8.0, 0.2, 1.0) en 'residual'."
        },
        "quiz": {
          "question": "In a nested loop `for r in range(3): for c in range(5):`, how many times does the inner loop body execute in total?",
          "options": [
            "8 times (3 + 5)",
            "15 times (3 × 5 — the inner loop completes all 5 iterations for each of the 3 outer rows)",
            "5 times (the outer loop is skipped)",
            "3 times (the inner loop runs once per row)"
          ],
          "answer": 1,
          "explanation": "For each single iteration of the outer loop (`r = 0, 1, 2`), the inner loop runs all 5 times (`c = 0..4`), executing `3 × 5 = 15` total times.",
          "question_es": "En un bucle anidado `for r in range(3): for c in range(5):`, ¿cuántas veces en total se ejecuta el cuerpo del bucle interno?",
          "options_es": [
            "8 veces (3 + 5)",
            "15 veces (3 × 5 — el bucle interno completa sus 5 iteraciones por cada una de las 3 filas externas)",
            "5 veces (el bucle externo se omite)",
            "3 veces (el bucle interno corre una vez por fila)"
          ],
          "explanation_es": "Por cada iteración del bucle externo (`r = 0, 1, 2`), el bucle interno se ejecuta 5 veces (`c = 0..4`), dando un total de `3 × 5 = 15` ejecuciones."
        },
        "title_es": "Bucles Anidados, Tasas Comparables, Análisis de Cuadrantes y Regresión Lineal (NC OSBM)",
        "why_es": "Una investigación real recorre el ciclo completo: cargar un CSV (o API), descomponer el cambio total en cambio natural vs. migración, ajustar un modelo de regresión simple y cuestionarlo inspeccionando sus residuos (excepciones).",
        "concept_es": "**Bucles anidados**: el bucle externo selecciona cada fila/grupo y el interno recorre sus elementos. **Descomposición demográfica**: `numeric_change = natural_change + net_migration`. **Análisis de cuadrantes**: graficar `natural_change_rate` vs `migration_rate` muestra qué condados con saldo natural negativo son rescatados por la migración. **Regresión lineal**: `predicted = intercept + slope * x`; el **residuo** `actual - predicted` revela casos atípicos. **Estimación** (pasado medido) ≠ **Proyección** (futuro modelado).",
        "pitfall_es": "¡Tratar una **proyección poblacional** (ej. 2025–2030) como un hecho garantizado en vez de un modelo basado en supuestos, o asumir que la recta de regresión explica todos los condados sin revisar los residuos!",
        "book_ref": {
          "gaddis_chapter": 4,
          "gaddis_section": "Ch 4 (4.7) & Ch 7 (Sections 7.9 & 7.11)",
          "title": "Nested Loops, Two-Dimensional Grids & Visualizing Data",
          "explanation": "Gaddis details how nested loops traverse two-dimensional rows and columns (Section 4.7 & 7.8) and how Matplotlib plots trends (Section 7.10). Module 11.2 applies these tools with pandas and NumPy (`np.polyfit`) to official NC OSBM county data.",
          "explanation_es": "Gaddis detalla cómo los bucles anidados recorren filas y columnas bidimensionales (Secciones 4.7 y 7.8) y cómo Matplotlib grafica tendencias (Sección 7.10). El Módulo 11.2 aplica estas herramientas con pandas y NumPy (`np.polyfit`) a datos oficiales de NC OSBM."
        },
        "breakdown": {
          "analogy": "Think of reading a movie theater seating chart (nested loop: outer loop = Row A, B, C; inner loop = Seat 1..5). And think of a linear regression line as a 'typical trend ruler'—residuals tell you which counties beat or trailed the ruler and deserve closer investigation.",
          "analogy_es": "Piensa en recorrer las butacas de un cine (bucle anidado: bucle externo = Fila A, B, C; interno = Asiento 1..5). Y piensa en una recta de regresión como una regla de tendencia típica: los residuos indican qué condados superaron o quedaron por debajo de la regla.",
          "steps": [
            "1. Get & Inspect Data: Load CSV snapshot (`pd.read_csv`) or API JSON (`requests.get().json()`); verify `.shape` and unit of analysis.",
            "2. Build Comparable Rates: Divide `natural_change` and `net_migration` by `pop_2020 * 100` so large and small counties compare fairly.",
            "3. Quadrant & Regression Model: Classify counties across 4 quadrants and fit `slope, intercept = np.polyfit(x, y, 1)`.",
            "4. Question the Model: Compute `residual = actual - predicted` to spot exceptions (e.g., high-birth military/young counties vs. high-retirement counties)."
          ],
          "steps_es": [
            "1. Obtener e Inspeccionar: Carga un CSV (`pd.read_csv`) o API JSON; verifica `.shape` y la unidad de análisis.",
            "2. Crear Tasas Comparables: Divide `natural_change` y `net_migration` por `pop_2020 * 100` para comparar condados grandes y pequeños.",
            "3. Cuadrantes y Regresión: Clasifica en 4 cuadrantes y ajusta `slope, intercept = np.polyfit(x, y, 1)`.",
            "4. Cuestionar el Modelo: Calcula `residual = actual - predicted` para descubrir excepciones que el modelo simple no explica."
          ]
        },
        "deep_dive": {
          "concept": "CSV Snapshots vs. Live REST APIs & Reproducible Analytics",
          "detail": "Analysts choose between downloaded snapshots (CSV/JSON) and live APIs (`requests.get`). A snapshot guarantees reproducibility—every teammate gets identical numbers when auditing your notebook—while APIs fetch up-to-the-minute records at the cost of network dependencies, API keys, rate limits, and schema drift.",
          "detail_es": "Los analistas eligen entre instantáneas descargadas (CSV/JSON) y APIs en vivo (`requests.get`). Una instantánea garantiza reproducibilidad exacta al auditar el cuaderno, mientras las APIs ofrecen datos al minuto a cambio de depender de red, claves de API y cambios de esquema."
        }
      }
    ]
  },
  {
    "num": 15,
    "code_module": "Module 12.1 & 12.2",
    "title": "Game Development: Game Loops, Physics & Mechanics",
    "icon": "🎮",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module12.1 & 12.2_Game_Dev / Pygame & State Loops",
    "desc": "How interactive games think under the hood: the repeating Game Loop (INPUT → UPDATE → RULES/COLLISION → DRAW), FPS timing, AABB rectangle collision, velocity & bounce, resource rules (lives), dynamic difficulty, and gravity physics.",
    "title_es": "Módulo 12.1 y 12.2: Desarrollo de Juegos — Bucle, Física y Mecánicas",
    "desc_es": "Cómo piensan los juegos interactivos por dentro: el Bucle de Juego repetitivo (ENTRADA → ACTUALIZACIÓN → REGLAS/COLISIÓN → DIBUJO), FPS, colisión de rectángulos AABB, velocidad y rebote, vidas, dificultad dinámica y física de gravedad.",
    "sections": [
      {
        "id": "15-1",
        "num": "15.1",
        "title": "How Games Think: Game State, The Game Loop, FPS & Rectangle Collision",
        "why": "Every video game—from Collect the Coins and Pong to massive 3D titles—runs on the exact same heartbeat: reading input, updating math state, checking collision rules, and redrawing the screen 60 times per second. Python powers both learning labs (Pygame) and real studio pipelines (automation, build tools, testing).",
        "concept": "The universal **Game Loop**: `while running:` executes **INPUT** (`pygame.event.get()`, `pygame.key.get_pressed()`) → **UPDATE STATE** (move positions using velocity) → **CHECK RULES / COLLISIONS** (`player.colliderect(coin)`, wall bounce `vx = -vx`) → **DRAW** (`screen.fill()`, `pygame.draw.rect()`, `pygame.display.flip()`) → **TIMING** (`clock.tick(60)` for 60 FPS). **Game State** is every value describing the game right now (`x, y, vx, vy, score, running`). A `pygame.Rect(x, y, w, h)` performs Axis-Aligned Bounding Box (AABB) overlap detection.",
        "code": "# Pure-Python simulation of a 5-frame Pygame Game Loop (Update -> Collision/Bounce -> Log)\ndef rects_collide(a, b):\n    return (a['x'] < b['x'] + b['w'] and a['x'] + a['w'] > b['x'] and\n            a['y'] < b['y'] + b['h'] and a['y'] + a['h'] > b['y'])\n\nball = {'x': 85, 'y': 20, 'w': 10, 'h': 10, 'vx': 10}\ncoin = {'x': 90, 'y': 20, 'w': 10, 'h': 10}\nwall_right = 100\n\nfor frame in range(1, 5):\n    ball['x'] += ball['vx']  # UPDATE\n    if ball['x'] + ball['w'] >= wall_right:\n        ball['vx'] = -ball['vx']  # RULE: edge reversal\n    hit = rects_collide(ball, coin)  # COLLISION\n    print(f'Frame {frame}: x={ball[\"x\"]}, vx={ball[\"vx\"]}, coin_hit={hit}')",
        "expected_output": "Frame 1: x=95, vx=-10, coin_hit=True\nFrame 2: x=85, vx=-10, coin_hit=True\nFrame 3: x=75, vx=-10, coin_hit=False\nFrame 4: x=65, vx=-10, coin_hit=False",
        "pitfall": "Forgetting to clear the screen (`screen.fill(...)`) at the start of each Draw step, leaving smeared ghost trails behind every moving object—or running without `clock.tick(60)`, causing the game to run at uncontrollable hardware speeds! Also remember: 'runs with no syntax error' does NOT mean the game rule is logically right.",
        "rep": {
          "title": "AABB Rectangle Collision Rep",
          "prompt": "Implement rects_collide(x1, y1, w1, h1, x2, y2, w2, h2) returning True if two rectangles overlap (x1 < x2 + w2 and x1 + w1 > x2 and y1 < y2 + h2 and y1 + h1 > y2), else False. Assert non-overlapping boxes return False. Store rects_collide(10, 10, 30, 30, 25, 25, 30, 30) in 'collided'.",
          "starter": "def rects_collide(x1, y1, w1, h1, x2, y2, w2, h2):\n    # TODO: return True if the two AABB rectangles overlap, else False\n    pass\n\nassert rects_collide(0, 0, 10, 10, 20, 20, 10, 10) is False\nassert rects_collide(0, 0, 10, 10, 5, 5, 10, 10) is True\ncollided = \nprint(collided)",
          "test_var": "collided",
          "expected_val": "True",
          "title_es": "Repetición: Colisión de Rectángulos (AABB)",
          "prompt_es": "Implementa rects_collide(x1, y1, w1, h1, x2, y2, w2, h2) devolviendo True si los dos rectángulos se superponen (x1 < x2 + w2 and x1 + w1 > x2 and y1 < y2 + h2 and y1 + h1 > y2), si no False. Verifica que cajas separadas devuelvan False. Guarda rects_collide(10, 10, 30, 30, 25, 25, 30, 30) en 'collided'."
        },
        "quiz": {
          "question": "In the standard game loop (`INPUT → UPDATE → RULES/COLLISION → DRAW`), why does reversing velocity (`vx = -vx`) make a ball bounce off a wall?",
          "options": [
            "It resets the ball back to coordinate `(0, 0)`",
            "Movement is repeated math (`x += vx` every frame), so flipping the sign of `vx` reverses the direction added to `x` on every subsequent frame",
            "Pygame deletes the ball and creates a reversed copy",
            "It pauses `clock.tick(60)`"
          ],
          "answer": 1,
          "explanation": "Because every frame adds `vx` to `x`, multiplying `vx` by `-1` changes positive rightward motion (`+5` px/frame) into negative leftward motion (`-5` px/frame) smoothly without teleporting the ball.",
          "question_es": "En el bucle de juego estándar (`ENTRADA → ACTUALIZACIÓN → REGLAS/COLISIÓN → DIBUJO`), ¿por qué invertir la velocidad (`vx = -vx`) hace rebotar una pelota en la pared?",
          "options_es": [
            "Reinicia la pelota a la coordenada `(0, 0)`",
            "El movimiento es matemática repetida (`x += vx` en cada fotograma), así que invertir el signo de `vx` cambia la dirección sumada a `x` en los siguientes fotogramas",
            "Pygame elimina la pelota y crea una copia invertida",
            "Pausa `clock.tick(60)`"
          ],
          "explanation_es": "Como cada fotograma suma `vx` a `x`, cambiar el signo de `vx` convierte el avance a la derecha (`+5`) en retroceso a la izquierda (`-5`) de manera fluida."
        },
        "title_es": "Cómo Piensan los Juegos: Estado, Bucle de Juego, FPS y Colisión de Rectángulos",
        "why_es": "Todo videojuego—desde Collect the Coins y Pong hasta títulos 3D—funciona con el mismo latido: leer entradas, actualizar el estado matemático, revisar colisiones y redibujar la pantalla 60 veces por segundo. Python impulsa laboratorios de aprendizaje (Pygame) y herramientas reales de estudios (pipelines, automatización y pruebas).",
        "concept_es": "El **Bucle de Juego** universal: `while running:` ejecuta **ENTRADA** (`pygame.event.get()`, `pygame.key.get_pressed()`) → **ACTUALIZACIÓN** (mover posiciones con velocidad) → **REGLAS / COLISIONES** (`player.colliderect(coin)`, rebote `vx = -vx`) → **DIBUJO** (`screen.fill()`, `pygame.display.flip()`) → **TIEMPO** (`clock.tick(60)` a 60 FPS). El **Estado del Juego** abarca cada dato vivo (`x, y, vx, vy, score, running`). `pygame.Rect(x, y, w, h)` usa colisión AABB.",
        "pitfall_es": "¡Olvidar limpiar la pantalla (`screen.fill(...)`) al inicio de cada dibujo dejando estelas fantasma, o no usar `clock.tick(60)` haciendo que el juego corra sin control! Y recuerda: 'corre sin errores de sintaxis' NO significa que la lógica del juego sea correcta.",
        "book_ref": {
          "gaddis_chapter": 4,
          "gaddis_section": "Ch 4 (4.2), Ch 3 (3.5) & Ch 10 (10.2)",
          "title": "While Loops, Compound Conditions & Stateful Game Entities",
          "explanation": "Gaddis establishes condition-controlled while loops, compound boolean checks, and class-based object state. Pygame unites all three inside a real-time frame loop where each entity tracks its own position, velocity, and collision bounding box.",
          "explanation_es": "Gaddis establece bucles while controlados por condición, expresiones booleanas compuestas y estado en clases. Pygame reúne los tres elementos dentro de un bucle en tiempo real donde cada entidad controla su posición, velocidad y caja de colisión."
        },
        "breakdown": {
          "analogy": "Think of a flipbook cartoon. Each page is one **frame** (`clock.tick(60)` flips 60 pages per second). Moving the drawing 5 pixels to the right on every page creates the illusion of smooth motion—game movement is simply repeated arithmetic.",
          "analogy_es": "Piensa en un folioscopio animado (flipbook). Cada página es un **fotograma** (`clock.tick(60)` pasa 60 páginas por segundo). Desplazar el dibujo 5 píxeles en cada página crea la ilusión de movimiento fluido: mover un personaje es simplemente aritmética repetida.",
          "steps": [
            "1. Setup (Before Loop): Initialize window, clock, starting coordinates, velocities, and `running = True`.",
            "2. INPUT: Poll events (`QUIT`, key presses) to see what the player is doing right now.",
            "3. UPDATE & RULES: Add velocity to position (`x += vx`), bounce at edges, and test `player.colliderect(target)`.",
            "4. DRAW & TICK: Wipe screen (`screen.fill`), draw updated shapes, flip buffer (`pygame.display.flip`), and pace with `clock.tick(60)`."
          ],
          "steps_es": [
            "1. Configuración (Antes del Bucle): Inicializa ventana, reloj, coordenadas iniciales, velocidades y `running = True`.",
            "2. ENTRADA: Lee eventos (`QUIT`, teclas presionadas) para saber qué hace el jugador.",
            "3. ACTUALIZACIÓN Y REGLAS: Suma velocidad a la posición (`x += vx`), rebota en bordes y comprueba `colliderect`.",
            "4. DIBUJO Y RELOJ: Limpia pantalla (`screen.fill`), dibuja formas, muestra el fotograma (`flip`) y regula con `clock.tick(60)`."
          ]
        },
        "deep_dive": {
          "concept": "Hitboxes vs. Sprites & Double Buffering (`pygame.display.flip()`)",
          "detail": "Even when a game renders a detailed spaceship or coin sprite, the engine checks collisions against invisible `pygame.Rect` hitboxes because 4 integer comparisons run in nanoseconds! Likewise, `pygame.display.flip()` implements double buffering: shapes are drawn onto a hidden back buffer first and swapped to the monitor in one instant so the player never sees half-drawn flickering frames.",
          "detail_es": "Incluso cuando un juego dibuja naves o personajes detallados, el motor comprueba colisiones usando cajas invisibles `pygame.Rect` porque 4 comparaciones enteras tardan nanosegundos. Además, `pygame.display.flip()` aplica doble búfer: dibuja en memoria oculta y muestra el cuadro completo de golpe para evitar parpadeos."
        }
      },
      {
        "id": "15-2",
        "num": "15.2",
        "title": "Changing the Rules: Lives, Dynamic Difficulty & Gravity Physics",
        "why": "Reading an existing game is step one—designing new mechanics (lives, escalating challenge, gravity) is how developers turn a static demo into a real playable game. Understanding position vs. velocity lets you simulate realistic jumping and falling like Flappy Bird.",
        "concept": "**Resource State**: initialize `lives = 3` BEFORE the game loop; inside the loop decrement on miss (`lives -= 1`) and transition (`if lives <= 0: game_over = True`). **Dynamic Difficulty**: escalate speed or spawn rate as score rises (`if score >= 10: fall_speed = 8`), always capping the maximum so the game remains fair. **Direct Position vs. Gravity Physics**: Catch the Stars uses constant speed (`y += fall_speed`), while Flappy Bird changes **velocity** via gravity (`vy += gravity; y += vy`), and a flap key resets velocity upward (`vy = -8`).",
        "code": "# Gravity Physics Simulation (Flappy Bird style) + Lives & Difficulty Rules\ny, vy, gravity = 100, 0, 2\nfor frame in range(1, 5):\n    if frame == 3:\n        vy = -6  # Player pressed FLAP!\n    vy += gravity\n    y += vy\n    print(f'Frame {frame}: vy={vy:>2}, y={y}')\n\nlives = 3\nfor missed in [True, False, True, True]:\n    if missed:\n        lives -= 1\ngame_over = lives <= 0\nprint(f'Lives left: {lives} | Game Over: {game_over}')",
        "expected_output": "Frame 1: vy= 2, y=102\nFrame 2: vy= 4, y=106\nFrame 3: vy=-4, y=102\nFrame 4: vy=-2, y=100\nLives left: 0 | Game Over: True",
        "pitfall": "Initializing `lives = 3` INSIDE the `while running:` loop! That resets lives back to 3 sixty times per second so the player can never lose. Also remember to test edge cases after every single mechanic change—never modify five mechanics at once without testing.",
        "rep": {
          "title": "Gravity Physics Velocity Accumulator Rep",
          "prompt": "Write simulate_fall(y, vy, gravity, frames) that repeats `frames` times: add gravity to vy (`vy += gravity`), then add vy to y (`y += vy`), and return the final y. Assert simulate_fall(0, 0, 2, 1) == 2 and simulate_fall(0, 0, 2, 2) == 6. Store simulate_fall(10, 0, 2, 3) in 'final_y'.",
          "starter": "def simulate_fall(y, vy, gravity, frames):\n    # TODO: loop `frames` times updating vy += gravity, then y += vy; return y\n    pass\n\nassert simulate_fall(0, 0, 2, 1) == 2\nassert simulate_fall(0, 0, 2, 2) == 6\nfinal_y = \nprint(final_y)",
          "test_var": "final_y",
          "expected_val": 22,
          "title_es": "Repetición: Acumulador de Física de Gravedad",
          "prompt_es": "Escribe simulate_fall(y, vy, gravity, frames) que repita `frames` veces: suma gravity a vy (`vy += gravity`), luego suma vy a y (`y += vy`) y retorna y. Verifica simulate_fall(0, 0, 2, 1) == 2 y simulate_fall(0, 0, 2, 2) == 6. Guarda simulate_fall(10, 0, 2, 3) en 'final_y'."
        },
        "quiz": {
          "question": "In a game like Flappy Bird, what is the key difference between changing position directly (`y += 5`) versus using velocity + gravity (`vy += gravity; y += vy`)?",
          "options": [
            "They produce identical constant-speed movement",
            "Direct position changes move at constant speed, whereas gravity changes velocity over time—creating smooth acceleration while falling and an arc when jumping",
            "Gravity only moves objects horizontally along the x-axis",
            "Velocity disables collision detection"
          ],
          "answer": 1,
          "explanation": "With constant `y += 5`, an object falls at the exact same speed forever. Adding `gravity` to `vy` each frame creates realistic acceleration downward and a natural parabolic arc when a jump sets `vy` negative.",
          "question_es": "En un juego como Flappy Bird, ¿cuál es la diferencia clave entre cambiar la posición directamente (`y += 5`) frente a usar velocidad + gravedad (`vy += gravity; y += vy`)?",
          "options_es": [
            "Producen exactamente el mismo movimiento a velocidad constante",
            "Cambiar la posición directamente mueve a velocidad constante, mientras la gravedad altera la velocidad con el tiempo creando aceleración al caer y un arco suave al saltar",
            "La gravedad solo mueve objetos en el eje x",
            "La velocidad desactiva las colisiones"
          ],
          "explanation_es": "Con `y += 5` el objeto cae siempre igual. Sumar `gravity` a `vy` en cada fotograma genera aceleración real hacia abajo y un arco parabólico natural al saltar con `vy` negativa."
        },
        "title_es": "Cambiar las Reglas: Vidas, Dificultad Dinámica y Física de Gravedad",
        "why_es": "Leer un juego existente es el primer paso; diseñar mecánicas nuevas (vidas, dificultad progresiva, gravedad) convierte una demo en un juego real. Distinguir posición de velocidad permite simular saltos y caídas realistas como en Flappy Bird.",
        "concept_es": "**Estado de recursos**: inicializa `lives = 3` ANTES del bucle; dentro del bucle resta al fallar (`lives -= 1`) y cambia estado (`if lives <= 0: game_over = True`). **Dificultad dinámica**: aumenta la velocidad al subir el puntaje (`if score >= 10: fall_speed = 8`) respetando un tope justo. **Posición vs Gravedad**: Catch the Stars usa velocidad fija (`y += fall_speed`), mientras Flappy Bird actualiza la **velocidad** por gravedad (`vy += gravity; y += vy`) y saltar reinicia `vy = -8`.",
        "pitfall_es": "¡Inicializar `lives = 3` DENTRO del bucle `while running:`! Eso reinicia las vidas a 3 sesenta veces por segundo haciendo imposible perder. Además, haz un solo cambio de mecánica a la vez y prueba sus casos límite.",
        "book_ref": {
          "gaddis_chapter": 4,
          "gaddis_section": "Ch 3 (3.4), Ch 4 (4.4) & Ch 5 (5.8)",
          "title": "State Transitions, Running Accumulators & Incremental Testing",
          "explanation": "Gaddis shows how accumulator variables update state across loop iterations (Section 4.4) and how `if-elif-else` chains select tiered rules (Section 3.2). Game physics applies two coupled accumulators—velocity accumulating gravity, and position accumulating velocity.",
          "explanation_es": "Gaddis explica cómo los acumuladores actualizan el estado en cada iteración (Sección 4.4) y cómo las cadenas `if-elif-else` aplican reglas escalonadas (Sección 3.2). La física de juegos acopla dos acumuladores: velocidad acumulando gravedad y posición acumulando velocidad."
        },
        "breakdown": {
          "analogy": "Think of tossing a ball straight up in the air. Your hand gives it an upward kick (negative `vy` on a computer screen where y grows downward). Gravity pulls down every split second, slowing its rise to zero before accelerating it faster and faster back down.",
          "analogy_es": "Piensa en lanzar una pelota hacia arriba. Tu mano le da un impulso inicial (`vy` negativa en pantalla donde y crece hacia abajo). La gravedad tira hacia abajo cada instante, frenando la subida hasta cero y luego acelerando la caída cada vez más rápido.",
          "steps": [
            "1. Plan Before Editing: Write down the new state variable (`lives`), what triggers changes (`star_is_missed`), and where it lives (setup vs loop).",
            "2. Guard State Transitions: Check `if lives <= 0: game_over = True` and prevent negative lives or unplayable infinite speeds.",
            "3. Euler Integration (Physics): Update velocity first (`vy += gravity`), then update position (`y += vy`) every frame.",
            "4. Controlled Testing: Test original game → change ONE rule → predict result → run normal & edge cases."
          ],
          "steps_es": [
            "1. Planear Antes de Editar: Define la nueva variable (`lives`), qué la cambia (`star_is_missed`) y dónde vive (inicio vs bucle).",
            "2. Proteger Transiciones: Comprueba `if lives <= 0: game_over = True` y evita velocidades imposibles de jugar.",
            "3. Física Paso a Paso: Actualiza primero la velocidad (`vy += gravity`) y luego la posición (`y += vy`) en cada cuadro.",
            "4. Prueba Controlada: Prueba el juego base → cambia UNA regla → predice → prueba casos normales y límite."
          ]
        },
        "deep_dive": {
          "concept": "Semi-Implicit Euler Integration & Frame-Rate Independence",
          "detail": "Updating `vy += gravity` BEFORE `y += vy` is known in physics engines as Semi-Implicit (Symplectic) Euler integration—it stays much more numerically stable in games than updating position first. In production engines (Unity, Unreal, Godot), developers also multiply velocity by `dt` (delta time since last frame) so physics runs identically on 60Hz and 144Hz monitors.",
          "detail_es": "Actualizar `vy += gravity` ANTES de `y += vy` se llama integración de Euler semi-implícita en motores físicos y es mucho más estable numéricamente. En motores profesionales (Unity, Unreal, Godot), también se multiplica por `dt` (tiempo entre cuadros) para que la física sea idéntica en monitores de 60Hz y 144Hz."
        }
      }
    ]
  },
  {
    "num": 16,
    "code_module": "Module 13.1 & 13.2",
    "title": "Software Development: Event-Driven GUIs & Full CRUD",
    "icon": "🖥️",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module13.1 & 13.2_software_dev / Tony Gaddis (6th Ed.) Ch 13 (GUI)",
    "desc": "From console scripts to interactive desktop software: event-driven Tkinter architecture (widgets, callbacks, mainloop), building a Game Backlog Manager with complete CRUD (Create, Read, Update, Delete), non-destructive search/filtering, and disciplined AI-assisted development.",
    "title_es": "Módulo 13.1 y 13.2: Desarrollo de Software — GUIs Orientadas a Eventos y CRUD Completo",
    "desc_es": "De scripts de consola a software interactivo de escritorio: arquitectura orientada a eventos en Tkinter (widgets, callbacks, mainloop), gestor de videojuegos con CRUD completo (Crear, Leer, Actualizar, Eliminar), filtrado no destructivo y desarrollo asistido por IA con rigor.",
    "sections": [
      {
        "id": "16-1",
        "num": "16.1",
        "title": "Event-Driven Architecture, Tkinter Widgets & Callbacks",
        "why": "Real users don't want to answer sequential `input()` prompts in a black terminal—they click buttons, pick dropdowns, and type into forms in any order. Event-driven GUIs invert control: your program builds widgets, wires callback functions, and waits inside `mainloop()` for user events.",
        "concept": "**Console flow**: `input() → logic → print()`. **GUI flow**: `user event → callback function → read widget/state → validate & run logic → update UI`. **Tkinter Toolbox**: `tk.Tk()` (root window), `Label` (text), `Entry` (1-line input), `Button(command=callback)` (action trigger), `Listbox` (selectable list), `ttk.Combobox` (dropdown), `pack()` / `grid()` (layout), `messagebox.showwarning()` (alerts), and `root.mainloop()` (event loop). Always validate user input with `.strip()` before storing it in application state.",
        "code": "# Pure-Python simulation of Game Backlog Manager v0.1 (Tkinter Create + Read callback)\ngames = []  # Application state\nlistbox_display = []  # Mirrors tk.Listbox UI\n\ndef add_game_callback(raw_title, platform, status):\n    title = raw_title.strip()\n    if not title:\n        return 'WARN: Missing title'\n    record = {'title': title, 'platform': platform, 'status': status}\n    games.append(record)\n    listbox_display.append(f'{title} | {platform} | {status}')\n    return 'ADDED'\n\nprint(add_game_callback('   ', 'PC', 'Playing'))\nprint(add_game_callback('  Hades  ', 'PC', 'Playing'))\nprint('Listbox UI:', listbox_display)",
        "expected_output": "WARN: Missing title\nADDED\nListbox UI: ['Hades | PC | Playing']",
        "pitfall": "Writing `tk.Button(root, text='Add', command=add_game())` with parentheses! Adding `()` calls `add_game` IMMEDIATELY when building the window and passes its return value (`None`) to `command`, so clicking the button later does nothing. Always pass the function reference without parentheses: `command=add_game`.",
        "rep": {
          "title": "GUI Callback Validation (Create) Rep",
          "prompt": "Write add_game(games, title, platform, status) that strips whitespace from title. If empty, return False without appending; otherwise append {'title': clean_title, 'platform': platform, 'status': status} to games and return True. Add '  Hades  ', '   ', and 'Portal'. Store len(games) in 'added_count'.",
          "starter": "def add_game(games, title, platform, status):\n    # TODO: strip title; reject blanks (return False); else append dict and return True\n    pass\n\ngames = []\nassert add_game(games, '  Hades  ', 'PC', 'Playing') is True\nassert add_game(games, '   ', 'Switch', 'Want to Play') is False\nassert add_game(games, 'Portal', 'PC', 'Finished') is True\nadded_count = \nprint(added_count)",
          "test_var": "added_count",
          "expected_val": 2,
          "title_es": "Repetición: Validación de Callback GUI (Crear)",
          "prompt_es": "Escribe add_game(games, title, platform, status) que limpie espacios en title. Si queda vacío devuelve False sin agregar; si no agrega {'title': clean_title, 'platform': platform, 'status': status} a games y devuelve True. Agrega '  Hades  ', '   ' y 'Portal'. Guarda len(games) en 'added_count'."
        },
        "quiz": {
          "question": "Why must you write `tk.Button(root, text='Add Game', command=add_game)` WITHOUT parentheses after `add_game`?",
          "options": [
            "Tkinter does not support calling functions",
            "Without parentheses you pass the function reference as a callback to run WHEN clicked; with `()` Python executes it immediately during setup and assigns `None` to `command`",
            "Parentheses cause a SyntaxError in Python 3.12",
            "Callbacks can only be written inside `mainloop()`"
          ],
          "answer": 1,
          "explanation": "In Python, functions are first-class objects. `command=add_game` hands Tkinter the function object to invoke later when the user clicks the button.",
          "question_es": "¿Por qué debes escribir `tk.Button(root, text='Add Game', command=add_game)` SIN paréntesis después de `add_game`?",
          "options_es": [
            "Tkinter no permite ejecutar funciones",
            "Sin paréntesis pasas la referencia de la función como callback para ejecutarse AL hacer clic; con `()` Python la ejecuta de inmediato al construir la ventana y asigna `None`",
            "Los paréntesis producen SyntaxError en Python 3.12",
            "Los callbacks solo pueden declararse dentro de `mainloop()`"
          ],
          "explanation_es": "En Python las funciones son objetos de primera clase. `command=add_game` entrega a Tkinter la función para llamarla únicamente cuando el usuario presiona el botón."
        },
        "title_es": "Arquitectura Orientada a Eventos, Widgets Tkinter y Callbacks",
        "why_es": "Los usuarios reales no desean responder preguntas secuenciales con `input()` en una terminal negra: hacen clic en botones, eligen listas desplegables y llenan formularios en cualquier orden. Las GUIs orientadas a eventos invierten el control: creas widgets, conectas callbacks y esperas eventos en `mainloop()`.",
        "concept_es": "**Flujo consola**: `input() → lógica → print()`. **Flujo GUI**: `evento de usuario → callback → leer widgets/estado → validar y ejecutar lógica → actualizar interfaz`. **Caja Tkinter**: `tk.Tk()` (ventana), `Label`, `Entry`, `Button(command=callback)`, `Listbox`, `ttk.Combobox`, `pack()`/`grid()`, `messagebox` y `root.mainloop()`. Valida siempre las entradas con `.strip()` antes de guardarlas en el estado.",
        "pitfall_es": "¡Escribir `tk.Button(root, text='Add', command=add_game())` con paréntesis! Los paréntesis ejecutan `add_game` AL INSTANTE al construir la ventana y dejan `command=None`, así que el botón nunca hará nada al presionarlo. Pasa siempre la referencia sin paréntesis: `command=add_game`.",
        "book_ref": {
          "gaddis_chapter": 13,
          "gaddis_section": "Sections 13.1 – 13.6",
          "title": "Graphical User Interfaces with Tkinter, Widgets & Callbacks",
          "explanation": "Gaddis Chapter 13 introduces event-driven programming with `tkinter`, constructing a root window, organizing widgets with `pack()` and `grid()`, reading `Entry` inputs, wiring `Button` callbacks, displaying `messagebox` alerts, and starting `mainloop()`.",
          "explanation_es": "El Capítulo 13 de Gaddis introduce la programación orientada a eventos con `tkinter`, creando ventanas raíz, organizando widgets con `pack()` y `grid()`, leyendo campos `Entry`, conectando callbacks en `Button`, alertas `messagebox` y el bucle `mainloop()`."
        },
        "breakdown": {
          "analogy": "Think of a restaurant call button on your table. You don't stand in the kitchen waiting step-by-step. You press the button (user event), which triggers the server (callback function) to check your request, update the order ticket (state), and bring your food (UI update).",
          "analogy_es": "Piensa en un timbre de mesa en un restaurante. No haces fila en la cocina paso a paso. Presionas el botón (evento), lo que activa al mesero (callback) para leer tu pedido, actualizar la comanda (estado) y traerte el plato (actualización de UI).",
          "steps": [
            "1. Create Root Window: `root = tk.Tk()` initializes the OS window and event queue.",
            "2. Build & Place Widgets: Instantiate `Label`, `Entry`, `Combobox`, `Button`, `Listbox` and arrange via `.grid(row=..., column=...)`.",
            "3. Wire Callback: Bind `command=add_game` (no `()`) to validate `.strip()`, append to `games`, and insert into `game_list`.",
            "4. Start Event Loop: Call `root.mainloop()` so the window stays alive listening for clicks and keystrokes."
          ],
          "steps_es": [
            "1. Ventana Raíz: `root = tk.Tk()` inicializa la ventana y la cola de eventos.",
            "2. Construir Widgets: Crea `Label`, `Entry`, `Combobox`, `Button`, `Listbox` y ubícalos con `.grid(row=..., column=...)`.",
            "3. Conectar Callback: Enlaza `command=add_game` (sin `()`) para validar `.strip()`, agregar a `games` y mostrar en `game_list`.",
            "4. Iniciar Bucle: Llama `root.mainloop()` para que la app permanezca activa esperando eventos."
          ]
        },
        "deep_dive": {
          "concept": "Inversion of Control (IoC) & Single-Threaded GUI Event Loops",
          "detail": "In console scripts, YOUR code controls the clock (`input()` blocks until Enter). In GUI frameworks (Tkinter, React, iOS UIKit, Android), the framework owns the event loop (`mainloop()`). This is Inversion of Control: the framework calls YOUR callbacks when events fire. That is also why long blocking loops inside a callback freeze the entire window!",
          "detail_es": "En scripts de consola, TU código controla el flujo. En frameworks GUI (Tkinter, React, UIKit), el framework controla el bucle de eventos (`mainloop()`): esto se llama Inversión de Control. El framework invoca tus callbacks cuando ocurren eventos—por eso un bucle largo dentro de un callback congela toda la ventana."
        }
      },
      {
        "id": "16-2",
        "num": "16.2",
        "title": "Prototype to Product: Complete CRUD, Non-Destructive Filtering & AI Review Discipline",
        "why": "A v0.1 prototype that only adds items isn't a finished product—users need to edit mistakes, delete entries safely, and search/filter without wiping out their data. Turning a prototype into reliable software requires full CRUD, defensive selection guards, and disciplined review of any AI-generated code.",
        "concept": "**CRUD** = **C**reate (add), **R**ead (view/search/filter), **U**pdate (modify existing record by index), **D**elete (`games.pop(index)`). **Defensive Selection Guard**: always check `selected = game_list.curselection(); if not selected: return` so clicking Update/Delete with nothing selected never crashes! **Data vs. Display**: filtering (`matches = [g for g in games if g['status'] == 'Playing']`) updates the UI view (`refresh_list(matches)`) WITHOUT modifying the master `games` list. **AI Discipline**: fast prototype ≠ finished product—request small scoped edits, read every line, and verify edge cases yourself. As apps grow, group state + callbacks inside `class GameTrackerApp`.",
        "code": "# Complete CRUD State + Non-Destructive Filtering (Data vs. Display)\ngames = [\n    {'title': 'Hades', 'platform': 'PC', 'status': 'Playing'},\n    {'title': 'Portal', 'platform': 'PC', 'status': 'Finished'},\n    {'title': 'Zelda', 'platform': 'Switch', 'status': 'Playing'},\n]\n\n# UPDATE record 0 safely\ngames[0]['status'] = 'Finished'\n\n# NON-DESTRUCTIVE FILTER (view changes, master list stays intact!)\nplaying_view = [g['title'] for g in games if g['status'] == 'Playing']\nprint('Filtered view (Playing):', playing_view)\nprint('Master data count intact:', len(games))",
        "expected_output": "Filtered view (Playing): ['Zelda']\nMaster data count intact: 3",
        "pitfall": "Overwriting the master list during a filter (`games = [g for g in games if ...]`)! That permanently destroys every non-matching record so clicking 'Show All' can never bring them back. Also beware updating `games` in RAM without calling `refresh_list()`, leaving the screen out of sync with the data.",
        "rep": {
          "title": "Non-Destructive CRUD Filter Rep",
          "prompt": "Write filter_by_status(games, target_status) that returns a list of game 'title' strings where g['status'] == target_status WITHOUT modifying the original games list. Store filter_by_status(games, 'Playing') in 'filtered_titles'.",
          "starter": "def filter_by_status(games, target_status):\n    # TODO: return list of titles matching target_status without mutating games\n    pass\n\ngames = [\n    {'title': 'Hades', 'status': 'Playing'},\n    {'title': 'Portal', 'status': 'Finished'},\n    {'title': 'Zelda', 'status': 'Playing'},\n]\nfiltered_titles = \nassert len(games) == 3, 'Master list must remain intact!'\nprint(filtered_titles)",
          "test_var": "filtered_titles",
          "expected_val": "['Hades', 'Zelda']",
          "title_es": "Repetición: Filtrado CRUD No Destructivo",
          "prompt_es": "Escribe filter_by_status(games, target_status) que devuelva una lista con los títulos ('title') donde g['status'] == target_status SIN modificar la lista original games. Guarda filter_by_status(games, 'Playing') en 'filtered_titles'."
        },
        "quiz": {
          "question": "Why should a Search or Filter button pass a temporary `matches` list to `refresh_list(matches)` instead of reassigning the master `games` list?",
          "options": [
            "Python lists cannot be reassigned inside functions",
            "Reassigning `games` permanently erases the hidden records; keeping master data separate from the displayed view lets the user switch back to 'Show All' safely",
            "Filtering makes the Listbox font larger",
            "Tkinter automatically deletes filtered dictionaries"
          ],
          "answer": 1,
          "explanation": "Separating authoritative application data (`games`) from the rendered view (`matches`) ensures filtering is non-destructive and reversible.",
          "question_es": "¿Por qué un botón de Búsqueda o Filtro debe pasar una lista temporal `matches` a `refresh_list(matches)` en lugar de sobrescribir la lista maestra `games`?",
          "options_es": [
            "Las listas en Python no pueden reasignarse dentro de funciones",
            "Sobrescribir `games` borra permanentemente los registros ocultos; separar los datos maestros de la vista permite volver a 'Ver Todos' sin perder nada",
            "Filtrar aumenta el tamaño de fuente del Listbox",
            "Tkinter elimina automáticamente los diccionarios filtrados"
          ],
          "explanation_es": "Separar la fuente de verdad (`games`) de la vista filtrada (`matches`) garantiza que filtrar sea no destructivo y reversible."
        },
        "title_es": "De Prototipo a Producto: CRUD Completo, Filtrado No Destructivo y Disciplina con IA",
        "why_es": "Un prototipo v0.1 que solo agrega registros no es un producto terminado: los usuarios necesitan editar errores, borrar con seguridad y filtrar sin perder sus datos. Convertir un prototipo en software confiable exige CRUD completo, guardas defensivas y revisión crítica del código asistido por IA.",
        "concept_es": "**CRUD** = **C**rear (agregar), **L**eer (ver/filtrar), **A**ctualizar (modificar por índice), **B**orrar (`games.pop(index)`). **Guarda defensiva**: comprueba siempre `selected = game_list.curselection(); if not selected: return` para evitar caídas si no hay selección. **Datos vs. Vista**: filtrar (`[g for g in games if ...]`) cambia lo mostrado con `refresh_list(matches)` SIN borrar la lista maestra `games`. **Disciplina con IA**: prototipo rápido ≠ producto terminado; pide cambios pequeños, lee cada línea y prueba casos límite.",
        "pitfall_es": "¡Sobrescribir la lista maestra al filtrar (`games = [g for g in games if ...]`)! Eso borra para siempre los registros ocultos y 'Mostrar Todos' ya no podrá recuperarlos. También evita modificar `games` sin llamar a `refresh_list()`, dejando la pantalla desincronizada.",
        "book_ref": {
          "gaddis_chapter": 13,
          "gaddis_section": "Sections 13.7 – 13.9 & 10.2",
          "title": "Listbox Selection, Application State & OOP GUI Architecture",
          "explanation": "Gaddis covers Listbox selection events (`curselection()`), updating widgets dynamically, and encapsulating GUI state and methods inside an application class (`class GameTrackerApp`) as projects grow beyond simple scripts.",
          "explanation_es": "Gaddis cubre la selección en Listbox (`curselection()`), la actualización dinámica de widgets y la encapsulación de estado y callbacks dentro de una clase de aplicación (`class GameTrackerApp`) cuando el proyecto crece."
        },
        "breakdown": {
          "analogy": "Think of putting colored sunglasses on while looking at a bookshelf. The sunglasses filter what you see right now (the Display View), without throwing any books off the actual shelf (the Master Data).",
          "analogy_es": "Piensa en ponerte gafas de filtro mientras miras un librero. Las gafas filtran lo que ves en ese instante (la Vista), sin tirar ningún libro fuera del estante real (los Datos Maestros).",
          "steps": [
            "1. Guard Selection: Always check `if not selected:` before indexing `selected[0]` on Update or Delete.",
            "2. Mutate Authoritative State: Update `games[index][...]` or remove with `games.pop(index)`.",
            "3. Refresh UI from State: Call `refresh_list()` so the Listbox always reflects ground truth.",
            "4. Non-Destructive Read & Edge Testing: Filter into a new list, test empty/whitespace/no-selection edge cases, and review any AI diff line by line."
          ],
          "steps_es": [
            "1. Proteger Selección: Comprueba siempre `if not selected:` antes de usar `selected[0]` en Actualizar o Eliminar.",
            "2. Mutar Estado Maestro: Actualiza `games[index][...]` o elimina con `games.pop(index)`.",
            "3. Refrescar la UI: Llama a `refresh_list()` para que el Listbox muestre siempre el estado real.",
            "4. Filtrado No Destructivo y Pruebas: Filtra en una nueva lista, prueba entradas vacías y sin selección, y revisa cada cambio sugerido por IA."
          ]
        },
        "deep_dive": {
          "concept": "Model-View Separation & Scaling from Global Functions to `class GameTrackerApp`",
          "detail": "In real software engineering (MVC / MVVM / React), the single golden rule of UI reliability is 'Single Source of Truth': data lives in the Model (`games`), and the View (`refresh_list`) is strictly a pure render of that data. When a Tkinter app grows past 4–5 callbacks, wrapping `self.games` and methods inside `class GameTrackerApp` eliminates fragile global variables.",
          "detail_es": "En ingeniería de software profesional (MVC / MVVM / React), la regla de oro es la 'Fuente Única de Verdad': los datos viven en el Modelo (`games`) y la Vista (`refresh_list`) es una proyección de esos datos. Al crecer la app, agrupar `self.games` y métodos en `class GameTrackerApp` elimina variables globales frágiles."
        }
      }
    ]
  },
  {
    "num": 17,
    "code_module": "Module 14.1",
    "title": "Introduction to Algorithms: Search, Sort, Big-O & Recursion",
    "icon": "🧩",
    "prof_source": "Prof. Jade Cao (CCCC) — Lecture_Module14.1_Algorithm.ipynb / Tony Gaddis (6th Ed.) Ch 7 & Ch 12 (Recursion)",
    "desc": "Classical computer science foundations: Linear vs. Binary Search, Bubble vs. Selection Sort, step-counting and Big-O growth intuition (O(1), O(log n), O(n), O(n²)), and Recursion vs. Iteration with base cases and recursive steps.",
    "title_es": "Módulo 14.1: Introducción a Algoritmos — Búsqueda, Ordenamiento, Big-O y Recursión",
    "desc_es": "Fundamentos clásicos de ciencias de la computación: Búsqueda Lineal vs. Binaria, Ordenamiento Burbuja vs. Selección, conteo de pasos e intuición Big-O (O(1), O(log n), O(n), O(n²)), y Recursión vs. Iteración con casos base y paso recursivo.",
    "sections": [
      {
        "id": "17-1",
        "num": "17.1",
        "title": "Searching & Sorting Algorithms (Linear, Binary, Bubble & Selection)",
        "why": "Two programs can produce the exact same answer while one takes 1 second and the other takes 10 hours. Studying classic searching and sorting algorithms trains you to trace step-by-step strategies, spot preconditions (like sorted data for binary search), and compare different approaches to the same problem.",
        "concept": "**Linear Search**: checks items one by one from start to finish; works on ANY list (sorted or unsorted). **Binary Search**: requires a **sorted** list! Computes `middle = (low + high) // 2` and eliminates HALF the remaining items every step. **Bubble Sort**: repeatedly compares adjacent neighbors and swaps out-of-order pairs so larger values 'bubble' toward the end. **Selection Sort**: scans the unsorted portion to find `smallest_index` and swaps it directly into position `i`.",
        "code": "# Binary Search trace on a sorted list\nnums = [1, 4, 7, 10, 13, 18, 22, 27, 31]\ntarget = 27\nlow, high, steps = 0, len(nums) - 1, 0\n\nwhile low <= high:\n    steps += 1\n    mid = (low + high) // 2\n    if nums[mid] == target:\n        print(f'Found {target} at index {mid} in {steps} steps!')\n        break\n    elif nums[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1",
        "expected_output": "Found 27 at index 7 in 3 steps!",
        "pitfall": "Running Binary Search on an UNSORTED list! Binary search relies on order to discard half the list safely; on unsorted data it silently misses existing items. Also watch the loop condition: write `while low <= high:` (not `<`), or a single-element match when `low == high` gets skipped!",
        "rep": {
          "title": "Binary Search Algorithm Rep",
          "prompt": "Implement binary_search(nums, target) on a sorted list using low=0, high=len(nums)-1, while low <= high, and mid=(low+high)//2. Return the index if found, else -1. Store binary_search([2, 5, 9, 14, 21, 30], 21) in 'found_idx'.",
          "starter": "def binary_search(nums, target):\n    low = 0\n    high = len(nums) - 1\n    # TODO: write while low <= high loop returning mid index if found, else -1\n    return -1\n\nassert binary_search([1, 4, 7, 10, 13], 10) == 3\nassert binary_search([1, 4, 7, 10, 13], 5) == -1\nfound_idx = \nprint(found_idx)",
          "test_var": "found_idx",
          "expected_val": 4,
          "title_es": "Repetición: Algoritmo de Búsqueda Binaria",
          "prompt_es": "Implementa binary_search(nums, target) sobre una lista ordenada usando low=0, high=len(nums)-1, while low <= high y mid=(low+high)//2. Devuelve el índice si se encuentra o -1 si no. Guarda binary_search([2, 5, 9, 14, 21, 30], 21) en 'found_idx'."
        },
        "quiz": {
          "question": "What critical precondition MUST be true before Binary Search can work reliably on a list?",
          "options": [
            "The list must contain only strings",
            "The list must already be sorted in order",
            "The list must have an even number of elements",
            "The list must contain no numbers greater than 100"
          ],
          "answer": 1,
          "explanation": "Binary search discards half the list on every comparison based on whether `nums[mid] < target` or `nums[mid] > target`. That elimination is only valid when the list is sorted.",
          "question_es": "¿Qué precondición crítica DEBE cumplirse para que la Búsqueda Binaria funcione de manera confiable en una lista?",
          "options_es": [
            "La lista debe contener solo cadenas de texto",
            "La lista debe estar ordenada previamente",
            "La lista debe tener un número par de elementos",
            "La lista no puede tener números mayores que 100"
          ],
          "explanation_es": "La búsqueda binaria descarta la mitad de la lista en cada paso según si `nums[mid]` es menor o mayor que el objetivo; eso solo es válido si los datos están ordenados."
        },
        "title_es": "Algoritmos de Búsqueda y Ordenamiento (Lineal, Binaria, Burbuja y Selección)",
        "why_es": "Dos programas pueden dar exactamente el mismo resultado mientras uno tarda 1 segundo y otro 10 horas. Estudiar algoritmos clásicos de búsqueda y ordenamiento te entrena a rastrear estrategias paso a paso, verificar precondiciones y comparar soluciones al mismo problema.",
        "concept_es": "**Búsqueda Lineal**: revisa uno por uno; funciona en CUALQUIER lista. **Búsqueda Binaria**: requiere una lista **ordenada**; calcula `middle = (low + high) // 2` y descarta la MITAD restante en cada paso. **Ordenamiento Burbuja**: compara e intercambia vecinos desordenados para que los mayores 'suban' al final. **Ordenamiento por Selección**: busca el índice del menor restante (`smallest_index`) y lo coloca directamente en la posición `i`.",
        "pitfall_es": "¡Ejecutar Búsqueda Binaria en una lista DESORDENADA! Descartará la mitad equivocada y reportará que un dato existente no está. Además usa `while low <= high:` (no `<`) para no omitir el caso final donde `low == high`.",
        "book_ref": {
          "gaddis_chapter": 7,
          "gaddis_section": "Sections 7.4, 7.7 & CS Algorithms Companion",
          "title": "Searching Lists, Sorting Strategies & Algorithmic Tracing",
          "explanation": "Gaddis covers sequential searching and processing lists (Chapter 7). Module 14.1 extends that foundation to classical CS algorithms—contrasting linear vs binary search and bubble vs selection sort through visual step-by-step tracing.",
          "explanation_es": "Gaddis cubre búsqueda secuencial y procesamiento de listas (Capítulo 7). El Módulo 14.1 amplía esa base a algoritmos clásicos contrastando búsqueda lineal vs binaria y ordenamiento burbuja vs selección mediante rastreo paso a paso."
        },
        "breakdown": {
          "analogy": "Think of looking up a word in a 1,000-page dictionary. Linear search reads page 1, page 2, page 3... Binary search opens straight to page 500, sees if your word comes before or after, and instantly rips away 500 pages in one glance!",
          "analogy_es": "Piensa en buscar una palabra en un diccionario de 1,000 páginas. La búsqueda lineal lee página 1, página 2, página 3... La búsqueda binaria abre justo en la página 500, decide si está antes o después y descarta 500 páginas de un solo vistazo.",
          "steps": [
            "1. Linear Search: Loop through every item; return index on match (simple, works on unsorted data).",
            "2. Binary Search: Track `low` and `high`; inspect `mid = (low + high) // 2`; move `low = mid + 1` or `high = mid - 1`.",
            "3. Bubble Sort: Nested loops compare adjacent `nums[j] > nums[j + 1]` and swap neighbors.",
            "4. Selection Sort: Outer loop fixes target slot `i`; inner loop locates `smallest_index` and performs one swap per pass."
          ],
          "steps_es": [
            "1. Búsqueda Lineal: Recorre cada elemento; devuelve el índice al coincidir (funciona en listas sin ordenar).",
            "2. Búsqueda Binaria: Controla `low` y `high`; inspecciona `mid = (low + high) // 2`; ajusta `low = mid + 1` o `high = mid - 1`.",
            "3. Ordenamiento Burbuja: Bucles anidados comparan vecinos `nums[j] > nums[j + 1]` e intercambian.",
            "4. Ordenamiento por Selección: El bucle externo fija la posición `i`; el interno busca `smallest_index` y hace un solo intercambio por pasada."
          ]
        },
        "deep_dive": {
          "concept": "Python's Built-in Timsort (`list.sort()`) vs. Teaching Sorts",
          "detail": "Bubble Sort and Selection Sort teach the mechanics of swaps, invariants, and nested loops, but they take O(n²) steps on large data. In real Python code, `list.sort()` and `sorted()` run **Timsort**—a hybrid of Merge Sort and Insertion Sort written in C that runs in O(n log n) worst-case and O(n) on nearly sorted data!",
          "detail_es": "Burbuja y Selección enseñan la mecánica de intercambios y bucles anidados, pero requieren O(n²) pasos en grandes volúmenes. En código Python real, `list.sort()` y `sorted()` usan **Timsort**, un algoritmo híbrido en C que corre en O(n log n) en el peor caso y O(n) en datos casi ordenados."
        }
      },
      {
        "id": "17-2",
        "num": "17.2",
        "title": "Algorithm Efficiency (Big-O Notation) & Recursion vs. Iteration",
        "why": "On 10 items, every algorithm feels instant. On 1,000,000 items, the difference between O(log n) (20 steps) and O(n²) (1,000,000,000,000 steps) is the difference between a snappy app and a frozen server. Recursion unlocks divide-and-conquer thinking where a problem shrinks into smaller copies of itself.",
        "concept": "**Big-O Notation** describes how step count grows as input size `n` grows (it is a growth pattern, not an exact timer): **`O(1)`** Constant (`nums[0]`), **`O(log n)`** Logarithmic (Binary Search — halving each step), **`O(n)`** Linear (single loop / Linear Search), **`O(n²)`** Quadratic (nested loops / Bubble & Selection Sort). **Recursion**: a function calling itself. Every valid recursive function needs TWO parts: (1) a **Base Case** that stops calling, and (2) a **Recursive Case** that moves closer to the base case.",
        "code": "# 1. Big-O growth comparison (Linear vs Binary worst-case on n=1024)\nn = 1024\nbinary_steps = 0\nremaining = n\nwhile remaining > 1:\n    remaining //= 2\n    binary_steps += 1\n\n# 2. Iterative vs. Recursive Factorial\ndef fact_iter(k):\n    res = 1\n    for i in range(1, k + 1):\n        res *= i\n    return res\n\ndef fact_rec(k):\n    if k <= 1:  # Base case\n        return 1\n    return k * fact_rec(k - 1)  # Recursive step\n\nprint(f'n={n}: Linear max={n} steps vs Binary max={binary_steps} steps')\nprint(f'Factorial(5) -> Iterative: {fact_iter(5)} | Recursive: {fact_rec(5)}')",
        "expected_output": "n=1024: Linear max=1024 steps vs Binary max=10 steps\nFactorial(5) -> Iterative: 120 | Recursive: 120",
        "pitfall": "Writing a recursive function WITHOUT a reachable base case (e.g., forgetting `if n <= 1: return 1`, or calling `factorial(n + 1)` instead of `n - 1`)! Python's call stack fills up and crashes with `RecursionError: maximum recursion depth exceeded`.",
        "rep": {
          "title": "Recursive Factorial Rep",
          "prompt": "Write a recursive function factorial(n) with a base case returning 1 when n <= 1, and a recursive case returning n * factorial(n - 1). Assert factorial(0) == 1 and factorial(4) == 24. Store factorial(5) in 'fact_val'.",
          "starter": "def factorial(n):\n    # TODO: write base case (n <= 1 -> return 1) and recursive step (n * factorial(n - 1))\n    pass\n\nassert factorial(0) == 1\nassert factorial(4) == 24\nfact_val = \nprint(fact_val)",
          "test_var": "fact_val",
          "expected_val": 120,
          "title_es": "Repetición: Factorial Recursivo",
          "prompt_es": "Escribe una función recursiva factorial(n) con un caso base que devuelva 1 cuando n <= 1, y un paso recursivo que devuelva n * factorial(n - 1). Verifica factorial(0) == 1 y factorial(4) == 24. Guarda factorial(5) en 'fact_val'."
        },
        "quiz": {
          "question": "Searching 1,000,000 sorted records takes up to 1,000,000 checks with Linear Search O(n), but roughly how many checks with Binary Search O(log n)?",
          "options": [
            "500,000 checks",
            "About 20 checks (because cutting 1,000,000 in half 20 times reaches 1)",
            "1,000,000,000,000 checks",
            "Exactly 1 check every time"
          ],
          "answer": 1,
          "explanation": "Since 2^20 = 1,048,576, halving 1,000,000 items at most 20 times narrows the entire million-item dataset down to a single item!",
          "question_es": "Buscar en 1,000,000 de registros ordenados toma hasta 1,000,000 de pasos con Búsqueda Lineal O(n), ¿pero cuántos pasos aproximados toma con Búsqueda Binaria O(log n)?",
          "options_es": [
            "500,000 pasos",
            "Unos 20 pasos (porque dividir 1,000,000 a la mitad 20 veces llega a 1)",
            "1,000,000,000,000 de pasos",
            "Exactamente 1 paso siempre"
          ],
          "explanation_es": "Como 2^20 = 1,048,576, dividir un millón de elementos a la mitad a lo sumo 20 veces reduce todo el conjunto a un único elemento."
        },
        "title_es": "Eficiencia de Algoritmos (Notación Big-O) y Recursión vs. Iteración",
        "why_es": "Con 10 datos todo parece instantáneo. Con 1,000,000 de datos, la diferencia entre O(log n) (20 pasos) y O(n²) (un billón de pasos) separa una app veloz de un servidor colgado. La recursión desbloquea el pensamiento divide-y-vencerás.",
        "concept_es": "**Notación Big-O** describe cómo crece el número de pasos al crecer `n`: **`O(1)`** Constante (`nums[0]`), **`O(log n)`** Logarítmica (Búsqueda Binaria), **`O(n)`** Lineal (bucle simple), **`O(n²)`** Cuadrática (bucles anidados / Burbuja y Selección). **Recursión**: una función que se llama a sí misma; exige SIEMPRE dos piezas: (1) un **Caso Base** que detiene las llamadas y (2) un **Paso Recursivo** que acerca el problema al caso base.",
        "pitfall_es": "¡Escribir una función recursiva SIN un caso base alcanzable (olvidar `if n <= 1: return 1` o avanzar en dirección contraria `n + 1`)! La pila de llamadas se desborda y Python falla con `RecursionError: maximum recursion depth exceeded`.",
        "book_ref": {
          "gaddis_chapter": 12,
          "gaddis_section": "Sections 12.1 – 12.3",
          "title": "Introduction to Recursion, Base Cases & Recursive Problem Solving",
          "explanation": "Gaddis Chapter 12 introduces recursion from first principles: contrasting iterative loops with recursive functions, tracing call-stack frames for factorial and countdown examples, and proving why every recursive algorithm requires a base case.",
          "explanation_es": "El Capítulo 12 de Gaddis enseña la recursión desde cero: contrastando bucles iterativos con funciones recursivas, rastreando los marcos de pila en factorial y cuenta regresiva, y demostrando por qué toda recursión exige un caso base."
        },
        "breakdown": {
          "analogy": "Think of Russian nesting dolls (Matryoshka). Opening each doll reveals a smaller copy of the exact same problem (recursive step) until you reach the tiny solid doll in the center that doesn't open (base case) and you start stacking them back together.",
          "analogy_es": "Piensa en las muñecas rusas (matrioshkas). Abrir cada muñeca revela una copia más pequeña del mismo problema (paso recursivo) hasta llegar a la muñeca sólida más pequeña que no se abre (caso base) y volver hacia afuera.",
          "steps": [
            "1. Measure Scaling (Big-O): Count how steps scale as `n` doubles—constant (1×), logarithmic (+1 step), linear (2×), or quadratic (4×).",
            "2. Identify Base Case: Define the smallest trivial input where the answer is known immediately (`n == 0` or `n <= 1`).",
            "3. Define Recursive Step: Reduce the problem toward the base case (`n * factorial(n - 1)`).",
            "4. Choose Wisely: Prefer simple loops for flat counting; reach for recursion on naturally nested structures (trees, folders, divide-and-conquer)."
          ],
          "steps_es": [
            "1. Medir Crecimiento (Big-O): Observa cómo crecen los pasos al duplicar `n`: constante (1×), logarítmico (+1 paso), lineal (2×) o cuadrático (4×).",
            "2. Definir Caso Base: Identifica la entrada trivial cuya respuesta es inmediata (`n == 0` o `n <= 1`).",
            "3. Paso Recursivo: Reduce el problema acercándolo al caso base (`n * factorial(n - 1)`).",
            "4. Elegir Bien: Usa bucles para conteos planos y recursión para estructuras naturalmente anidadas (árboles, carpetas, divide y vencerás)."
          ]
        },
        "deep_dive": {
          "concept": "Call Stack Frames, Python's Recursion Limit (1000) & Divide-and-Conquer",
          "detail": "Every recursive call allocates a new stack frame in RAM holding its own local `n` until the base case returns and unwinds the stack (`1 -> 2 -> 6 -> 24 -> 120`). Because Python does NOT perform Tail-Call Optimization (TCO), CPython sets `sys.getrecursionlimit()` to ~1000 frames to protect RAM. Yet recursion is the bedrock of fast O(n log n) divide-and-conquer algorithms like Merge Sort and Quicksort, as well as filesystem and JSON tree traversal.",
          "detail_es": "Cada llamada recursiva crea un marco nuevo en la pila RAM con su propio `n` local hasta que el caso base retorna y desenrolla la pila (`1 -> 2 -> 6 -> 24 -> 120`). CPython fija un límite de ~1000 llamadas (`sys.getrecursionlimit()`) para proteger la RAM. Aun así, la recursión sustenta algoritmos veloces O(n log n) como Merge Sort, Quicksort y recorridos de árboles JSON o carpetas."
        }
      }
    ]
  },
  {
    "num": 18,
    "code_module": "Extended Ch 14",
    "title": "Database Programming with SQLite",
    "icon": "🗄️",
    "prof_source": "Tony Gaddis (6th Ed.) — Chapter 14 Companion",
    "desc": "Connecting to SQLite databases, creating tables, parameterized CRUD queries, and preventing SQL injection attacks.",
    "sections": [
      {
        "id": "18-1",
        "num": "18.1",
        "title": "SQLite CRUD & Parameterized Queries",
        "why": "Flat text files can't handle multiple simultaneous users or indexed queries. Relational databases provide structured, indexed, ACID storage.",
        "concept": "`sqlite3.connect()`. `cur.execute()`. Always use `?` placeholders for user data to prevent catastrophic SQL injection attacks. `conn.commit()` saves changes.",
        "code": "import sqlite3\nconn = sqlite3.connect(':memory:')\ncur = conn.cursor()\ncur.execute('CREATE TABLE Courses (Code TEXT, Credits INT)')\ncur.execute('INSERT INTO Courses VALUES (?, ?)', ('CSC121', 3))\nconn.commit()\ncur.execute('SELECT * FROM Courses')\nprint(f'DB Record: {cur.fetchone()}')\nconn.close()",
        "expected_output": "DB Record: ('CSC121', 3)",
        "pitfall": "Using f-strings (f'INSERT INTO ... {val}') to construct SQL queries, which leaves your application wide open to SQL injection attacks!",
        "rep": {
          "title": "Parameterized SQL Query Rep",
          "prompt": "Use sqlite3 to create an in-memory DB with a Students table (name TEXT, major TEXT). Insert ('Maya', 'CS'). Then execute a parameterized SELECT WHERE major = ? with parameter ('CS',). Fetch all rows and store in 'rows'.",
          "starter": "import sqlite3\nconn = sqlite3.connect(':memory:')\ncur = conn.cursor()\ncur.execute('CREATE TABLE Students (name TEXT, major TEXT)')\ncur.execute('INSERT INTO Students VALUES (?, ?)', ('Maya', 'CS'))\n# TODO: execute SELECT * FROM Students WHERE major = ? with parameter ('CS',)\n# then fetch all results into rows\n\nrows = \nprint(rows)\nconn.close()",
          "test_var": "rows",
          "expected_val": "[('Maya', 'CS')]",
          "title_es": "Repetición: Consulta SQL Parametrizada Real",
          "prompt_es": "Usa sqlite3 para crear una base de datos en memoria con la tabla Students (name TEXT, major TEXT). Inserta ('Maya', 'CS'). Luego ejecuta un SELECT parametrizado WHERE major = ? con parámetro ('CS',). Obtén todas las filas en 'rows'."
        },
        "quiz": {
          "question": "Why should you always use '?' placeholders instead of string formatting in SQL queries?",
          "options": [
            "F-strings are illegal in Python SQL modules",
            "'?' placeholders ensure user input is treated strictly as data, completely preventing SQL Injection attacks",
            "'?' makes queries run faster in RAM",
            "SQL only accepts question marks"
          ],
          "answer": 1,
          "explanation": "Parameterized queries treat inputs as literal data values, preventing attackers from injecting executable SQL commands into your database.",
          "question_es": "¿Por qué siempre debes usar marcadores de posición '?' en lugar de formato de cadenas en consultas SQL?",
          "options_es": [
            "Las f-strings son ilegales en módulos SQL de Python",
            "Los marcadores '?' aseguran que la entrada del usuario se trate estrictamente como dato, impidiendo ataques de Inyección SQL",
            "Los signos '?' hacen que las consultas se ejecuten más rápido en RAM",
            "SQL solo acepta signos de interrogación"
          ],
          "explanation_es": "Las consultas parametrizadas tratan las entradas como datos literales, impidiendo que usuarios malintencionados inyecten comandos SQL ejecutables en tu base de datos."
        },
        "title_es": "CRUD en SQLite y Consultas Parametrizadas",
        "why_es": "Los archivos de texto plano no pueden gestionar múltiples usuarios concurrentes ni consultas indexadas. Las bases de datos relacionales proporcionan almacenamiento estructurado, indexado y seguro.",
        "concept_es": "`sqlite3.connect()`. `cur.execute()`. Usa siempre marcadores de posición `?` para datos de usuario para evitar ataques de inyección SQL. `conn.commit()` guarda cambios.",
        "pitfall_es": "¡Usar f-strings (f'INSERT INTO ... {val}') para construir consultas SQL deja tu aplicación completamente vulnerable a ataques de inyección SQL!",
        "book_ref": {
          "gaddis_chapter": 14,
          "gaddis_section": "Sections 14.1 – 14.6 & 14.10",
          "title": "Database Programming with SQLite",
          "explanation": "Gaddis introduces relational databases: tables, rows, and columns. He demonstrates establishing a connection with sqlite3, obtaining a cursor, executing SQL queries, committing transactions, and parameterizing queries with '?' to protect data integrity.",
          "explanation_es": "Gaddis presenta las bases de datos relacionales: tablas, filas y columnas. Muestra cómo conectarse con sqlite3, obtener un cursor, ejecutar consultas SQL, confirmar transacciones con commit y parametrizar consultas con '?' para proteger la integridad de los datos."
        },
        "breakdown": {
          "analogy": "Think of a bank vault with safety deposit boxes. The database connection is your security badge to enter the vault. The cursor is the bank teller who walks to the vault, executes your request, and brings back the exact box you requested.",
          "analogy_es": "Imagina la bóveda de un banco con cajas de seguridad. La conexión a la base de datos es tu credencial para entrar a la bóveda. El cursor es el empleado bancario que busca la caja solicitada, realiza la operación y te entrega el resultado.",
          "steps": [
            "1. Connection & Cursor: conn = sqlite3.connect(...) connects; cur = conn.cursor() creates the command runner.",
            "2. Parameterized Queries: Always write cur.execute('... WHERE id = ?', (val,)).",
            "3. Commit: Changes (INSERT, UPDATE, DELETE) are not permanent on disk until you call conn.commit()."
          ],
          "steps_es": [
            "1. Conexión y Cursor: conn = sqlite3.connect(...) conecta; cur = conn.cursor() crea el ejecutor de comandos.",
            "2. Consultas Parametrizadas: Escribe siempre cur.execute('... WHERE id = ?', (val,)).",
            "3. Confirmación: Las modificaciones (INSERT, UPDATE, DELETE) no quedan grabadas en disco hasta llamar a conn.commit()."
          ]
        },
        "deep_dive": {
          "concept": "SQL Injection & Prepared Statements",
          "detail": "Why must you NEVER use f-strings to format SQL queries? If a user enters \"' OR '1'='1\", an f-string injects malicious executable code directly into your query string, compromising the entire database! Using '?' sends the SQL structure and the user parameters to the SQLite engine separately, ensuring inputs are strictly treated as inert data values.",
          "detail_es": "¿Por qué NUNCA debes usar f-strings en consultas SQL? Si un usuario malicioso ingresa \"' OR '1'='1\", una f-string inyecta código ejecutable en la consulta, hackeando toda la base de datos. Al usar '?', SQLite recibe la estructura y los datos por separado, tratando la entrada estrictamente como texto inerte."
        }
      }
    ],
    "title_es": "Programación de Bases de Datos con SQLite",
    "desc_es": "Conexión a bases de datos SQLite, creación de tablas, consultas CRUD parametrizadas y prevención de ataques de inyección SQL."
  }
];

/**
 * Dynamically returns localized chapters based on active language.
 * When lang === 'es', swaps in Spanish titles, descriptions, why explanations,
 * book references, analogies, pitfalls, and quiz questions.
 */
export function getLocalizedChapters(lang = 'en') {
  if (lang !== 'es') return CHAPTERS_DATA;
  return CHAPTERS_DATA.map(ch => ({
    ...ch,
    title: ch.title_es || ch.title,
    desc: ch.desc_es || ch.desc,
    sections: ch.sections.map(sec => ({
      ...sec,
      title: sec.title_es || sec.title,
      why: sec.why_es || sec.why,
      concept: sec.concept_es || sec.concept,
      pitfall: sec.pitfall_es || sec.pitfall,
      book_ref: sec.book_ref ? {
        ...sec.book_ref,
        explanation: sec.book_ref.explanation_es || sec.book_ref.explanation
      } : null,
      breakdown: sec.breakdown ? {
        ...sec.breakdown,
        analogy: sec.breakdown.analogy_es || sec.breakdown.analogy,
        steps: sec.breakdown.steps_es || sec.breakdown.steps
      } : null,
      deep_dive: sec.deep_dive ? {
        ...sec.deep_dive,
        detail: sec.deep_dive.detail_es || sec.deep_dive.detail
      } : null,
      quiz: sec.quiz ? {
        ...sec.quiz,
        question: sec.quiz.question_es || sec.quiz.question,
        options: sec.quiz.options_es || sec.quiz.options,
        explanation: sec.quiz.explanation_es || sec.quiz.explanation
      } : sec.quiz,
      rep: sec.rep ? {
        ...sec.rep,
        title: sec.rep.title_es || sec.rep.title,
        prompt: sec.rep.prompt_es || sec.rep.prompt
      } : sec.rep
    }))
  }));
}
