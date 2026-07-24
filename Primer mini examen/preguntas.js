const preguntas = [
    {
        "id": 1,
        "pregunta": "Según la evolución de los modelos atómicos, ¿cuál de las siguientes afirmaciones representa correctamente la transición del modelo de Rutherford al de Bohr, considerando las limitaciones del primero?",
        "opciones": [
            "Bohr mantuvo el núcleo denso y los electrones en órbitas circulares, pero añadió la idea de que los electrones podían ocupar cualquier posición dentro de la nube electrónica, resolviendo el problema de la radiación continua.",
            "Bohr incorporó la teoría cuántica de Planck para explicar que los electrones solo pueden ocupar órbitas con energías discretas, evitando así el colapso del átomo que predecía el electromagnetismo clásico de Rutherford.",
            "Rutherford ya había propuesto niveles de energía cuantizados, pero Bohr simplemente los reemplazó por orbitales elípticos basados en el principio de incertidumbre de Heisenberg.",
            "Bohr eliminó el concepto de núcleo atómico propuesto por Rutherford y lo sustituyó por una nube de probabilidad electrónica, basándose en los experimentos de dispersión de partículas alfa."
        ],
        "correcta": 1
    },
    {
        "id": 2,
        "pregunta": "En el contexto de la radiactividad y la estabilidad nuclear, un isótopo radiactivo con una vida media de 5 años y una abundancia relativa significativa en una muestra natural, ¿cómo afecta su presencia al cálculo del peso atómico estándar del elemento según las categorías de la IUPAC?",
        "opciones": [
            "Su peso atómico se calcula como un valor fijo sin incertidumbre, porque la vida media no influye en la masa atómica, solo en la radiactividad.",
            "Su peso atómico se expresa como un intervalo, ya que la desintegración nuclear cambia la abundancia isotópica con el tiempo, afectando la medición precisa.",
            "Su peso atómico se excluye completamente del cálculo estándar, porque la IUPAC solo considera isótopos estables para el peso atómico de todos los elementos.",
            "Su peso atómico se incluye con una incertidumbre entre paréntesis, pero solo si su vida media es mayor a 1 año, según la clasificación de la IUPAC."
        ],
        "correcta": 3
    },
    {
        "id": 3,
        "pregunta": "Un átomo neutro de un elemento desconocido tiene su último electrón en un orbital con números cuánticos n=4, l=1, m=0 y ms=-1/2. Según el principio de exclusión de Pauli y el diagrama de Möller, ¿cuál de las siguientes configuraciones electrónicas correspondería a este elemento en su estado fundamental?",
        "opciones": [
            "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p¹",
            "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁴",
            "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁵",
            "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁶ 5s¹"
        ],
        "correcta": 2
    },
    {
        "id": 4,
        "pregunta": "La ley periódica moderna establece que las propiedades físicas y químicas de los elementos son función periódica de sus números atómicos. ¿Cuál de las siguientes afirmaciones explica por qué el radio atómico disminuye a lo largo de un período, a pesar de que se añaden electrones a la capa externa?",
        "opciones": [
            "El aumento de la carga nuclear efectiva atrae con mayor fuerza a los electrones, contrayendo la nube electrónica, mientras que el apantallamiento de los electrones internos no aumenta proporcionalmente.",
            "El radio atómico aumenta a lo largo de un período, no disminuye, porque los electrones adicionales ocupan orbitales más grandes y alejados del núcleo.",
            "La disminución del radio se debe exclusivamente al aumento del número de neutrones en el núcleo, que comprime la nube electrónica por atracción gravitacional.",
            "La contracción del radio atómico se debe a que los electrones de la capa externa son apantallados completamente por los electrones internos, reduciendo la fuerza de atracción nuclear."
        ],
        "correcta": 0
    },
    {
        "id": 5,
        "pregunta": "En el modelo atómico de Schrödinger, los orbitales atómicos se describen mediante tres números cuánticos. Si un electrón se encuentra en un orbital 3d, ¿cuál de las siguientes combinaciones de números cuánticos es físicamente posible y respeta el principio de exclusión de Pauli?",
        "opciones": [
            "n=3, l=2, m=+2, ms=+1/2",
            "n=3, l=2, m=+3, ms=-1/2",
            "n=3, l=1, m=-1, ms=+1/2",
            "n=4, l=2, m=0, ms=-1/2"
        ],
        "correcta": 0
    },
    {
        "id": 6,
        "pregunta": "La teoría de la relatividad de Einstein establece la equivalencia masa-energía mediante E=mc². Si en una reacción nuclear de fisión se pierde una masa de 0.002 g, ¿cuánta energía se libera en julios? (c = 3×10⁸ m/s)",
        "opciones": [
            "1.8×10¹³ J",
            "1.8×10⁸ J",
            "1.8×10¹¹ J",
            "6×10⁵ J"
        ],
        "correcta": 0
    },
    {
        "id": 7,
        "pregunta": "Considerando la definición de número atómico y número de masa, un átomo de uranio-235 (²³⁵₉₂U) emite una partícula alfa (₂⁴He). ¿Cuál es el nuevo número atómico y número de masa del átomo resultante, y qué tipo de núclido se forma?",
        "opciones": [
            "Z=90, A=231, se forma un isótopo del torio",
            "Z=91, A=235, se forma un isóbaro del protactinio",
            "Z=92, A=231, se forma un isótono del uranio",
            "Z=88, A=231, se forma un isótopo del radio"
        ],
        "correcta": 0
    },
    {
        "id": 8,
        "pregunta": "Según el principio de Aufbau, la configuración electrónica del estado fundamental del cromo (Z=24) presenta una anomalía. ¿Cuál es la configuración electrónica correcta y qué principio justifica esta excepción?",
        "opciones": [
            "1s²2s²2p⁶3s²3p⁶4s²3d⁴, siguiendo estrictamente el diagrama de Möller sin excepciones",
            "1s²2s²2p⁶3s²3p⁶4s¹3d⁵, debido a la estabilidad adicional de un subnivel d semilleno",
            "1s²2s²2p⁶3s²3p⁶4s²3d³4p¹, por la promoción de un electrón al subnivel p",
            "1s²2s²2p⁶3s²3p⁶4s⁰3d⁶, porque el subnivel s se llena siempre después del d"
        ],
        "correcta": 1
    },
    {
        "id": 9,
        "pregunta": "En los experimentos de dispersión de partículas alfa de Rutherford, la mayoría de las partículas atravesaban la lámina de oro sin desviarse, pero algunas rebotaban. ¿Cuál de las siguientes conclusiones se deriva directamente de este hecho experimental?",
        "opciones": [
            "El átomo es una esfera maciza con carga positiva uniformemente distribuida, como en el modelo de Thomson.",
            "El átomo está casi vacío, con una carga positiva concentrada en un núcleo pequeño y masivo, que desvía las partículas alfa por repulsión electrostática.",
            "Las partículas alfa rebotan porque interactúan con los electrones, que tienen una masa similar y producen un choque elástico perfecto.",
            "La desviación de las partículas alfa depende únicamente de la masa de los neutrones, que ejercen una fuerza nuclear atractiva sobre las partículas alfa."
        ],
        "correcta": 1
    },
    {
        "id": 10,
        "pregunta": "Un elemento tiene tres isótopos naturales con las siguientes masas y abundancias: isótopo A (34.9689 uma, 75.76%), isótopo B (36.9659 uma, 24.24%), isótopo C (38.9637 uma, 0.0117%). ¿Cuál es el peso atómico promedio del elemento y a qué elemento corresponde? (Considere que el isótopo C tiene una vida media muy larga)",
        "opciones": [
            "35.45 uma, corresponde al cloro",
            "35.45 uma, corresponde al potasio",
            "39.10 uma, corresponde al potasio",
            "35.45 uma, corresponde al bromo"
        ],
        "correcta": 0
    },
    {
        "id": 11,
        "pregunta": "El hueso es un tejido conectivo especializado con componentes orgánicos e inorgánicos. Si se descalcifica un hueso sumergiéndolo en ácido, ¿cuál de las siguientes propiedades se conserva principalmente y por qué?",
        "opciones": [
            "La dureza, porque la hidroxiapatita (fosfato de calcio) no se disuelve en ácidos débiles.",
            "La flexibilidad, porque el colágeno tipo I de la matriz orgánica permanece intacto, mientras que los minerales se eliminan.",
            "La rigidez, porque el ácido elimina solo el colágeno, dejando una estructura mineral pura.",
            "La fragilidad, porque al perder la hidroxiapatita, el hueso se vuelve quebradizo y pierde su elasticidad."
        ],
        "correcta": 1
    },
    {
        "id": 12,
        "pregunta": "Durante la resorción ósea, los osteoclastos secretan enzimas y ácidos que degradan la matriz ósea. ¿Cuál de las siguientes afirmaciones describe correctamente el papel de los osteoclastos en la homeostasis del calcio y su regulación hormonal?",
        "opciones": [
            "Los osteoclastos son estimulados por la calcitonina para incrementar la resorción ósea y liberar calcio a la sangre.",
            "Los osteoclastos son inhibidos por la hormona paratiroidea (PTH), lo que disminuye la liberación de calcio al torrente sanguíneo.",
            "Los osteoclastos son activados por la PTH para aumentar la resorción ósea, elevando el calcio sérico, mientras que la calcitonina los inhibe.",
            "Los osteoclastos no participan en la homeostasis del calcio; solo los osteocitos regulan el intercambio de calcio con la sangre."
        ],
        "correcta": 2
    },
    {
        "id": 13,
        "pregunta": "En un hueso largo, como el fémur, el tejido compacto predomina en la diáfisis, mientras que el esponjoso en las epífisis. ¿Cuál es la razón funcional de esta distribución y qué implicación tiene en la formación de células sanguíneas?",
        "opciones": [
            "La diáfisis soporta fuerzas de compresión, mientras que las epífisis contienen médula ósea roja para la hematopoyesis en adultos.",
            "La diáfisis es más ligera para facilitar el movimiento, y las epífisis almacenan grasa que se convierte en médula ósea amarilla.",
            "El tejido compacto de la diáfisis permite la flexión, mientras que el esponjoso de las epífisis proporciona dureza y rigidez.",
            "Ambas regiones tienen la misma función estructural, pero la diáfisis es más porosa para reducir el peso total del hueso."
        ],
        "correcta": 0
    },
    {
        "id": 14,
        "pregunta": "El esqueleto humano se divide en axial y apendicular. ¿Cuál de los siguientes huesos forma parte del esqueleto apendicular y cuál es su función principal en el movimiento?",
        "opciones": [
            "El esternón, que forma parte de la caja torácica y protege al corazón y pulmones.",
            "La clavícula, que forma parte de la cintura escapular y permite la conexión del miembro superior con el tronco.",
            "El sacro, que forma parte de la columna vertebral y soporta el peso del cuerpo en posición erguida.",
            "El hioides, que es un hueso irregular ubicado en el cuello y no forma parte del esqueleto apendicular."
        ],
        "correcta": 1
    },
    {
        "id": 15,
        "pregunta": "El componente inorgánico del hueso está compuesto principalmente por hidroxiapatita [Ca₁₀(PO₄)₆(OH)₂]. Si se reemplaza el ion OH⁻ por F⁻ (fluorapatita), ¿cómo cambia la resistencia del hueso y qué mecanismo explica este cambio?",
        "opciones": [
            "La fluorapatita es más soluble que la hidroxiapatita, lo que reduce la densidad ósea y aumenta la fragilidad.",
            "La fluorapatita forma cristales más grandes y menos solubles, lo que aumenta la resistencia a la disolución ácida y mejora la dureza del hueso.",
            "El flúor reemplaza al calcio en la red cristalina, produciendo un hueso más flexible pero menos resistente a la compresión.",
            "La sustitución de OH⁻ por F⁻ no altera las propiedades mecánicas del hueso, solo cambia su coloración."
        ],
        "correcta": 1
    },
    {
        "id": 16,
        "pregunta": "El núcleo celular está rodeado por una envoltura nuclear con poros. ¿Cuál de las siguientes moléculas atraviesa libremente el poro nuclear y cuál requiere transporte activo, según el tamaño y la naturaleza de la molécula?",
        "opciones": [
            "El ARN mensajero (ARNm) atraviesa libremente el poro, mientras que los iones de sodio requieren transporte activo mediado por nucleoporinas.",
            "Las proteínas pequeñas (<40 kDa) y el agua pasan libremente, mientras que el ARN y las proteínas grandes requieren transporte activo a través del complejo del poro.",
            "Todas las moléculas pasan libremente porque el poro tiene 100 nm de diámetro, mayor que cualquier macromolécula.",
            "El ADN nuclear sale al citoplasma a través de los poros sin necesidad de transporte activo, para dirigir la síntesis de proteínas."
        ],
        "correcta": 1
    },
    {
        "id": 17,
        "pregunta": "Los ribosomas están compuestos por subunidades 60S y 40S en eucariotas. Durante la síntesis proteica, ¿qué ocurre en el centro P y el centro A del ribosoma durante la elongación de la cadena polipeptídica?",
        "opciones": [
            "El centro A mantiene el ARNt con la cadena peptídica creciente, mientras que el centro P recibe el nuevo aminoácido del ARNt entrante.",
            "El centro P contiene el ARNt con la cadena peptídica y el centro A recibe el nuevo ARNt con el aminoácido, formándose el enlace peptídico entre ambos.",
            "El centro A y el centro P intercambian sus funciones cíclicamente, pero ambos contienen ARNt sin aminoácidos durante la terminación.",
            "El centro P se encarga de la unión del ARNm al ribosoma, mientras que el centro A cataliza la degradación del ARNt usado."
        ],
        "correcta": 1
    },
    {
        "id": 18,
        "pregunta": "Los lisosomas contienen enzimas hidrolíticas que digieren material endocitado. Si un lisosoma primario se fusiona con un fagosoma que contiene bacterias, ¿qué proceso ocurre y qué enzima es clave en la digestión final?",
        "opciones": [
            "Se forma un autofagosoma, y la enzima catalasa degrada las bacterias mediante oxidación.",
            "Se forma un fagolisosoma, y las hidrolasas ácidas (como las proteasas) digieren las bacterias en un ambiente ácido.",
            "Se forma un endosoma tardío, y las enzimas lisosómicas se inactivan por el pH neutro del citosol.",
            "Las bacterias son expulsadas por exocitosis antes de que ocurra la fusión lisosomal, para evitar la autodigestión celular."
        ],
        "correcta": 1
    },
    {
        "id": 19,
        "pregunta": "Las mitocondrias poseen ADN circular y ribosomas tipo 70S, lo que sugiere un origen endosimbiótico. ¿Cuál de las siguientes evidencias respalda esta teoría y qué implicación tiene en la síntesis de proteínas mitocondriales?",
        "opciones": [
            "El ADN mitocondrial se replica independientemente del núcleo y codifica todas las proteínas necesarias para la cadena respiratoria.",
            "Los ribosomas mitocondriales son sensibles a antibióticos como la estreptomicina, al igual que los ribosomas bacterianos, y sintetizan algunas proteínas de la membrana interna.",
            "Las mitocondrias no sintetizan proteínas; todas sus proteínas son importadas del citosol a través de porinas de la membrana externa.",
            "El ADN mitocondrial está organizado en cromosomas lineales, igual que el ADN nuclear, lo que refuta el origen bacteriano."
        ],
        "correcta": 1
    },
    {
        "id": 20,
        "pregunta": "El aparato de Golgi modifica proteínas mediante glicosilación y fosforilación. Si una proteína sintetizada en el RER está destinada a los lisosomas, ¿qué marcador molecular se añade en el Golgi y cómo dirige su destino?",
        "opciones": [
            "Se añade una secuencia de manosa-6-fosfato que es reconocida por receptores en la membrana del lisosoma para su transporte.",
            "Se añade un grupo acetilo que marca la proteína para su degradación inmediata en el citosol.",
            "Se añade una cadena de ácidos grasos que la ancla a la membrana plasmática, evitando su entrada al lisosoma.",
            "No se añade ningún marcador; las proteínas llegan a los lisosomas por difusión pasiva a través de la membrana."
        ],
        "correcta": 0
    },
    {
        "id": 21,
        "pregunta": "Los centríolos están compuestos por 9 tripletes de microtúbulos dispuestos en un círculo (estructura 9+0). Durante la división celular, ¿cuál es su función principal y qué proteína mantiene unidos los tripletes?",
        "opciones": [
            "Organizan el huso mitótico y separan los cromosomas; la nexina conecta el microtúbulo A con el C del triplete adyacente.",
            "Sintetizan el ADN durante la fase S y participan en la citocinesis; la tubulina une los tripletes mediante enlaces covalentes.",
            "Forman los cilios y flagelos en todas las células eucariotas; la dineína es la proteína que mantiene la estructura del centríolo.",
            "No participan en la mitosis; solo son importantes para el movimiento celular a través de flagelos."
        ],
        "correcta": 0
    },
    {
        "id": 22,
        "pregunta": "El retículo endoplasmático rugoso (RER) y el liso (REL) tienen funciones distintas. Si una célula hepática aumenta la producción de lipoproteínas y colesterol, ¿cuál de los dos retículos se activa y por qué?",
        "opciones": [
            "Se activa el RER, porque es el sitio principal de síntesis de lípidos y colesterol en todas las células.",
            "Se activa el REL, porque contiene enzimas para la síntesis de lípidos, fosfolípidos y colesterol, y está más desarrollado en células con alta actividad lipídica.",
            "Se activan ambos retículos por igual, ya que tanto el RER como el REL sintetizan proteínas y lípidos de forma indistinta.",
            "Se activa el RER para la síntesis de proteínas de membrana, y el REL para el almacenamiento de calcio, no para lípidos."
        ],
        "correcta": 1
    },
    {
        "id": 23,
        "pregunta": "Las vacuolas en células vegetales cumplen funciones de almacenamiento y digestión. ¿Qué ocurre si la membrana del tonoplasto se rompe y el contenido de la vacuola se libera al citosol?",
        "opciones": [
            "La célula se hincha y estalla debido a la entrada de agua por ósmosis, porque la vacuola contiene una solución hipertónica.",
            "Las enzimas hidrolíticas de la vacuola degradan las estructuras celulares, provocando la autólisis y muerte celular.",
            "El contenido de la vacuola es inerte y no causa daño, porque las vacuolas vegetales solo almacenan pigmentos y agua.",
            "Se activan los lisosomas para fagocitar el contenido liberado y restaurar el equilibrio osmótico."
        ],
        "correcta": 1
    },
    {
        "id": 24,
        "pregunta": "Los peroxisomas contienen la enzima catalasa que descompone el peróxido de hidrógeno (H₂O₂). ¿Cuál es la importancia metabólica de esta reacción y qué sucede si la catalasa es defectuosa?",
        "opciones": [
            "La catalasa convierte H₂O₂ en agua y oxígeno, protegiendo a la célula del daño oxidativo; su deficiencia causa acumulación de radicales libres y daño celular.",
            "La catalasa utiliza H₂O₂ para sintetizar ATP, y su defecto produce una disminución en la producción de energía celular.",
            "La catalasa oxida ácidos grasos para producir calor, y su ausencia provoca hipotermia celular.",
            "La catalasa no es esencial, porque el H₂O₂ se elimina naturalmente por difusión al exterior de la célula."
        ],
        "correcta": 0
    },
    {
        "id": 25,
        "pregunta": "El citoesqueleto está compuesto por microtúbulos, filamentos de actina y filamentos intermedios. ¿Cuál de estas estructuras es responsable del movimiento de los cromosomas durante la mitosis y qué proteína motora participa?",
        "opciones": [
            "Los filamentos de actina, con la miosina, generan la fuerza para separar los cromosomas.",
            "Los microtúbulos del huso mitótico, con la dineína y la quinesina, transportan los cromosomas durante la anafase.",
            "Los filamentos intermedios, con la queratina, proporcionan estabilidad estructural pero no participan en el movimiento cromosómico.",
            "Los microtúbulos del centrosoma, con la tubulina, ensamblan el anillo contráctil para la citocinesis."
        ],
        "correcta": 1
    },
    {
        "id": 26,
        "pregunta": "En el contexto de los números reales, ¿cuál de las siguientes afirmaciones sobre la propiedad de clausura es verdadera y por qué es fundamental en la estructura algebraica de R?",
        "opciones": [
            "La clausura solo se cumple para la suma, porque la resta y la multiplicación pueden dar resultados que no pertenecen a R.",
            "La clausura se cumple para la suma, resta, multiplicación y división (excepto división por cero), lo que hace que R sea un cuerpo ordenado completo.",
            "La clausura no se cumple para la división, porque la división de dos números irracionales puede dar un número racional.",
            "La clausura se cumple para todas las operaciones, incluyendo la división por cero, porque R incluye el infinito."
        ],
        "correcta": 1
    },
    {
        "id": 27,
        "pregunta": "Simplifique la siguiente expresión algebraica aplicando las leyes de exponentes y radicales:  \\( \\left( \\frac{2x^{2/3}}{y^{1/2}} \\right)^2 \\cdot \\left( \\frac{3x^{-5/6}}{y^{1/3}} \\right) \\). ¿Cuál es el exponente final de \\( x \\) y \\( y \\) en la expresión simplificada?",
        "opciones": [
            "Exponente de x = 1/2, exponente de y = -4/3",
            "Exponente de x = 1/6, exponente de y = -7/6",
            "Exponente de x = 3/2, exponente de y = -1/2",
            "Exponente de x = 1/2, exponente de y = -1/2"
        ],
        "correcta": 0
    },
    {
        "id": 28,
        "pregunta": "Dado que \\( a^b = 2 \\) y \\( b^a = 3 \\), reduzca la expresión \\( \\frac{a^{a+b} \\cdot 2^a \\cdot b^{a+b} \\cdot 3^b}{6(ab)^{ab}} \\). ¿Cuál es el resultado final en términos de \\( a \\) y \\( b \\)?",
        "opciones": [
            "a^a \\cdot b^b",
            "a^b \\cdot b^a",
            "(ab)^{ab}",
            "a^{a+b} \\cdot b^{a+b}"
        ],
        "correcta": 0
    },
    {
        "id": 29,
        "pregunta": "Resuelva la expresión \\( \\sqrt[n]{\\frac{x^n + y^n}{x^{-n} + y^{-n}}} \\). ¿Cuál es la simplificación correcta asumiendo \\( x, y > 0 \\)?",
        "opciones": [
            "xy",
            "\\frac{x}{y}",
            "\\sqrt[n]{xy}",
            "x^n y^n"
        ],
        "correcta": 0
    },
    {
        "id": 30,
        "pregunta": "Simplifique la siguiente expresión con radicales: \\( \\frac{\\sqrt[3]{x^4 \\sqrt{x}}}{\\sqrt[4]{x}} \\). ¿Cuál es el exponente de \\( x \\) en su forma más simple?",
        "opciones": [
            "x^{5/4}",
            "x^{3/2}",
            "x^{1/4}",
            "x^{7/6}"
        ],
        "correcta": 0
    },
    {
        "id": 31,
        "pregunta": "Racionalice el denominador de \\( \\frac{36x}{\\sqrt[4]{2x^2}} \\) y exprese la respuesta en su forma más simplificada, asumiendo \\( x > 0 \\).",
        "opciones": [
            "18x \\sqrt[4]{8x^2}",
            "18x \\sqrt[4]{2x^2}",
            "36x \\sqrt[4]{2x^2}",
            "18 \\sqrt[4]{8x^5}"
        ],
        "correcta": 0
    },
    {
        "id": 32,
        "pregunta": "Calcule el valor de \\( \\left( \\frac{20^{k+1}}{4^{k+2} + 2^{2(k+1)}} \\right)^{1/k} \\). ¿Cuál es el resultado simplificado?",
        "opciones": [
            "5",
            "5^k",
            "5^{1/k}",
            "5^{k+1}"
        ],
        "correcta": 0
    },
    {
        "id": 33,
        "pregunta": "Simplifique \\( \\frac{5 \\cdot 2^x + 3 \\cdot 2^{x+1} + 12 \\cdot 2^{x-1}}{11 \\cdot 2^x - 2^{x+2}} \\). ¿Cuál es el valor numérico de la expresión?",
        "opciones": [
            "\\frac{17}{7}",
            "\\frac{14}{8}",
            "2^x",
            "\\frac{5}{3}"
        ],
        "correcta": 0
    },
    {
        "id": 34,
        "pregunta": "Simplifique \\( \\frac{4^3 \\cdot (8^{4/3})^{-n}}{8^{3n}} \\) para \\( n \\in \\mathbb{N} \\). ¿Cuál es el exponente final de 2 en la expresión?",
        "opciones": [
            "2^{6 - 13n}",
            "2^{6 - 9n}",
            "2^{5 - 12n}",
            "2^{4 - 11n}"
        ],
        "correcta": 0
    },
    {
        "id": 35,
        "pregunta": "Si \\( x + y = 1 \\) y \\( xy = 2 \\), calcule \\( [(x^y)^x]^y \\cdot (y^x)^y \\cdot [(x^y)^y]^x \\). ¿Cuál es el valor simplificado?",
        "opciones": [
            "x^2 y^2",
            "x^4 y^3",
            "x^2 y",
            "4"
        ],
        "correcta": 0
    },
    {
        "id": 36,
        "pregunta": "¿Cuál de las siguientes palabras debe escribirse con \"c\" y cuál con \"s\" según las reglas de grafemática? Complete correctamente: \"La _irugía requiere _iensia y _onstancia\".",
        "opciones": [
            "cirugía, ciencia, constancia",
            "sirugía, ciencia, constancia",
            "cirugía, siencia, constancia",
            "cirugía, ciencia, constansia"
        ],
        "correcta": 0
    },
    {
        "id": 37,
        "pregunta": "Según las reglas de uso de la \"b\" y \"v\", ¿cuál de las siguientes palabras está escrita correctamente y qué regla justifica su escritura?",
        "opciones": [
            "Bisibilidad, porque deriva de un verbo terminado en -bir.",
            "Visibilidad, porque deriva de \"visible\" y se escribe con v por ser un adjetivo calificativo.",
            "Bisibilidad, porque comienza con el prefijo bi- (dos).",
            "Visibilidad, porque las palabras que empiezan con \"vi-\" siempre se escriben con v."
        ],
        "correcta": 1
    },
    {
        "id": 38,
        "pregunta": "En el siguiente fragmento: \"El _igente _efe _elaba su _ictoria con _inos\", ¿cuáles letras (b/v) completan correctamente las palabras?",
        "opciones": [
            "b, b, v, v, v",
            "v, j, b, v, v",
            "v, b, v, v, v",
            "b, v, v, b, v"
        ],
        "correcta": 2
    },
    {
        "id": 39,
        "pregunta": "¿Cuál de las siguientes oraciones utiliza correctamente la \"g\" y la \"j\" según las reglas ortográficas?",
        "opciones": [
            "El jefe de logística eligió un proyecto estratégico para la empresa.",
            "El jege de logística eligió un proyecto estratégico para la empresa.",
            "El jefe de logística eligió un proyecto estretégico para la empresa.",
            "El jeje de logística eligió un proyecto estratégico para la empresa."
        ],
        "correcta": 0
    },
    {
        "id": 40,
        "pregunta": "Según las reglas de la \"h\", ¿cuál de las siguientes palabras debe escribirse con h inicial y por qué?",
        "opciones": [
            "Hélice, porque comienza con el diptongo \"he-\" y es un sustantivo.",
            "Elice, porque la h es muda y no se usa en palabras de origen latino.",
            "Hélice, porque comienza con \"he-\" y todas las palabras que empiezan con esta sílaba llevan h.",
            "Elice, porque las palabras que comienzan con \"e-\" no llevan h."
        ],
        "correcta": 0
    },
    {
        "id": 41,
        "pregunta": "En la frase \"El _uérfano _uyó por el _iato\", ¿qué letras (h o sin h) completan correctamente las palabras según el contexto?",
        "opciones": [
            "h, h, h",
            "h, h, sin h",
            "sin h, h, h",
            "sin h, sin h, sin h"
        ],
        "correcta": 1
    },
    {
        "id": 42,
        "pregunta": "¿Cuál de las siguientes palabras se escribe con \"z\" y cuál con \"c\" según las reglas de terminaciones? Justifique su elección.",
        "opciones": [
            "Pez y vez se escriben con z; feliz y capaz con c.",
            "Pez y feliz se escriben con z; vez y capaz con c.",
            "Todas se escriben con z porque son monosílabos.",
            "Todas se escriben con c porque son palabras agudas."
        ],
        "correcta": 0
    },
    {
        "id": 43,
        "pregunta": "¿Cuál de las siguientes palabras está correctamente escrita con \"g\" y cuál con \"j\" según el contexto de la familia de palabras?",
        "opciones": [
            "Protegido (de proteger) y tejer (verbo terminado en -jer).",
            "Protejido (de proteger) y teger (verbo terminado en -ger).",
            "Protegido (de proteger) y teger (verbo terminado en -ger).",
            "Protejido (de proteger) y tejer (verbo terminado en -jer)."
        ],
        "correcta": 0
    },
    {
        "id": 44,
        "pregunta": "Complete la palabra: \"El _alón de actos estaba _ermoso con la decoración _eraniega\". ¿Qué letras (g/j) corresponden?",
        "opciones": [
            "g, g, g",
            "j, g, g",
            "g, j, j",
            "j, j, j"
        ],
        "correcta": 0
    },
    {
        "id": 45,
        "pregunta": "Un cuerpo se mueve con aceleración constante de 5 m/s² partiendo del reposo. ¿Cuál es su velocidad después de recorrer 100 m y qué ecuación cinemática utilizó para resolverlo?",
        "opciones": [
            "v = 31.6 m/s, usando v² = v₀² + 2ax",
            "v = 22.4 m/s, usando v = v₀ + at",
            "v = 50 m/s, usando x = v₀t + ½at²",
            "v = 10 m/s, usando x = ½(v₀+v)t"
        ],
        "correcta": 0
    },
    {
        "id": 46,
        "pregunta": "Una pelota se lanza verticalmente hacia arriba con una velocidad de 15 m/s desde el borde de un acantilado de 50 m de altura. ¿Cuánto tiempo tarda en llegar al fondo del acantilado? (g = 9.8 m/s²)",
        "opciones": [
            "3.06 s",
            "5.10 s",
            "4.12 s",
            "2.45 s"
        ],
        "correcta": 0
    },
    {
        "id": 47,
        "pregunta": "Dos autos, A y B, se mueven en sentidos contrarios con velocidades constantes de 80 m/s y 60 m/s respectivamente, separados inicialmente por 280 m. ¿En qué tiempo y posición se encuentran, tomando como referencia la posición inicial de A?",
        "opciones": [
            "t = 2 s, x = 160 m",
            "t = 1.75 s, x = 140 m",
            "t = 2.5 s, x = 200 m",
            "t = 1.5 s, x = 120 m"
        ],
        "correcta": 0
    },
    {
        "id": 48,
        "pregunta": "Un tren de 120 m de longitud y una motocicleta viajan en el mismo sentido sobre vías paralelas. La velocidad de la moto es el doble de la del tren (20 m/s y 10 m/s respectivamente). ¿Qué distancia recorre la moto desde que alcanza al tren hasta que lo rebasa completamente?",
        "opciones": [
            "240 m",
            "120 m",
            "180 m",
            "300 m"
        ],
        "correcta": 0
    },
    {
        "id": 49,
        "pregunta": "En un accidente automovilístico, un conductor que viaja a 105 km/h es detenido por una bolsa de aire que le produce una aceleración máxima de 60g (g=9.8 m/s²). ¿Cuál es la distancia mínima de detención para sobrevivir, si la aceleración máxima permitida es 250 m/s²?",
        "opciones": [
            "1.70 m",
            "2.30 m",
            "1.55 m",
            "2.56 m"
        ],
        "correcta": 0
    },
    {
        "id": 50,
        "pregunta": "Un objeto se mueve con velocidad constante de 30 m/s. Un policía en reposo arranca 1 segundo después con aceleración constante de 3 m/s². ¿Cuánto tiempo tarda el policía en alcanzar al objeto y cuál es su velocidad en ese instante?",
        "opciones": [
            "t = 20.5 s, v = 61.5 m/s",
            "t = 10.5 s, v = 31.5 m/s",
            "t = 15.5 s, v = 46.5 m/s",
            "t = 25.5 s, v = 76.5 m/s"
        ],
        "correcta": 0
    },
    {
        "id": 51,
        "pregunta": "Desde una altura de 120 m se lanza una piedra hacia abajo con velocidad inicial de 5 m/s. ¿Con qué velocidad impacta el suelo y cuánto tiempo tarda en llegar?",
        "opciones": [
            "v = -48.7 m/s, t = 4.46 s",
            "v = -52.4 m/s, t = 4.83 s",
            "v = -35.6 m/s, t = 3.12 s",
            "v = -40.2 m/s, t = 3.98 s"
        ],
        "correcta": 0
    },
    {
        "id": 52,
        "pregunta": "La gráfica de posición vs tiempo de un móvil muestra una parábola que se abre hacia arriba. ¿Qué tipo de movimiento representa y qué información proporciona la pendiente de la tangente en un punto?",
        "opciones": [
            "Movimiento uniformemente acelerado; la pendiente de la tangente en un punto es la velocidad instantánea en ese instante.",
            "Movimiento uniforme; la pendiente de la tangente es la aceleración constante.",
            "Movimiento rectilíneo uniforme; la pendiente de la tangente es cero en todos los puntos.",
            "Movimiento acelerado; la pendiente de la tangente es la posición en ese instante."
        ],
        "correcta": 0
    },
    {
        "id": 53,
        "pregunta": "Se lanza un objeto hacia arriba desde una altura de 40 m con velocidad de 10 m/s. ¿Cuánto tiempo tarda en llegar al suelo y qué velocidad lleva en ese momento?",
        "opciones": [
            "t = 4.05 s, v = -29.7 m/s",
            "t = 3.05 s, v = -19.9 m/s",
            "t = 5.05 s, v = -39.5 m/s",
            "t = 2.05 s, v = -10.1 m/s"
        ],
        "correcta": 0
    },
    {
        "id": 54,
        "pregunta": "Un automóvil acelera desde el reposo a 4 m/s² durante 5 s, luego mantiene velocidad constante durante 10 s, y finalmente frena con aceleración de -3 m/s² hasta detenerse. ¿Cuál es la distancia total recorrida?",
        "opciones": [
            "316.67 m",
            "250 m",
            "400 m",
            "350 m"
        ],
        "correcta": 0
    },
    {
        "id": 55,
        "pregunta": "Un estudiante lanza un conjunto de llaves verticalmente hacia arriba a su amigo en una ventana a 6 m de altura. Las llaves son atrapadas 1.70 s después. ¿Cuál fue la velocidad inicial de lanzamiento?",
        "opciones": [
            "11.9 m/s",
            "8.7 m/s",
            "15.2 m/s",
            "13.5 m/s"
        ],
        "correcta": 0
    },
    {
        "id": 56,
        "pregunta": "En el movimiento de caída libre, ¿cómo se relaciona la altura máxima alcanzada por un objeto lanzado verticalmente hacia arriba con su velocidad inicial y la aceleración de la gravedad?",
        "opciones": [
            "y_max = v₀² / 2g",
            "y_max = v₀² / g",
            "y_max = 2v₀² / g",
            "y_max = v₀ / 2g"
        ],
        "correcta": 0
    },
    {
        "id": 57,
        "pregunta": "Un tren viaja a 72 km/h y aplica los frenos, desacelerando uniformemente a razón de 2 m/s². ¿Qué distancia recorre antes de detenerse completamente y cuánto tiempo tarda en hacerlo?",
        "opciones": [
            "100 m, 10 s",
            "200 m, 20 s",
            "50 m, 5 s",
            "150 m, 15 s"
        ],
        "correcta": 0
    },
    {
        "id": 58,
        "pregunta": "Un objeto se mueve a lo largo del eje x con la siguiente gráfica de velocidad vs tiempo: un triángulo que va desde v=0 en t=0 hasta v=20 m/s en t=4 s, luego una línea horizontal en v=20 m/s hasta t=10 s, y finalmente una línea recta que desciende hasta v=0 en t=14 s. ¿Cuál es el desplazamiento total del objeto en los 14 segundos?",
        "opciones": [
            "180 m",
            "200 m",
            "160 m",
            "240 m"
        ],
        "correcta": 0
    },
    {
        "id": 59,
        "pregunta": "Desde un globo aerostático que asciende a 10 m/s, se deja caer una piedra cuando el globo está a 80 m de altura. ¿Cuánto tiempo tarda la piedra en llegar al suelo y con qué velocidad lo hace?",
        "opciones": [
            "t = 5.14 s, v = -40.4 m/s",
            "t = 4.14 s, v = -30.6 m/s",
            "t = 6.14 s, v = -50.2 m/s",
            "t = 3.14 s, v = -20.8 m/s"
        ],
        "correcta": 0
    },
    {
        "id": 60,
        "pregunta": "Un móvil parte del reposo con aceleración constante de 2 m/s² durante 6 s, luego viaja con velocidad constante durante 8 s, y finalmente desacelera a razón de -4 m/s² hasta detenerse. ¿Cuál es la velocidad máxima alcanzada y la distancia total recorrida?",
        "opciones": [
            "v_max = 12 m/s, d_total = 144 m",
            "v_max = 18 m/s, d_total = 162 m",
            "v_max = 10 m/s, d_total = 130 m",
            "v_max = 15 m/s, d_total = 150 m"
        ],
        "correcta": 0
    }
]